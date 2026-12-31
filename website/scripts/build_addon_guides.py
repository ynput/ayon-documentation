"""Regenerate src/data/addon-guides.json: the guides, repository and API docs of each addon.

    python scripts/build_addon_guides.py [--check]

Reads the front matter of the pages in docs/guides/:

    guide_for: deadline     the addon folder in docs/reference/addons/ the guide is about
    guide_kind: setup       use, manage or setup; only when it isn't the usual one of
                            the section (setup in admin/, use everywhere else)
    guide_main: false       a further guide of the same kind, which the card doesn't list

The topic pages next to an index.md with guide_for belong to the same addon. The data
is shown by the addon cards of the Guides page (<GuideCard />) and by the bar above the
title of the guides and the addon pages (<AddonDocs />).

Also writes static/addon-docs.json, published as https://docs.ayon.dev/addon-docs.json: the
same bar for the API sites of the addons, which the shared MkDocs theme draws
(ynput/ops-repo-automation, mkdocs/). Its keys are the names of the repositories, which are
the site_name of the API sites. Keep its format: published API sites read it.

--check writes nothing and exits with 1 when the file is out of date. Both report guides
of unknown addons, two main guides of one kind, addons without a card, and addons without a
setup guide of their own: a button of the bar always opens the top of a page about that addon.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

WEBSITE = Path(__file__).resolve().parent.parent
GUIDES = WEBSITE / "docs" / "guides"
ADDONS = WEBSITE / "docs" / "reference" / "addons"
API_DOCS = WEBSITE / "src" / "data" / "addon-api-docs.json"
DATA = WEBSITE / "src" / "data" / "addon-guides.json"
PUBLIC = WEBSITE / "static" / "addon-docs.json"
FRONT = re.compile(r"\A---\n(.*?)\n---\n", re.S)
KINDS = ["use", "manage", "setup"]
# as KINDS in src/components/AddonDocs/index.js
BAR = {"use": ("Use it", "play_arrow"), "manage": ("Manage it", "view_timeline"), "setup": ("Set it up", "settings"),
       "reference": ("Reference", "menu_book")}
# archived, or part of every pipeline release with nothing to set up
NO_SETUP = {"jira", "soko", "version-control", "core", "3rd-party-binaries", "ocio"}
AUDIENCE = {"artists": "Artists", "production": "Production", "admin": "Admins"}


def front_matter(path: Path) -> dict:
    block = FRONT.match(path.read_text(encoding="utf-8").replace("\r\n", "\n"))
    lines = block.group(1).splitlines() if block else []
    found = (re.match(r"^([A-Za-z_]+):\s*(.*?)\s*$", line) for line in lines)
    return {m.group(1): m.group(2).strip("\"'") for m in found if m}


def url(path: Path) -> str:
    return "/docs/guides/" + re.sub(r"(^|/)index$", "", path.relative_to(GUIDES).with_suffix("").as_posix())


def addon_entry(path: Path, api_docs: dict) -> dict:
    """The links of an addon outside this site: its repository, when it is public, and its API docs."""
    fm = front_matter(path)
    repo = fm.get("addon_repo", "-")
    public = repo != "-" and "true" not in (fm.get("addon_private"), fm.get("addon_unverified"))
    # an address in "other" is a public site, also for a private repository
    api = api_docs.get("other", {}).get(repo)
    if not api and public and repo in api_docs["repos"]:
        api = f"https://docs.ayon.dev/{repo}/latest/"
    return {"repo": repo if public else None, "api": api, "guides": []}


def api_site_bars(addons: dict) -> dict:
    """The bar of each API site: the links to this site. Its repository is in its header."""
    bars = {}
    for addon, entry in sorted(addons.items()):
        if not entry["api"]:
            continue
        docs = [(g["kind"], g["url"]) for g in entry["guides"]] + [("reference", f"/docs/reference/addons/{addon}")]
        site = front_matter(ADDONS / addon / "index.md")["addon_repo"]
        bars[site] = {"docs": [{"label": BAR[k][0], "icon": BAR[k][1], "url": u} for k, u in docs]}
    return bars


def main() -> int:
    problems, pages = [], {}
    api_docs = json.loads(API_DOCS.read_text(encoding="utf-8"))
    addons = {path.parent.name: addon_entry(path, api_docs) for path in ADDONS.glob("*/index.md")}
    for path in sorted(GUIDES.rglob("*.md")):
        fm, index = front_matter(path), path.with_name("index.md")
        own = "guide_for" in fm
        if not own and path != index and index.exists():
            fm = front_matter(index)
        addon = fm.get("guide_for")
        if not addon:
            continue
        name, section = path.relative_to(WEBSITE).as_posix(), path.relative_to(GUIDES).parts[0]
        kind = fm.get("guide_kind") or ("setup" if section == "admin" else "use")
        if kind not in KINDS:
            problems.append(f"{name}: guide_kind {kind} is not one of {', '.join(KINDS)}")
            continue
        if not (ADDONS / addon / "index.md").exists():
            problems.append(f"{name}: no addon docs/reference/addons/{addon}")
            continue
        pages[url(path)] = {"addon": addon, "kind": kind}
        if not own or fm.get("guide_main") == "false":
            continue
        guides = addons[addon]["guides"]
        if any(g["kind"] == kind for g in guides):
            problems.append(f"{name}: {addon} has two main guides to {kind}; set guide_main: false on one")
        guides.append({"kind": kind, "audience": AUDIENCE.get(section, ""), "url": url(path)})
    with_guides = {name for name, entry in addons.items() if entry["guides"]}
    problems += [f"{name}: no setup guide" for name, entry in sorted(addons.items())
                 if name not in NO_SETUP and not any(g["kind"] == "setup" for g in entry["guides"])]
    for entry in addons.values():
        entry["guides"].sort(key=lambda g: KINDS.index(g["kind"]))

    cards = set(re.findall(r'<GuideCard addon="([^"]+)"', (GUIDES / "index.md").read_text(encoding="utf-8")))
    problems += [f"docs/guides/index.md: no <GuideCard /> for {a}" for a in sorted(with_guides - cards)]
    problems += [f"docs/guides/index.md: {a} has a card but no guide" for a in sorted(cards - with_guides)]

    text = json.dumps({"addons": dict(sorted(addons.items())), "pages": pages}, indent=2) + "\n"
    bars = json.dumps(api_site_bars(addons), indent=1) + "\n"
    for path, content in ((DATA, text), (PUBLIC, bars)):
        if "--check" not in sys.argv:
            path.write_text(content, encoding="utf-8", newline="\n")
        elif not path.exists() or path.read_text(encoding="utf-8") != content:
            problems.append(f"{path.name} is out of date: run python scripts/build_addon_guides.py")
    print("\n".join(problems))
    print(f"{len(addons)} addons, {len(with_guides)} with guides, {len(pages)} pages, {len(problems)} problems")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
