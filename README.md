# AYON Docs

AYON Docs has the guides and the reference for setting up, running and extending AYON, for admins, pipeline TDs and developers: deployment, how AYON works, the web app and desktop tools screen by screen, the pipeline, every addon, and developing for AYON. Every page is checked against the code of the released versions.

:books: Read it at [docs.ayon.dev](https://docs.ayon.dev).

:family: Join our community discussions in the [Ynput Forums](https://community.ynput.io).

:phone: Want to know even more about AYON? Get in [Contact](https://ayon.app/contact).

:raising_hand: Need support or want something custom? Explore our [Services](https://ayon.app/services).

:bulb: Have ideas or requests? Share them on our [Feedback Portal](https://feedback.ayon.app/).

## Contribute

If you spot something incorrect or think a page could be better, help us out! Readers can also rate a page and reach AYON Feedback from the box at the bottom of every page.

1. Make the changes to the relevant markdown file.
2. Make a PR documenting the changes.

### Where a page goes

The address of a page follows the site: the place in the left sidebar, then the tab, then the page.

| Folder in `website/docs/` | Address | What it holds |
|---|---|---|
| `guides/<tab>/` | `/docs/guides/...` | How to do something |
| `reference/<tab>/` | `/docs/reference/...` | What something is and does: `ayon`, `web-ui`, `pipeline`, `addons`, `ynput-cloud` |
| `developer/` | `/docs/developer/...` | Developing for AYON |

Nothing else goes directly in `website/docs/`, except the [shared snippets](#shared-snippets). When a published page moves, add a redirect in `docusaurus.config.js`.

### Images

- **Page images**: screenshots, diagrams and anything else used by one page or one section live in the section's `assets/<page>/` folder, next to the page, and are referenced with Markdown: `![Alt text](assets/<page>/name.png)`.
- **Images on several pages**: a screenshot stays with the page that explains what it shows (for example `reference/addons/planner/assets/`), and the other pages link to it with a relative path: `![Alt text](../planner/assets/name.webp)`. Don't copy it.
- **Icons**: anything shown as an icon next to text, including the AYON tray icons and addon logos, goes through the icon registry, see [Icons](#icons), never as a Markdown image.
- **Brand images**: the AYON, Ynput and AYON Docs logos of the site and the favicon live in `website/static/img/`.
- **Size the file, not the tag**: Markdown can't set a width, so save an image at the size it should show.
- **Dark and light screenshots**: when a screenshot has a version for each theme, put each Markdown image in a `<div className="theme-image--dark">` or `<div className="theme-image--light">` (blank lines around the image); the site hides the one of the other theme. Name the files `<name>-dark.png` and `<name>-light.png`.
- **No `require()` in `<img>` tags**: in a production build the ideal-image plugin changes what `require("./image.png")` returns, so `require(...).default` gives an image without a `src`. The dev server turns that plugin off, so it only breaks in the build.

### Icons

Icons are registered once in `website/src/components/Icon/icons.js`, with their files in `website/static/img/icons/`, and pages use them by name.

```md
---
title: Workflow addon
icon: workflow
---

## <Icon name="power-pack" /> Power features
```

**Using an icon**

- **Page icon**: `icon: <name>` in the front matter. It shows before the page title and before the page in the sidebar; on the index page of a category, on the category. Never put an `<Icon>` in the `#` title.
- **In a page**: `<Icon name="..." />` in headings, tables and text, at the size of the text. In a heading the icon comes first (`## <Icon name="power-pack" /> Power features`); the anchor is made from the text after it (`#power-features`), as without the icon.
- The **Power features** section heading always carries the `power-pack` icon, the same as the Power Pack addon page. Headings inside that section, such as **Other Power features**, don't repeat it.
- **Look before adding**: search `icons.js` first. The AYON Market addon icons are there, named after the addon folder (`kitsu`, `power-pack`, `flow-shotgrid`), and the AYON logo in four colors: `ayon` (mint, production bundle), `ayon-staging` (orange, staging bundle), `ayon-dev` (white, dev bundle) and `ayon-black` (Core only, so it stands out). Ynput addons without an icon of their own use `ayon`: the other essential addons (Applications, OCIO configs, 3rd party binaries, Tray Publisher) and SiteSync.
- **Only icons**: anything shown as an icon next to text goes through the registry, never as a markdown image. Screenshots stay in `assets/` next to the page, and the site logo and favicon stay in `website/static/img/`.

**Adding an icon**

- **File**: a square 96×96 webp with a transparent background, or an svg, in `website/static/img/icons/`, named like the entry (an addon icon after the addon folder).
- **Entry**: one line in `icons.js` with `src` and a `label`.
- **Both themes**: the icon must be visible on the light and the dark theme. Check it on both, then pick one:
  - nothing, when it reads well on both;
  - `invert: "dark"` or `"light"` for a black or white icon: it is drawn inverted on that theme, keeping the hue of its other colors;
  - `outline: "dark"` or `"light"` when the color matters (the white dev tray icon): a thin outline on that theme;
  - `dark: "<file>"`, a second file shown on the dark theme, when neither works.
- **Filled logos**: when the logo itself is a filled square (Houdini, SyncSketch), add `tile: true`, since its corners can't be transparent.

**Check**: `python scripts/check_icons.py` checks all of the above that a script can: names, files, size, transparent background, options, unused files, page titles and heading anchors. Whether an icon is visible on both themes needs a look.

### Shared snippets

When the same definition or explanation is needed on more than one page, write it once in `website/docs/_shared/` and show it on each page, instead of copying it or sending readers to another page for it. Files and folders starting with `_` don't become pages.

- **Write** the snippet as plain Markdown, `docs/_shared/<topic>.md`, starting with a comment that says what it is and which pages use it: `<!-- Shared snippet: ... Used by: pipeline/publishing.md, ... -->`. Use HTML comments; this MDX version prints `{/* */}` comments as text.
- **Links** in a snippet are relative to `docs/_shared/`, not to the page that shows it, for example `../reference/ayon/how-ayon-works/entities.md`.
- **Show** it on a page by importing it under the front matter and using it where it belongs:

  ```md
  import FeaturedVersionRules from '../_shared/featured-version-rules.md';

  <FeaturedVersionRules />
  ```

- **Same wording on every page**: a snippet can't take values from the page (`{props.x}` stays literal text in this MDX version), so only share text that reads the same everywhere.
- **Not for one sentence**: a short sentence with a link to the page that explains the topic is enough; a snippet is for definitions, tables or paragraphs that readers need in place.
- **When you change one**, check every page in its `Used by` list.

## Running the documentation

- Install Node.js https://nodejs.org/en/download
- `npm install -g yarn`
- `cd {ayon-doc-repo}/website`
- `yarn install`

Then run it in one of two ways:

| Mode | Commands | Use it for |
|---|---|---|
| Live | `yarn start` | Writing: changes show immediately. The search does not work. |
| Local build | `yarn build` then `yarn serve` | Checking what gets published: build errors, broken links, diagrams and search. Rebuild after every change. |

`yarn build` writes the site to `website/build`, and `yarn serve` serves it on http://localhost:3000 (`yarn serve --port 3100` for another port). If something looks stale, run `yarn clear` first.

For additional info, refer to the [Official Docusaurus Documentation](https://docusaurus.io/docs/installation#running-the-development-server).

## Guides

Everything in `website/docs/guides/`: getting started, and the guides for artists, production and admins. A guide tells one person how to get something done. What every option does is in the reference, so the guides link there and don't repeat it. [Houdini](website/docs/guides/artists/dcc/houdini/index.md) is a good example of an app guide, and [Running a production](website/docs/guides/production/index.md) of an overview.

### The main page

Every app, and the overviews of artists, production and admins, have the same main page, `index.md`, with four parts:

1. **Intro**: one or two sentences on what AYON brings to the application or the job.
2. **Quick Start**: one full round, in short paragraphs. In an application, that's start, save, publish, load. It explains the *context* and the *product* on the way, since it may be the only page someone reads. It also has the tip **Does AYON need a specific way of doing things?**, at the start or the end.
3. **Walkthroughs**: a card for each topic page. Keep this part even when there is only one topic, so the next writer has a place to add one.
4. **Learn more**: links to the reference.

### Topic pages

Everything else is a topic page, and its shape is free. The guide of a small addon can be a single topic page. There is one topic, or one group of related topics, per page: something an artist sets out to do, such as **Rendering in Solaris**, not a list of features.

- **Split** a page when a part is for someone else, or for another way of working.
- **Merge** pages when one is too thin to be worth a click, or when both have to be open to finish one job.
- **Tell one example in full**, and for the others say only what is different.
- **Use direct titles** that name what is in the section.
- **Write to the reader** ("you"), in full sentences. Images and videos have to show something the text can't.

### Guides about an addon

A guide about one addon, an application included, names it in its front matter:

- `guide_for: deadline`: the addon's folder in `website/docs/reference/addons/`. Topic pages next to an `index.md` that has it don't need it.
- `guide_kind: setup`: `use`, `manage` or `setup`. Only needed when it isn't the usual one: `setup` in the admin guides, `use` everywhere else.
- `guide_main: false`: for a further guide of the same kind, which the addon's card doesn't list.

Then run `python scripts/build_addon_guides.py` in `website/`. It feeds the addon cards of the Guides page, and the bar above the title of every page about the addon, guides and reference. A new addon also needs a `<GuideCard />` in `website/docs/guides/index.md`.

### Adding a topic

1. Create the page next to the main page, for example `website/docs/guides/artists/dcc/<app>/<topic>.md`.
2. Add its card to **Walkthroughs** on the main page.
3. Add it in `website/sidebars.js`.

## Addon pages

Every addon has a folder `website/docs/reference/addons/<addon>/`, side by side with no groups. The pages describe the latest released version, by what the addon adds to AYON. `scripts/check_addon_pages.py` checks the rules below; run it, and `scripts/check_anchors.py`, before a PR.

### Front matter

```yaml
title: Kitsu addon
sidebar_label: Overview          # "Overview" when the folder has other pages, else the addon name
description: "..."               # one sentence of what the page covers, for search
addon: kitsu                     # name of the addon in the Market
addon_repo: ayon-kitsu           # github.com/ynput/<repo>
addon_category: third-party-trackers   # index.md only: the category filter of the Addon API page (src/pages/api/addons.js)
addon_version: 1.2.8             # the version the page was checked against; the same on every page of the folder; no -dev or +dev suffix for unreleased addons
addon_surfaces: [frontend, pipeline, services, server, settings]   # what the addon adds
addon_requires: {server: ">=1.1.2", core: ">=1.9.9"}   # copied as is from package.py
addon_compatible: {deadline: ">=0.7.0"}                # copied as is from package.py; "<0.0.0" means not compatible
addon_flags: [licensed, beta]    # licensed, studio-only, power-feature, beta, cloud-only, unreleased
verified: 2026-11-30             # the date the page was last checked against the code
sources:                         # the tag the facts come from; not help.ayon.app articles
  - https://github.com/ynput/ayon-kitsu/tree/1.2.8
```

`<AddonInfo />` goes right under the H1. It shows the version, license, surfaces and requirements from the front matter, so the page text doesn't repeat them.

### Surfaces

| Surface | What the addon adds |
|---|---|
| `frontend` | Pages, tabs, menu entries or web actions in the AYON web app |
| `pipeline` | Client code: an integration in an application, tools, publish plugins, launcher actions |
| `services` | Services that run next to the server |
| `server` | Server code: endpoints, events, data it stores or changes |
| `settings` | Addon settings |

### The index page

`index.md` has these H2s, in this order, plus optional feature sections after Setting up. A surface H2 is there if and only if the surface is in `addon_surfaces`; the other H2s are left out when they have nothing to say.

1. **Intro** (no heading): one or two sentences: what the addon connects or adds, and who uses it. An addon that synchronizes with another tool says in its first sentence whether the sync is one-way or two-way, and in which direction ("The Kitsu addon provides a one-way sync from Kitsu to AYON"), and the same in its `description`.
2. **Requirements**: bullets, not a table, one line each. Only what isn't obvious, and only what matters for AYON; details are linked, not repeated. A paid Pro addon lists:
   - The [Power Pack](../power-pack/index.md) in the production bundle.
   - On AYON Pro, <Addon> is bought as a paid addon, see [Plans](../../../ayon/plans.md).

   An application addon lists its application first, with its icon: `` - The <Icon name="maya" /> Maya versions and executables in the [Applications addon](../applications/index.md), see [Setting up](#setting-up). `` (an addon used by several applications, such as Nuke, NukeX and Nuke Assist, names them all, with the URI of each in Setting up). The page icon stays the one of the main application. Without a setup guide, its Setting up step says where: `` 2. In the [Applications addon](../applications/settings.md#applications-definitions) settings, check that the Maya versions are listed in `ayon+settings://applications/applications/maya`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../applications/settings.md#applications-filters). `` When the application definition comes with environment variables (Maya, Blender, Flame, Fusion, Resolve), the step adds: "The definition comes with the environment variables the application needs: keep them in added variants, and change them for a custom setup."
3. **Features**: bullets that start with a bold label and end with a `see [...]` link to where the feature is described.
4. **Setting up**: one of two forms. The setup of an addon is explained in one place: in its guide when it has one, here otherwise.
   **With a setup guide** (a page in `docs/guides/admin/` with `guide_for: <addon>`): one line that links the guide, `[Setting up Deadline](../../../guides/admin/addons/deadline.md) goes through it step by step. This is where each part is set:`, and a table `| Part | Where |` with a row for each thing to set, that links the setting, service or tab. No steps, and no explanation: a fact that is missing in the guide goes into the guide. An application addon names the `ayon+settings://applications/applications/<name>` URI in the table.
   **Without a setup guide**: numbered steps. Step 1 is always `1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).`
   For an addon without a client part (`client_dir` missing or `None` in `package.py`), such as Power Pack, Reports, Planner or Review, step 1 is instead `1. Install the addon from the [Market](../../web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).` Steps say what to do, not why; the explanation stays on the linked page. When the install step is the only step, it is a sentence without the `1. `, so the section doesn't read as a list with missing steps.
   Anything to install or set up outside AYON belongs here, as a step or as an H3 below the steps or the table: installing a Qt binding or Python dependencies by hand (Blender, Resolve), per-version environment variables (Fusion), a plugin built from the addon (Unreal). Commands come in `<Tabs groupId="os">` with a `windows` and a `unix` ("Linux & macOS") tab, `cd` into the folder first (no `cd /d`), and use placeholders instead of versions in paths (`<Blender folder>\<version>\python\bin`, `py3<N>_inst`).
**Feature sections** (optional): a feature that needs more explanation than a Features bullet, and spans several surfaces, gets an H2 of its own here, named after the feature (SiteSync's `## Sync`), like the content H2s of a web UI page. Its Features bullet links to it. Files that go outside AYON, such as the plug-ins of a farm manager's repository, get an H2 of their own here too (Deadline's `## Deadline repository plug-ins`, Royal Render's `## Files for RR_ROOT`). A feature that belongs to one surface stays under that surface's H2, and a large one gets its own page instead (see Subpages).
5. **Frontend**: a link to each tab page, then the smaller additions (menu entries, web actions) as bullets.
6. **Pipeline**: how the addon works in the pipeline, in the style of `pipeline.md` (see Subpages) where it applies: menus in prose, `### What a publish does` and `### Validators` as bullets. With a `pipeline.md`, one line that links it. Launcher commands go in a `### Command line` H3: one line naming the command group, then a table `| Command | What it does |` with the options in the description.
7. **Services**: one H3 per service: what it does and how it is started.
8. **Server**: free H3s first (what it stores, synchronizes or automates), then:
   - `### Endpoints`: a table `| Endpoint | What it does |`, the base path (`/api/addons/<addon>/<version>`) above it, and one line under it with who may call them. Check the handlers: an endpoint without `CurrentUser` needs no sign-in.
   - `### Events`: a table `| Event | When | Used by |` of the events the addon emits. An addon that only listens to server events says so in one line.
9. **Settings**: the `<SettingLocation />` of the addon root with its `scope` (see [Scope](#scope)), a short digest: what the settings cover and the parts whose scope differs, and a link to `settings.md`. No count of the settings or description of each one: that goes stale when settings change, and an update of `settings.md` can miss it.
10. **Related**: links to the pages that belong with it.

### Subpages

Next to `index.md`, only these:

- `settings.md`: when the addon has settings (see the Settings pages in this repo for the `<Setting>` layout, and [Scope](#scope)).
- One page per tab the addon adds to the web app, named after the tab (`kitsu-tab.md`, `reports-tab.md`). It uses `<PageInfo />` instead of `<AddonInfo />`, with `ui_purpose`, `ui_location`, `ui_access` and, when known, `ui_url` in the front matter. It follows the layout of the web UI pages (such as `reference/web-ui/production-tracking/overview.md`):
  1. The screenshot of the tab, then an intro paragraph: what the tab shows and does, and the related pages.
  2. What the tab shows: one or more H2s named after the parts of the tab (`## Graph`, `## Pairing list`), with H3s for their parts.
  3. `## Controls and interactions`: H3s for the toolbars, menus, dialogs, keyboard shortcuts and other actions.
  4. `## <Icon name="power-pack" /> Power features`, only for additions that need the Power Pack.
  5. `## Related`.
- `pipeline.md` for application integrations, and for other addons whose pipeline part is too large for the index (Deadline Cloud), with the title `<App> pipeline` and the sidebar label `Pipeline`. Nuke's page is the model:
  - `## Menus` > `### AYON menu`: prose that links the [AYON menu](website/docs/reference/pipeline/ayon-menu.md) page and says only what differs for the application; no list of the tools.
  - `## Products`: a table `| Product base type | Creator | What is published |`.
  - `## Creating products`: the creators' options as bullets.
  - `## Publishing` > `### What a publish does`: Collect, Validate, Extract and Integrate as bold-label bullets; then `### Validators`, one bullet per validator saying when it fails.
  - `## Loading`: a table with the loader names in bold, then `### Scene Inventory`.
  - `## Workfiles`, color management when the addon has it, and `## Troubleshooting`.
  - No launch hook section and no plugin tables; what a launch hook does is told where it matters (Setting up, Workfiles). Lookup tables (files, command options, a mapping per application) are fine.
- A page for a feature too large for the index, such as `power-pack/calculated-attributes.md`.

The addon gets a sidebar category with the index as its link, in alphabetical order in the Addons sidebar (one flat list, no groups), then the tab pages, `pipeline.md`, feature pages and `settings.md`.

### Scope

Where a setting can be set is shown as colored chips: the override colors of the settings editor for the first three, a color of its own for the site settings, which are a separate tree. `scope` takes one or more of these words:

| Word | Chip | Where it is set |
|---|---|---|
| `studio` | Studio | In the studio settings |
| `project` | Project | Overridden per project |
| `site` | Site | Overridden per machine, in a project (project settings with a site chosen) |
| `studio-site` | Studio site | Per machine for all projects: the addon's site settings |

Read them from the addon's settings models: a field's `scope=[...]`, where no `scope` means `studio project`, and the `site_settings_model` for `studio-site`.

- The first `<SettingLocation />` of each H2 has a `scope`: `<SettingLocation uri="..." scope="studio project" />`.
- The `uri` opens the setting when pasted in the URI bar of the web app. Without `studio` in the scope, it ends with the project and site to open: `?project=<project_name>` for `project`, `?project=<project_name>&site=<site_id>` when the scope has `site`.
- A `studio-site` location has no `uri`, since the site settings have none: `<SettingLocation scope="studio-site" />` reads **Settings > Site settings**.
- A `<Setting>` has a `scope` only when it differs from its section: `<Setting name="Enabled" scope="studio project">`.
- No "Studio only." notes in the text: the chips show it. A sentence is still worth it when a scope misleads, for example project overrides that a service ignores.

`scripts/check_addon_pages.py` checks these rules.

### Writing

- Reference, not a walkthrough: what there is and what it does. Step-by-step help belongs in the [guides](#guides).
- Impersonal, for the whole docs: no "you" or "your" ("the link types to create", "the studio's workflow"); steps use the imperative ("Install the addon"). Interface text is quoted exactly, even when it says "you". Developer tutorials may address the reader.
- Facts come from the code of the released tag. A help article is a source to absorb and verify, not to link.
- Released features only, no PR links.
- Shared content is written once and linked: the [AYON menu](website/docs/reference/pipeline/ayon-menu.md), the [shared validators](website/docs/reference/addons/core/pipeline.md) of Core, the user guides.
- Screenshots: webp in the page's `assets/` folder. A small screenshot next to the point it shows goes in `<Columns widths="60 40">`, saved at the size it should show. Screenshots not taken yet are an HTML comment: `<!-- screenshot: what it shows -->`.
- Notes that matter go in admonitions (`:::tip`, `:::note`, `:::caution`, `:::info`), not in plain text.
- Written for admins and artists, not developers: no class names, internal ids (action identifiers, creator identifiers, families, numeric access levels), storage or transport details (Redis, WebSockets, temp folders), or URL formats. Name a plugin by the label users see, such as **Extract burnins (Premium)**.
- Requirements list only what the reader has to provide, one short line each, without "tested with" versions; an optional addon says "optional:" and what it is needed for: another addon and what it is for ("The 3rd party binaries addon, for FFmpeg"), an application, credentials. Python libraries come with the bundle's dependency package: say so and ask for a recent one, since users can't check its contents. A requirement of another addon on this one belongs on that other page.
- Publish plugins are bold-label bullets of what happens (Collect, Validate, Extract…), like Core's [Publishing](website/docs/reference/addons/core/pipeline.md#publishing), not plugin tables. Launcher commands are a `| Command | What it does |` table.
- Settings that appear in the project settings but are read only from the studio settings get a `:::note Project settings have no effect` (see SSO, Keycloak, 3rd party binaries). No "off by default" notes: the settings page shows the defaults.
- A setting, page or term that is deprecated goes in a section of its own with a `:::danger` or `:::caution` (see Applications > Legacy application and tool attributes).
- A feature that is in the released code but doesn't work stays documented, with a `:::warning` that says what fails and the workaround (see Clockify > ftrack actions), and gets an issue in the addon's repo.
- One home per piece of content: the guides show how to get something done, the reference says what everything is and does. Link between them instead of repeating.
- Unreleased addons: `addon_flags: [unreleased]` and a "Not released yet" note; versions without `-dev` or `+dev`. An addon counts as released once it is available in the AYON Market: a GitHub release alone does not count (PureRef 0.1.0 is on GitHub only, so it is `unreleased`; `sources:` can still point to its tag). When the addon is released, drop both and point `sources:` to the tag.
