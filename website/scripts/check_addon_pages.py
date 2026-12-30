"""Check the addon pages for structure and style problems.

    python scripts/check_addon_pages.py [--status path/to/prepare_status.json]

Checks, for every docs/reference/addons/<addon>/ folder:
  - index.md exists (settings.md only for addons that have settings)
  - front matter keys: title, description, addon, addon_repo, addon_version, verified,
    addon_category (index.md)
    and addon_surfaces (or addon_scope on pages not yet in the surface shape)
  - pages with addon_surfaces (index.md): only the fixed H2s, in the fixed order
    (SECTIONS), and a section for every surface and none for a missing one
  - pages with addon_surfaces, the shape rules of README.md > Addon pages:
      Requirements as bullets, not a table; every Features bullet starts with a bold label
      and has a "see [...]" link; Setting up starts with the fixed install step, or, for an
      addon with a setup guide, links the guide and has a table (| Part | Where |); Server ends
      with `### Endpoints` (| Endpoint | What it does |) and `### Events` (| Event | When |
      Used by |), in that order, when it has them; settings.md exists if and only if the
      settings surface does; sidebar_label is "Overview" if and only if the folder has
      other pages; with a pipeline.md, the Pipeline section is one line that links it;
      subpages have the addon_version of index.md, and tab pages have ui_purpose,
      ui_location and ui_access
  - `<AddonInfo />` right under the title (`<PageInfo />` on pages of addon tabs, which have ui_location)
  - style: no step-by-step wording ("click", "navigate to", "go to"), no filler ("simply", "just", "easily")
  - relative links resolve to files that exist
  - scopes (README.md > Addon pages > Scope): `scope` uses only the words of SCOPES; the first
    `<SettingLocation />` of each H2 has one; a `<Setting>` has one only when it differs from
    its section; no "Studio only." style notes in the text, the scope shows it; the uri ends with
    ?project=<project_name>[&site=<site_id>] without "studio" in the scope, and a studio-site
    location has none
  - with --status: addon_version equals the documented_version in prepare_status.json,
    and the folder is the one the status file expects
Exit code 1 if any problem is found.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"
ADDONS = DOCS / "reference" / "addons"
GUIDES = DOCS.parent / "src" / "data" / "addon-guides.json"
FRONT = re.compile(r"\A---\n(.*?)\n---\n", re.S)
REQUIRED = ("title", "description", "addon", "addon_repo", "addon_version", "verified")
# The H2s of an addon index page, in this order. The surface ones must match addon_surfaces.
SECTIONS = ("Requirements", "Features", "Setting up", "Frontend", "Pipeline", "Services", "Server", "Settings", "Related")
SURFACES = {"frontend": "Frontend", "pipeline": "Pipeline", "services": "Services", "server": "Server", "settings": "Settings"}
BANNED = re.compile(r"\b(click(?:ing)? on|click the|navigate to|go to the|simply|easily)\b", re.I)
# The scope words of <SettingLocation> and <Setting> (src/components/Setting/index.js).
SCOPES = {"studio", "project", "site", "studio-site"}
SCOPE = re.compile(r'<(SettingLocation|Setting)\b[^>]*?\bscope="([^"]*)"')
SCOPE_NOTE = re.compile(r"\b(?:Studio|Project|Site)(?: and project)? only\.")
LINK = re.compile(r"\]\(([^)\s#]+\.md)(?:#[^)]*)?\)")


def front_matter(text: str) -> dict:
    block = FRONT.match(text)
    out = {}
    if block:
        for line in block.group(1).splitlines():
            m = re.match(r"^([A-Za-z_]+):\s*(.*?)\s*$", line)
            if m:
                out[m.group(1)] = m.group(2).strip("\"'")
    return out


def check_sections(name: str, body: str, surfaces_value: str) -> list[str]:
    """The H2s must be a subset of SECTIONS in order, with one per surface; feature H2s go between Setting up and the surface H2s."""
    out = []
    surfaces = [v.strip() for v in surfaces_value.strip("[]").split(",") if v.strip()]
    for s in surfaces:
        if s not in SURFACES:
            out.append(f"{name}: unknown surface `{s}`")
    body = re.sub(r"^```.*?^```", "", body, flags=re.M | re.S)
    h2s = re.findall(r"^## (.+?)\s*$", body, re.M)
    last = -1
    setup = SECTIONS.index("Setting up")
    for h in h2s:
        if h not in SECTIONS:
            # A feature H2 of its own, like a content H2 of a web UI page: after
            # Setting up (or Features) and before the surface H2s.
            if last > setup or last < SECTIONS.index("Features"):
                out.append(f"{name}: feature H2 `{h}` must come after `## Setting up` and before the surface H2s")
            continue
        i = SECTIONS.index(h)
        if i < last:
            out.append(f"{name}: H2 `{h}` is out of order")
        last = max(last, i)
    for key, heading in SURFACES.items():
        if (key in surfaces) != (heading in h2s):
            state = "has no" if key in surfaces else "has a"
            out.append(f"{name}: surface `{key}` {'listed' if key in surfaces else 'not listed'} but the page {state} `## {heading}`")
    return out


INSTALL_STEP = ("Install the addon and add it to the production bundle",
                "Install the addon from the [Market]")  # the second for addons without a client part
INSTALL_LINK = "bundles.md#adding-an-addon-to-production"
GUIDE_HEAD = "| Part | Where |"  # Setting up of an addon with a setup guide
ENDPOINTS_HEAD = "| Endpoint | What it does |"
EVENTS_HEAD = "| Event | When | Used by |"


def sections(body: str) -> dict[str, str]:
    """The text under each H2, without fenced code."""
    body = re.sub(r"^```.*?^```", "", body, flags=re.M | re.S)
    parts = re.split(r"^## (.+?)\s*$", body, flags=re.M)
    return {parts[i]: parts[i + 1] for i in range(1, len(parts) - 1, 2)}


def setup_guide(addon: str) -> str | None:
    """The setup guide of an addon, as docs/guides/... without the .md, from build_addon_guides.py."""
    guides = json.loads(GUIDES.read_text(encoding="utf-8"))["addons"].get(addon, {}).get("guides", [])
    return next((g["url"].removeprefix("/docs/") for g in guides if g["kind"] == "setup"), None)


def check_shape(name: str, addon: Path, body: str, fm: dict) -> list[str]:
    """Shape rules of an addon index page in the surface shape (README.md > Addon pages)."""
    out = []
    sec = sections(body)
    req = sec.get("Requirements", "")
    if re.search(r"^\|", req, re.M):
        out.append(f"{name}: Requirements must be bullets, not a table")
    for line in re.findall(r"^- .*$", sec.get("Features", ""), re.M):
        if not line.startswith("- **"):
            out.append(f"{name}: Features bullet without a bold label: {line[:50]}")
        elif "see [" not in line:
            out.append(f"{name}: Features bullet without a `see [...]` link: {line[:50]}")
    setup = sec.get("Setting up")
    if setup is not None:
        first = next((l for l in setup.splitlines() if l.strip()), "")
        steps = re.findall(r"^\d+\. ", setup, re.M)
        guide = setup_guide(addon.name)
        if guide:
            if not re.match(rf"\[[^\]]+\]\(\.\./\.\./\.\./{re.escape(guide)}(?:/index)?\.md\)", first):
                out.append(f"{name}: Setting up must start with a link to the setup guide, {guide}.md")
            if GUIDE_HEAD not in setup:
                out.append(f"{name}: Setting up of an addon with a setup guide needs a table with the header `{GUIDE_HEAD}`")
            if INSTALL_LINK in setup:
                out.append(f"{name}: the setup steps belong in the guide, {guide}.md")
        elif not first.removeprefix("1. ").startswith(INSTALL_STEP) or INSTALL_LINK not in first:
            out.append(f"{name}: Setting up must start with the install step (`{INSTALL_STEP[0]}`, or `{INSTALL_STEP[1]}` without a client part, linking {INSTALL_LINK})")
        elif len(steps) == 1:
            out.append(f"{name}: Setting up has a single step: write it as a sentence, not as a numbered list")
        elif steps and not first.startswith("1. "):
            out.append(f"{name}: Setting up with several steps starts with `1. ` (numbered list)")
    server = sec.get("Server")
    if server is not None:
        h3s = re.findall(r"^### (.+?)\s*$", server, re.M)
        fixed = [h for h in h3s if h in ("Endpoints", "Events")]
        if fixed and h3s[-len(fixed):] != fixed:
            out.append(f"{name}: `### Endpoints` and `### Events` must be the last H3s of Server")
        if fixed == ["Events", "Endpoints"]:
            out.append(f"{name}: `### Endpoints` must come before `### Events`")
        for h3, head in (("Endpoints", ENDPOINTS_HEAD), ("Events", EVENTS_HEAD)):
            m = re.search(rf"^### {h3}\s*$(.*?)(?=^### |\Z)", server, re.M | re.S)
            if m and head not in m.group(1):
                out.append(f"{name}: `### {h3}` needs a table with the header `{head}`")
    surfaces = fm.get("addon_surfaces", "")
    has_settings_page = (addon / "settings.md").exists()
    if ("settings" in surfaces) != has_settings_page:
        out.append(f"{name}: settings.md must exist if and only if `settings` is in addon_surfaces")
    others = [p for p in addon.glob("*.md") if p.name != "index.md"]
    label = fm.get("sidebar_label", "")
    if others and label != "Overview":
        out.append(f"{name}: sidebar_label must be `Overview`, the folder has other pages")
    if not others and label == "Overview":
        out.append(f"{name}: sidebar_label must be the addon name, the folder has no other pages")
    if (addon / "pipeline.md").exists():
        lines = [l for l in sec.get("Pipeline", "").splitlines() if l.strip()]
        if len(lines) != 1 or "pipeline.md" not in lines[0]:
            out.append(f"{name}: with a pipeline.md, the Pipeline section is one line that links it")
    for sub in others:
        sfm = front_matter(sub.read_text(encoding="utf-8").replace("\r\n", "\n"))
        if sfm.get("addon_version") != fm.get("addon_version"):
            out.append(f"{name}: {sub.name} has addon_version {sfm.get('addon_version')}, index.md {fm.get('addon_version')}")
        if sfm.get("ui_location"):
            for k in ("ui_purpose", "ui_access"):
                if not sfm.get(k):
                    out.append(f"{name}: {sub.name} is a tab page without `{k}`")
    return out


def check_location(loc: str) -> list[str]:
    """The URI of a <SettingLocation /> fits its scope (README.md > Addon pages > Scope)."""
    uri = re.search(r'\buri="([^"]*)"', loc)
    scope = re.search(r'\bscope="([^"]*)"', loc)
    words = set(scope.group(1).split()) if scope else set()
    if "studio-site" in words:
        return ["a studio-site location has no `uri`: the site settings have none"] if uri else []
    if not uri:
        return ["<SettingLocation /> needs a `uri`"]
    if not words or "studio" in words:
        return []
    want = "?project=<project_name>" + ("&site=<site_id>" if "site" in words else "")
    return [] if uri.group(1).endswith(want) else [f"`{uri.group(1)}` must end with `{want}`"]


def check_scopes(name: str, body: str) -> list[str]:
    problems = []
    for sec in re.split(r"^## ", body, flags=re.M)[1:]:
        title = sec.split("\n", 1)[0]
        first = re.search(r"<SettingLocation\b[^>]*/>", sec)
        if first and "scope=" not in first.group(0):
            problems.append(f"{name}: ## {title}: the first <SettingLocation /> needs a `scope`")
        section = None
        for m in SCOPE.finditer(sec):
            words = m.group(2).split()
            if not words or set(words) - SCOPES:
                problems.append(f'{name}: ## {title}: scope="{m.group(2)}", use the words {sorted(SCOPES)}')
            elif m.group(1) == "SettingLocation":
                section = set(words)
            elif set(words) == section:
                problems.append(f'{name}: ## {title}: scope="{m.group(2)}" on a <Setting> repeats its section, drop it')
        for loc in re.findall(r"<SettingLocation\b[^>]*/>", sec):
            problems += [f"{name}: ## {title}: {p}" for p in check_location(loc)]
    for m in SCOPE_NOTE.finditer(body):
        line = body[: m.start()].count("\n") + 1
        problems.append(f"{name}: `{m.group(0)}` (body line {line}): set `scope` on the <Setting> instead")
    return problems


def check_tab_layout(name: str, body: str) -> list[str]:
    """A page of an addon tab follows the web UI page layout: an intro, then what the tab
    shows (one or more H2s), then `## Controls and interactions`, an optional Power features
    H2, and `## Related` last."""
    h2s = [re.sub(r"<Icon[^>]*/>\s*", "", h).strip() for h in re.findall(r"^## (.+?)\s*$", body, re.M)]
    out = []
    if not h2s or h2s[-1] != "Related":
        out.append(f"{name}: a tab page ends with `## Related`")
    if "Controls and interactions" not in h2s:
        out.append(f"{name}: a tab page needs `## Controls and interactions` (web UI page layout)")
        return out
    i = h2s.index("Controls and interactions")
    if i == 0:
        out.append(f"{name}: what the tab shows comes before `## Controls and interactions`")
    rest = [h for h in h2s[i + 1:] if h != "Related"]
    if rest not in ([], ["Power features"]):
        out.append(f"{name}: after `## Controls and interactions` only a Power features H2 and `## Related`, found {rest}")
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--status")
    args = ap.parse_args()
    status = json.loads(Path(args.status).read_text(encoding="utf-8")) if args.status else {}
    expected = {}
    for name, e in status.items():
        expected[e["slug"]] = (name, e.get("documented_version"))

    problems: list[str] = []
    seen = set()
    pages = 0
    for addon in sorted(p for p in ADDONS.iterdir() if p.is_dir()):
        key = addon.name
        seen.add(key)
        rel = addon.name
        index = addon / "index.md"
        if not index.exists():
            problems.append(f"{rel}: missing index.md")
            continue
        for md in sorted(addon.glob("*.md")):
            pages += 1
            text = md.read_text(encoding="utf-8").replace("\r\n", "\n")
            fm = front_matter(text)
            name = f"{rel}/{md.name}"
            for k in REQUIRED:
                if not fm.get(k):
                    problems.append(f"{name}: front matter `{k}` missing")
            if md.name == "index.md" and not fm.get("addon_category"):
                problems.append(f"{name}: front matter `addon_category` missing")
            if md.name == "index.md" and not (fm.get("addon_surfaces") or fm.get("addon_scope")):
                problems.append(f"{name}: front matter `addon_surfaces` missing")
            body = FRONT.sub("", text, count=1)
            if md.name == "index.md" and fm.get("addon_surfaces"):
                problems += check_sections(name, body, fm["addon_surfaces"])
                problems += check_shape(name, addon, body, fm)
            # Pages of addon tabs (ui_location) use the web UI info box instead.
            box = "PageInfo" if fm.get("ui_location") else "AddonInfo"
            m = re.search(rf"^# .+\n\n<{box} />\n", body, re.M)
            if not m:
                problems.append(f"{name}: `<{box} />` must follow the H1 title")
            for hit in BANNED.finditer(body):
                line = body[: hit.start()].count("\n") + 1
                problems.append(f"{name}: wording `{hit.group(0)}` (body line {line})")
            problems += check_scopes(name, body)
            if fm.get("ui_location"):
                problems += check_tab_layout(name, body)
            for link in LINK.findall(body):
                if link.startswith("http"):
                    continue
                if not (md.parent / link).resolve().exists():
                    problems.append(f"{name}: broken link {link}")
            if key in expected:
                _, want = expected[key]
                if want and fm.get("addon_version") != want:
                    problems.append(f"{name}: addon_version {fm.get('addon_version')} != {want}")
    for key in expected:
        if key not in seen:
            problems.append(f"{key}: no page written yet ({expected[key][0]})")
    for p in problems:
        print(p)
    print(f"\n{pages} pages, {len(seen)} addon folders, {len(problems)} problems")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
