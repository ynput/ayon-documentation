# AGENTS.md — ayon-documentation

AYONpedia, the AYON documentation site: Docusaurus 2.4 in `website/`, pages in `website/docs/`, published to https://docs.ayon.dev.

## Rules

The rules for contributors are in [README.md](README.md); read the sections that apply before writing or reviewing a change:

| Change | README section |
|---|---|
| Screenshots, diagrams, any image | Contribute > Images |
| Icons: page icons (`icon:` front matter), `<Icon>`, files in `website/static/img/icons/`, `icons.js` | Contribute > Icons |
| Shared text | Contribute > Shared snippets |
| Anything in `website/docs/addons/` | Addon pages |

Don't restate these rules in other files; link to the README section.

## Checks

Run from `website/`, before a PR and when reviewing one. Each prints its problems and exits with 1 if it finds any.

| Script | Run when |
|---|---|
| `python scripts/check_icons.py` | icons, `icons.js`, `static/img/icons/` or a page's `icon:` changed |
| `python scripts/check_addon_pages.py` | an addon page changed |
| `python scripts/check_anchors.py` | headings or links changed |
| `python scripts/check_sidebars.py` | a page was added (after `yarn build`) |

## Reviewing a PR

Flag a change that breaks a README rule, quoting the rule. For icons in particular:

- an icon shown as a Markdown image or `<img>` instead of through the registry;
- a new icon file when one is already registered for the same thing (the AYON Market addon icons and the four AYON logo colors are there; addons without their own icon use `ayon`);
- an `<Icon>` in a `#` title instead of `icon:` in the front matter;
- a new icon that isn't a 96×96 webp with a transparent background (or an svg), or a black or white icon without `invert`, `outline` or a `dark` file;
- a heading with an icon anywhere but at the start.

The checks catch most of these; visibility on both themes needs a look at the image.
