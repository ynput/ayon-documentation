---
title: After Effects pipeline
sidebar_label: Pipeline
description: "How AYON works with Adobe After Effects: the AYON panel, the render and workfile products, render instances and the Render Queue, publishing locally or on the farm, loading and the Scene Inventory, workfile templates, scripts, color management and troubleshooting."
addon: aftereffects
addon_repo: ayon-aftereffects
addon_version: 0.3.12
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-aftereffects/tree/0.3.12
---

# After Effects pipeline

<AddonInfo />

How AYON works in Adobe After Effects: the panel the [After Effects addon](index.md) adds, how render products are created from compositions, published and loaded, and how workfiles, scripts and colors follow the project. The shared tools are described on their own pages; only the After Effects-specific behavior is here.

## Menus

### AYON panel

<Columns widths="60 40">
<Column>

The After Effects integration shows the [AYON menu](../../pipeline/ayon-menu.md) as a CEP extension panel, **AYON** (**Window > Extensions > AYON**). Its buttons are in four groups that can be collapsed, and the panel remembers which groups are closed: **Pipeline**, with the AYON tools (with **Version Up Workfile** when its core setting is on); **Scene Settings**, with the workfile actions **Set Resolution**, **Set Frame Range** and **Apply All Settings**, which apply to the selected compositions; **Templates**, with the template builder entries, see [Workfile templates](#workfile-templates); and **Scripts**, with **Experimental Tools...**. There is no **Create...** button: products are created on the create tab of the [Publisher](../../pipeline/publisher.md). After Effects adds:

- **Script Editor**: opens AYON's Python console (**Python Script Editor - AFX**) in the AYON process that drives After Effects.
- **Run Scripts...**: runs the manual scripts of the project, see [Scripts](#scripts).

</Column>
<Column>

![The AYON panel in After Effects: Workfiles..., Load..., Publish..., Manage..., then Set Resolution, Set Frame Range and Apply All Settings, then Create placeholder, Update placeholder and Build Workfile from template, then Experimental Tools...](assets/ayon-panel.webp)

</Column>
</Columns>

When a button fails, the error message is shown in a status line at the bottom of the panel.

The panel talks to the AYON launcher through a local WebSocket server. When the connection drops, a banner shows its state, with a **Retry now** button.

:::caution One After Effects at a time
AYON works with one running After Effects instance at a time, since the panel and the AYON process share one local connection. Several instances at once can lead to unexpected behavior.
:::

The panel is the extension `extension.zxp` (extension id `io.ynput.AE.panel`) that ships with the addon. Two launch hooks, set in the [General](settings.md#general) settings, prepare it for launches on the local machine:

- **Install AYON Extension**: installs the extension into the user's Adobe CEP extensions folder, and replaces it when its version differs from the one in the addon. Failures are logged and don't stop the launch.
- **Auto-open AYON Panel**: places a startup script in the After Effects `Scripts/Startup` folder that opens the panel on every launch.

### Scripts

Scripts (`.js` or `.jsx`) are listed per project in the [Scripts](settings.md#scripts) settings, optionally limited to task types and task names. A script path can use the keys of the current context, the project roots and environment variables.

- **Automatic scripts** run when a workfile is opened.
- **Manual scripts** are listed in the **Run Scripts...** window of the panel, which runs the selected script in After Effects and shows the result. **Refresh** reloads the list from the project settings.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `render` | **Render** | A video or an image sequence rendered from a composition through the After Effects Render Queue, with optional review. |
| `workfile` | Created automatically | The `.aep` project. It is recreated when it is removed; to skip it, switch it off in the Publisher. |

The **Render** creator can make other product types on the base type `render`, listed in its [Product type items](settings.md#creator-plugins) setting; see [Product types](../../pipeline/product-types.md).

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Publish...** in the AYON panel). A render instance is tied to one composition. The creator uses the selected compositions, or every composition when **Use selection** is off, and makes one instance per composition. The composition name goes into the product name through the `{composition}` key of the product name template; **Use composition name in product** adds it also when the template has no such key, with its default from the settings; when several compositions are created at once, the composition name is always added.

When an instance is created, with the defaults of the [Creator plugins](settings.md#creator-plugins) settings:

- The composition is added to the Render Queue when it is not there yet.
- The composition is renamed to the product name, and renamed again when the product name changes. The original name is restored when the instance is removed.
- The frame range, frame rate and resolution of the composition are set from the task.

Each instance has two attributes in the Publisher:

- **Render target**: **Local machine rendering**, **Farm rendering** or **Use existing frames**, see [Render targets](#render-targets).
- **Review**: the render also gets review media. Its default comes from the **Review** setting of the creator.

With **Sync created products with render queue** on, the Publisher mirrors the Render Queue each time it opens or refreshes: a composition queued directly in After Effects gets a render instance with the default variant in the current context, and an instance whose composition left the queue is removed.

The instance data is stored in the metadata of the project file.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what After Effects adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the installed extension version, compared with the one in the addon (optional), the current file, the audio of the composition, the footage items, the review and the workfile. The render instances are built from the compositions and their Render Queue items; a problem with the Render Queue item of one composition is recorded on its instance for **Validate Render Queue** instead of stopping the collection.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: the project is saved, the composition names are stored with the workfile representation (Premiere Pro uses them to choose a composition to load), and local renders are rendered, see [Render targets](#render-targets).
- **Farm submission**: the publish highlight is removed from the composition name before the submission and added back after it.
- **Integrate**: after a successful publish, **Increment Workfile**, which is optional, saves the next workfile version.

### Render targets

The render settings and the output file name come from the Output Module of the composition's item in the Render Queue, which must be there exactly once. A Render Queue item that is already rendered (**Done**) is never edited; when AYON needs to change its output, it works on a copy.

- **Local machine rendering**: the Render Queue item is rendered into a staging folder and the files found there are published. With **Review** on, the first representation is used for review.
- **Farm rendering**: the expected files are computed in a `renders/aftereffects/<workfile name>` folder next to the workfile, and the farm addon submits the render with `aerender` and the publish job. The audio of the composition is passed to the job. See [Farm rendering](#farm-rendering).
- **Use existing frames**: the files already rendered from the Render Queue item are collected and published, without rendering again. Every frame of the range has to exist, see [Validators](#validators).

The render version takes the version of the workfile, so the workfile name needs a version, such as `sh010_comp_v001.aep`.

### Validators

- **Validate Render Queue** fails when the composition doesn't have exactly one Render Queue item. **Repair** keeps one item and removes the others, or adds a missing composition to the queue.
- **Validate Scene Settings** fails when the composition's duration, or, unless skipped for the task, its frame range, handles, frame rate or resolution, differ from the task or folder, or when the workfile doesn't exist on disk. It has a **Repair** action; what is checked is set in [Publish plugins](settings.md#publish-plugins).
- **Validate Footage Items** fails when files of the footage used in the composition are missing on the machine, since After Effects fails silently on missing files.
- **Validate Footage Location** (off by default) fails when footage of the project isn't under a project root, so the farm and other machines can't reach it. It has a **Select invalid footage** action.
- **Validate Rendered Files** fails, for **Use existing frames**, when any file expected from the Render Queue doesn't exist. It has a **Repair** action.
- **Validate Instance in Context** fails when the folder or task of the instance isn't the current context. It has a **Repair** action.

### Farm rendering

The farm path is described in [Farm](../../pipeline/farm.md). After Effects renders on the farm with the [Deadline addon](../deadline/index.md).

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON panel):

| Loader | Products | What it creates |
|---|---|---|
| **Load file** | Image, plate, render, prerender, review, audio, workfile | Imported footage. Representations with several files are imported as a sequence, interpreted at the frame rate of the version, task or folder. A `.psd` file is imported as a composition. |
| **Load JSON Background** | Background | A folder of the images of a background JSON, with a composition that has one layer per image. |

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON panel) lists the loaded items, which can be updated, switched or removed there. After Effects adds:

- **Lock versions** and **Unlock versions**: a locked item keeps its version.

## Workfiles

Projects are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Workfiles...** in the AYON panel), which opens when After Effects starts, unless `AYON_AFTEREFFECTS_WORKFILES_ON_LAUNCH` turns it off. The launch starts After Effects through the AYON launch script, with the last workfile of the task or a given workfile when one exists; whether the last workfile opens is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch). A warning is shown at the start when the project has outdated loaded items. With a **Task in-use notification** profile of the [Power Pack](../power-pack/index.md), After Effects tells the artist when somebody else is working on the same task. On Windows, the After Effects console window is shown only when the launcher runs as `ayon_console`.

### Workfile templates

After Effects has two ways to start a workfile from a template:

- **Workfile Builder**: a template project per task type, set in the [Workfile Builder](settings.md#workfile-builder) settings, optionally saved as the first workfile.
- **Templated workfile build**: the [template builder](../../pipeline/template-builder.md), with profiles in the [Templated Workfile Build Settings](settings.md#templated-workfile-build-settings). **Build Workfile from template** in the panel builds the workfile. Placeholders are compositions, made with **Create Placeholder** and edited with **Update Placeholder**. There are two placeholder plugins:
  - **AfterEffects load**: loads a representation of a product into the composition when the template is built, for example the `png` of `imageMain` of the current folder. Other layers in the composition, such as guides and text, are kept.
  - **AfterEffects create**: populating it renames the composition, creates a `render` instance on it and applies the task's frame range and resolution.

## Color management

When enabled in the [OCIO config](settings.md#ocio-config) settings, After Effects follows the color management of the core addon, with optional file rules of its own; see [Color management in publishing](../../pipeline/color-management-in-publishing.md).

## Troubleshooting

- **The AYON panel is missing**: the extension isn't installed. Turn on **Install AYON Extension** in the [General](settings.md#general) settings, or install `extension.zxp` by hand with an extension manager such as Anastasiy's Extension Manager. The file is in the addon folder of the launcher's user data: `ayon_aftereffects/api/extension.zxp` in `%LOCALAPPDATA%\Ynput\AYON\addons\aftereffects_<version>` on Windows, `~/Library/Application Support/Ynput/AYON/addons/aftereffects_<version>` on macOS and `~/.local/share/Ynput/AYON/addons/aftereffects_<version>` on Linux.
- **The panel shows a connection banner**: the panel lost the WebSocket connection to the launcher. It reconnects on its own; **Retry now** forces a new attempt.
- **Validate Render Queue fails**: the composition is in the Render Queue more than once, often after queuing it again after a local render, or not at all. **Repair** fixes the queue; check the Output Module of the remaining item afterwards, then refresh the Publisher.
- **A local publish seems stuck in Extract Local Render**: After Effects may be waiting on a warning dialog of its own. Check the After Effects window.
- **Missing workfile version**: the render can't be versioned because the workfile name has no version. Save the workfile with the Workfiles tool, and check that `aftereffects` is in the host names of the core **Collect Version from Workfile** plugin.
- **Validate Footage Items fails**: footage files are missing on this machine. Relink or copy them, since After Effects renders them as missing without an error.

## Related

- [After Effects addon](index.md)
- [After Effects addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Templated workfile builder](../../pipeline/template-builder.md)
- [Premiere Pro addon](../premiere-pro/index.md)
