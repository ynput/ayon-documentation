# AGENTS.md — ayon-documentation

AYON Docs, the AYON documentation site: Docusaurus 2.4 in `website/`, pages in `website/docs/`, published to https://docs.ayon.dev.

## Rules

The rules for contributors are in [README.md](README.md); read the sections that apply before writing or reviewing a change:

| Change | README section |
|---|---|
| Screenshots, diagrams, any image | Contribute > Images |
| Icons: page icons (`icon:` front matter), `<Icon>`, files in `website/static/img/icons/`, `icons.js` | Contribute > Icons |
| Shared text | Contribute > Shared snippets |
| Anything in `website/docs/reference/addons/` | Addon pages |
| Anything in `website/docs/guides/` | Guides |

Don't restate these rules in other files; link to the README section.

## Checks

Run from `website/`, before a PR and when reviewing one. Each prints its problems and exits with 1 if it finds any.

| Script | Run when |
|---|---|
| `python scripts/check_icons.py` | icons, `icons.js`, `static/img/icons/` or a page's `icon:` changed |
| `python scripts/check_addon_pages.py` | an addon page changed |
| `python scripts/check_anchors.py` | headings or links changed |
| `python scripts/build_addon_guides.py --check` | a guide about an addon was added, moved or removed; without `--check` it regenerates `src/data/addon-guides.json` |
| `python scripts/check_sidebars.py` | a page was added (after `yarn build`) |
| `python scripts/build_addons_index.py` | an addon's version, flags, surfaces or description changed (regenerates `docs/reference/addons/index.md`) |
| `yarn build` | redirects, `src/` components or theme files changed; the dev server doesn't apply redirects, and new theme files need a restart |

## Files for AI agents

`yarn build` also writes `llms.txt`, `llms-full.txt` and a Markdown copy of every doc page and API page (its URL plus `.md`) into the build, from `website/src/plugins/llms/`. The REST and GraphQL references have no copy: `llms.txt` links their `openapi.json` and `schema.graphql`. Nothing is committed, and the dev server doesn't make them. A new component used in pages needs a rule in `src/plugins/llms/markdown.js`, or its tag ends up in the Markdown copies: add one, then build and check a page that uses it. `website/static/robots.txt` is written by hand.

## Moving or renaming a page

A page that is published on docs.ayon.dev (the site is deployed from `main`) keeps its old URL working: add `{ from: "<old URL>", to: "<new URL>" }` to `plugin-client-redirects` in `website/docusaurus.config.js`, and update the links to it. Pages that only existed on a branch get no redirect. The old flat URLs of the dev docs and of the pages moved to the help center in 2025 are already there.

## Updating an addon page after a release

The addon pages describe one released version, `addon_version` in the front matter of every page of the addon folder. When an addon is released:

1. **Find what changed** between the documented version and the new tag of `github.com/ynput/<addon_repo>`: the release notes, `git diff <old>..<new>`, and in it `package.py` (requirements), `server/settings/` (settings and their `scope`), the client plugins and the frontend. Only released tags count: not `develop`, not open PRs.
2. **Update the front matter of every page in the folder**: `addon_version`, `verified` (today), the tag in each `sources:` URL, and `addon_requires` / `addon_compatible` copied as is from `package.py`. Drop `unreleased` from `addon_flags` when the addon is first available in the AYON Market; a GitHub release alone keeps it `unreleased`.
3. **Update the text** that the changes touch: settings in `settings.md` (README > Addon pages > Scope for the chips), behavior in `index.md`, `pipeline.md` and the tab pages. Follow README > Addon pages > Writing.
4. **New pages** (a new web app tab, a new tool) go in `website/sidebars.js`, in the addon's category. The Addons sidebar is one list of addons in alphabetical order, with no groups.
5. **Regenerate the catalogue** with `python scripts/build_addons_index.py` from `website/` (it rewrites `docs/reference/addons/index.md`; don't edit that file by hand), then run the checks below.

A release with no change to the documented behavior still gets steps 1, 2 and 5, so the page shows the current version.

## Reviewing a PR

Flag a change that breaks a README rule, quoting the rule. For icons in particular:

- an icon shown as a Markdown image or `<img>` instead of through the registry;
- a new icon file when one is already registered for the same thing (the AYON Market addon icons and the four AYON logo colors are there; addons without their own icon use `ayon`);
- an `<Icon>` in a `#` title instead of `icon:` in the front matter;
- a new icon that isn't a 96×96 webp with a transparent background (or an svg), or a black or white icon without `invert`, `outline` or a `dark` file;
- a heading with an icon anywhere but at the start.

The checks catch most of these; visibility on both themes needs a look at the image.
