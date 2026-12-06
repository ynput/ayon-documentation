"""Regenerate docs/addons/index.md, the catalogue of all addon pages.

    python scripts/build_addons_index.py

Reads the front matter of every docs/addons/<category>/<addon>/index.md, and the
labels and descriptions of the addon categories and addons from the Addons sidebar
in sidebars.js (the single place where they are written), so the catalogue follows
the sidebar: a new addon shows up after it is added to sidebars.js and this script
runs. Needs Node.js to read sidebars.js. The page is written completely; do not
edit docs/addons/index.md by hand.

Also fills the addon API reference table of docs/developer/index.md (between its
addon-api-docs markers) from src/data/addon-api-docs.json.
"""
from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

WEBSITE = Path(__file__).resolve().parent.parent
ADDONS = WEBSITE / "docs" / "addons"
API_DOCS = WEBSITE / "src" / "data" / "addon-api-docs.json"
DEV_INDEX = WEBSITE / "docs" / "developer" / "index.md"
ADDON_DOC = re.compile(r"^addons/([^/]+)/([^/]+)/index$")
FRONT = re.compile(r"\A---\n(.*?)\n---\n", re.S)


def front_matter(path: Path) -> dict:
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    block = FRONT.match(text)
    out: dict = {}
    if block:
        for line in block.group(1).splitlines():
            m = re.match(r"^([A-Za-z_]+):\s*(.*?)\s*$", line)
            if m:
                out[m.group(1)] = m.group(2).strip("\"'")
    return out


def license_text(flags: str) -> str:
    if "unreleased" in flags and "licensed" not in flags and "studio-only" not in flags:
        return "-"
    if "studio-only" in flags:
        return "Studio"
    if "licensed" in flags:
        return "Pro, Studio"
    return "Free"


def short(text: str, limit: int = 150) -> str:
    text = " ".join(text.split())
    if len(text) <= limit:
        return text
    cut = text[: limit - 1].rsplit(" ", 1)[0]
    return cut + "..."


def sidebar_labels() -> tuple[dict, dict]:
    """Labels of the addons and of the addon categories, from the Addons sidebar.

    Returns ({(category folder, addon folder): label}, {category folder: {"label", "description"}}).
    """
    script = "process.stdout.write(JSON.stringify(require('./sidebars.js').Addons))"
    sidebar = json.loads(subprocess.run(["node", "-e", script], cwd=WEBSITE, check=True,
                                        capture_output=True, text=True, encoding="utf-8").stdout)
    addons: dict = {}
    categories: dict = {}

    def doc_label(doc_id: str) -> str:
        fm = front_matter(WEBSITE / "docs" / f"{doc_id}.md")
        return fm.get("sidebar_label") or fm.get("title", "")

    def walk(items: list) -> list:
        """Collect labels; return the category folders found below these items."""
        folders = []
        for item in items:
            if isinstance(item, str) or item.get("type") == "doc":
                doc_id = item if isinstance(item, str) else item["id"]
                m = ADDON_DOC.match(doc_id)
                if m:
                    addons[(m.group(1), m.group(2))] = doc_label(doc_id)
                    folders.append(m.group(1))
                continue
            link = item.get("link") or {}
            m = ADDON_DOC.match(link.get("id", "")) if link.get("type") == "doc" else None
            if m:
                addons[(m.group(1), m.group(2))] = item["label"]
                folders.append(m.group(1))
            below = walk(item.get("items", []))
            folders += below
            if link.get("type") == "generated-index" and below:
                categories[below[0]] = {"label": item["label"], "description": link.get("description", "")}
        return folders

    walk(sidebar)
    return addons, categories


def main() -> None:
    addon_labels, category_info = sidebar_labels()
    cats = []
    for cat in sorted(p for p in ADDONS.iterdir() if p.is_dir()):
        # a category that is not a generated list in the sidebar (production-tracking)
        # takes its label from the group that holds its addons
        cj = category_info.get(cat.name, {"label": "Production tracking" if cat.name == "production-tracking" else cat.name,
                                          "description": ""})
        cj = {"label": cj["label"], "link": {"description": cj["description"]}}
        rows = []
        for addon in sorted(p for p in cat.iterdir() if p.is_dir()):
            idx = addon / "index.md"
            if not idx.exists():
                continue
            fm = front_matter(idx)
            label = addon_labels.get((cat.name, addon.name), fm.get("title", addon.name))
            rows.append((label.replace(" (archived)", ""), addon.name, fm))
        cats.append((0, cat.name, cj, rows))
    cats.sort()

    total = sum(len(c[3]) for c in cats)
    rows = sorted(((label, cat_folder, slug, fm) for _p, cat_folder, _cj, crows in cats
                   for label, slug, fm in crows), key=lambda r: r[0].lower())
    out = [
        "---",
        "title: Addons",
        "sidebar_position: 0",
        'description: "A catalogue of all AYON addons in one table: for each addon what it adds to AYON (frontend, pipeline, services, server), its documented version, its license and status, and what it is."',
        "---",
        "",
        "# Addons",
        "",
        "AYON is modular: integrations with applications, trackers, render farms and review tools, "
        "production management features and many pipeline features are addons. This catalogue lists "
        "the official AYON addons in one table. Each row shows the same chips as the box under the title of the addon page: "
        "what the addon adds and its license.",
        "",
        "| Adds | What the addon adds to AYON |",
        "|---|---|",
        '| <AddonChips adds="frontend" /> | Pages, tabs, menu entries or web actions in the AYON web app. |',
        '| <AddonChips adds="pipeline" /> | Client code that runs on workstations: an integration in an application, tools, publish plugins or launcher actions. |',
        '| <AddonChips adds="services" /> | Services that run next to the AYON server. |',
        '| <AddonChips adds="server" /> | Server code: endpoints, events, and data it stores or changes. |',
        "",
        "Almost every addon also has settings, so the table leaves the Settings chip out.",
        "",
        "An addon that adds a pipeline part is part of a bundle's pipeline side, and its Python dependencies end up in the "
        "bundle's dependency package, so it needs more care when a bundle is put together, and mixing "
        "addon versions needs attention. An addon without a pipeline part adds nothing to that package.",
        "",
        '<AddonChips flags="" /> addons are part of every edition, <AddonChips flags="licensed power-feature" /> addons need one of those plans, '
        'and <AddonChips flags="studio-only" /> addons need the Studio plan, as in the AYON Market. '
        '<AddonChips flags="licensed" only="Paid on Pro" /> addons are bought separately on Pro and are included in Studio. '
        '<AddonChips flags="alpha" license={false} /> addons are experimental, <AddonChips flags="unreleased" /> addons are not in the AYON Market yet, '
        'and <AddonChips archived license={false} /> addons are no longer developed but still listed in the AYON Market. '
        "See the [plans](../ayon/plans.md).",
        "",
        "Every addon page states the addon version it was written and checked for, so a page can be "
        "compared with the latest release of the addon. How addons are installed, activated and configured is described in "
        "[how AYON works](../ayon/how-ayon-works/index.md).",
        "",
        '<TableFilter columns={["Adds", "License"]} placeholder="Search the addons">',
        "",
        "| Addon | Adds | Version | License | What it is |",
        "|---|---|---|---|---|",
    ]
    for addon_label, folder, slug, fm in rows:
        link = f"{folder}/{slug}/index.md"
        icon = f'<Icon name="{fm["icon"]}" /> ' if fm.get("icon") else ""
        surfaces = [v.strip() for v in fm.get("addon_surfaces", "").strip("[]").split(",") if v.strip()]
        if surfaces:
            # Settings are left out: nearly every addon has them.
            adds = f'<AddonChips adds="{" ".join(v for v in surfaces if v != "settings") or "settings"}" />'
        else:
            adds = f'<AddonChips scope="{fm.get("addon_scope", "pipeline")}" />'
        flags = " ".join(v.strip() for v in fm.get("addon_flags", "").strip("[]").split(",") if v.strip())
        archived = " archived" if fm.get("addon_archived", "").lower() == "true" else ""
        lic = f'<AddonChips flags="{flags}"{archived} />'
        what = short(fm.get("description", ""))
        out.append(f"| {icon}[{addon_label}]({link}) | {adds} | {fm.get('addon_version', '')} | {lic} | {what} |")
    out += ["", "</TableFilter>", ""]
    (ADDONS / "index.md").write_text("\n".join(out), encoding="utf-8", newline="\n")
    print(f"{total} addons -> docs/addons/index.md")
    build_dev_api_table(addon_labels)


def build_dev_api_table(addon_labels: dict) -> None:
    """Fill the addon table of docs/developer/index.md between its markers: every addon, with its API docs when it has them."""
    api = json.loads(API_DOCS.read_text(encoding="utf-8"))
    urls = {repo: f"https://docs.ayon.dev/{repo}/latest/" for repo in api["repos"]}
    urls.update(api.get("other", {}))
    text = DEV_INDEX.read_text(encoding="utf-8")
    start = text.index("<!-- addon-api-docs:start")
    start = text.index("\n", start) + 1
    end = text.index("<!-- addon-api-docs:end -->")
    rows = []
    for idx in ADDONS.glob("*/*/index.md"):
        repo = front_matter(idx).get("addon_repo", "")
        cat, slug = idx.parent.parent.name, idx.parent.name
        label = addon_labels.get((cat, slug), slug).replace(" (archived)", "")
        docs = "—"
        if repo in urls:
            site = urls[repo].split("://", 1)[1].rstrip("/").removesuffix("/latest")
            docs = f"[{site}]({urls[repo]})"
        rows.append((label.lower(), f"| {label} | [{label} addon](../addons/{cat}/{slug}/index.md) | {docs} |"))
    missing = set(urls) - {r for r in (front_matter(i).get("addon_repo", "") for i in ADDONS.glob("*/*/index.md"))}
    if missing:
        raise SystemExit(f"no addon page for {sorted(missing)} in {API_DOCS.name}")
    # HTML comments as markers: MDX v1 drops them, while it prints a {/* */} comment as text
    table = [
        "",
        '<TableFilter columns={[]} placeholder="Search the addons">',
        "",
        "| Addon | Page here | API docs |",
        "|---|---|---|",
        *(row for _key, row in sorted(rows)),
        "",
        "</TableFilter>",
        "",
    ]
    DEV_INDEX.write_text(text[:start] + "\n".join(table) + "\n" + text[end:], encoding="utf-8", newline="\n")
    print(f"{len(rows)} addons, {sum(1 for _k, r in rows if not r.endswith('| — |'))} with API docs -> docs/developer/index.md")


if __name__ == "__main__":
    main()
