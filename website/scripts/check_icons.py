"""Check the icons of the docs against the rules of README > Icons.

    python scripts/check_icons.py

The registry (src/components/Icon/icons.js):
  - every entry has `src`, and only the known options
  - every file exists in static/img/icons/ and is a webp or an svg
  - a webp is 96×96 with an alpha channel and transparent corners (a `tile: true` logo,
    a filled square, only needs the size)
  - `invert` and `outline` are "dark" or "light"
  - every file in static/img/icons/ is used by an entry
The docs (docs/):
  - every name used (<Icon name="..." /> or the `icon:` front matter) is registered
  - a page title has no <Icon>: the page icon goes in the front matter
  - an icon in a heading comes first, so the anchor is made from the text after it
Exit code 1 if any problem is found.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

from PIL import Image

SITE = Path(__file__).resolve().parent.parent
DOCS = SITE / "docs"
REGISTRY = SITE / "src/components/Icon/icons.js"
STATIC = SITE / "static/img/icons"
USE = re.compile(r"<Icon\s+name=[\"']([^\"']+)[\"']")
FRONT = re.compile(r"\A---\n(.*?)\n---\n", re.S)
OPTION = re.compile(r"(\w+):\s*(?:\"([^\"]*)\"|(\w+))")
OPTIONS = {"src", "dark", "invert", "outline", "tile", "label"}
SIZE = 96


def registry() -> dict[str, dict[str, str]]:
    """The entries of icons.js: name -> {option: value}."""
    text = REGISTRY.read_text(encoding="utf-8")
    entries = {}
    for m in re.finditer(r"^\s{4}(?:\"([\w-]+)\"|([\w-]+)):\s*\{", text, re.M):
        block = text[m.end(): text.find("}", m.end())]
        entries[m.group(1) or m.group(2)] = {k: a or b for k, a, b in OPTION.findall(block)}
    return entries


def check_file(name: str, key: str, file: str, tile: bool) -> list[str]:
    path = STATIC / file
    where = f"icons.js: `{name}` {key}"
    if not path.exists():
        return [f"{where} points to a missing file static/img/icons/{file}"]
    if path.suffix == ".svg":
        return []
    if path.suffix != ".webp":
        return [f"{where}: {file} must be a webp or an svg"]
    problems = []
    im = Image.open(path)
    if im.size != (SIZE, SIZE):
        problems.append(f"{where}: {file} is {im.width}×{im.height}, must be {SIZE}×{SIZE}")
    if tile:
        return problems
    if im.mode != "RGBA":
        problems.append(f"{where}: {file} has no transparency (alpha channel)")
    else:
        alpha = im.getchannel("A")
        w, h = im.size
        if max(alpha.getpixel(p) for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]) > 16:
            problems.append(
                f"{where}: {file} has an opaque background (corners); make it transparent, "
                "or set `tile: true` if the logo is a filled square"
            )
    return problems


def main() -> int:
    icons = registry()
    problems = []
    used_files = set()
    for name, icon in icons.items():
        unknown = set(icon) - OPTIONS
        if unknown:
            problems.append(f"icons.js: `{name}` has unknown options {sorted(unknown)}")
        if not icon.get("src"):
            problems.append(f"icons.js: `{name}` needs `src`")
        for key in ("invert", "outline"):
            if key in icon and icon[key] not in ("dark", "light"):
                problems.append(f'icons.js: `{name}` {key} must be "dark" or "light"')
        for key in ("src", "dark"):
            if icon.get(key):
                used_files.add(icon[key])
                problems += check_file(name, key, icon[key], icon.get("tile") == "true")
    for f in sorted(STATIC.iterdir()):
        if f.name not in used_files:
            problems.append(f"static/img/icons/{f.name} is not used by any entry of icons.js")
    for md in sorted(DOCS.rglob("*.md")):
        rel = md.relative_to(DOCS).as_posix()
        text = md.read_text(encoding="utf-8")
        front = FRONT.match(text)
        page_icon = front and re.search(r"^icon:\s*[\"']?([\w-]+)", front.group(1), re.M)
        if page_icon and page_icon.group(1) not in icons:
            problems.append(f"{rel}: unknown icon `{page_icon.group(1)}` in the front matter")
        for n, line in enumerate(text.splitlines(), 1):
            for name in USE.findall(line):
                if name not in icons:
                    problems.append(f"{rel}:{n}: unknown icon `{name}`")
            if line.startswith("# ") and USE.search(line):
                problems.append(f"{rel}:{n}: put the page icon in the front matter (icon: ...), not in the title")
            if line.startswith("##") and USE.search(line) and not re.match(r"#+ <Icon [^>]*/> ", line):
                problems.append(f"{rel}:{n}: put the icon at the start of the heading")
    for p in problems:
        print(p)
    print(f"\n{len(icons)} icons, {len(problems)} problems")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
