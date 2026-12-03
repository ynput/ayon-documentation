---
title: After Effects pipeline
sidebar_label: Pipeline
description: "How AYON works with Adobe After Effects: the AYON panel, the render and workfile products, render instances and the Render Queue, publishing locally or on the farm, loading and the Scene Inventory, workfile templates, scripts, color management, launch hooks and troubleshooting."
addon: aftereffects
addon_repo: ayon-aftereffects
addon_version: 0.3.10
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-aftereffects/tree/0.3.10
---

# After Effects pipeline

<AddonInfo />

How AYON works in Adobe After Effects: the panel the [After Effects addon](index.md) adds, how render products are created from compositions, published and loaded, and how workfiles, scripts and colors follow the project. The shared tools are described on their own pages; only the After Effects-specific behavior is here.

## AYON panel

The After Effects integration shows the [AYON menu](../../../pipeline/ayon-menu.md) as a CEP extension panel, **AYON** (extension id `io.ynput.AE.panel`), in After Effects. The panel talks to the AYON launcher through a local WebSocket server, so AYON works with one running After Effects instance at a time. When the connection drops, a banner shows its state, with a **Retry now** button.

<!-- screenshot: the AYON panel in After Effects with its four groups expanded -->

The buttons are in four groups that can be collapsed; the panel remembers which groups are closed:

- **Pipeline**: **Workfiles...**, **Version Up Workfile** (shown when [Version Up Workfile](../../essentials/core/settings.md#tools-version-up-workfile) is on in the core settings), **Load...**, **Publish...** and **Manage...**, which opens the [Scene Inventory](../../../pipeline/scene-inventory.md). There is no **Create...** button: products are created on the create tab of the [Publisher](../../../pipeline/publisher.md).
- **Scene Settings**: **Set Resolution** and **Set Frame Range** set the selected compositions from the attributes of the task, or of the folder when there is no task; **Apply All Settings** does both.
- **Templates**: **Create Placeholder**, **Update Placeholder** and **Build Workfile from template**, see [Workfile templates](#workfile-templates).
- **Scripts**: **Script Editor**, **Run Scripts...**, see [Scripts](#scripts), and **Experimental Tools...**.

When a button fails, the error message is shown in a status line at the bottom of the panel.

The extension is installed, and the panel opened on every launch, by the [launch hooks](#launch-hooks), as set in the [General](settings.md#general) settings.

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `render` | **Render** | A video or an image sequence rendered from a composition through the After Effects Render Queue, with optional review. |
| `workfile` | Created automatically | The `.aep` project. It is recreated when it is removed. |

The **Render** creator can make other product types on the base type `render`, listed in its [Product type items](settings.md#creator-plugins) setting; see [Product types](../../../pipeline/product-types.md).

## Creating render products

A render instance is tied to one composition. The creator uses the selected compositions, or every composition when **Use selection** is off, and makes one instance per composition. The composition name goes into the product name through the `{composition}` key of the product name template; when several compositions are created at once, the composition name is always added.

When an instance is created, with the defaults of the [Creator plugins](settings.md#creator-plugins) settings:

- The composition is added to the Render Queue when it is not there yet.
- The composition is renamed to the product name, and renamed again when the product name changes. The original name is restored when the instance is removed.
- The frame range, frame rate and resolution of the composition are set from the task.

Each instance has two attributes in the Publisher:

- **Render target**: **Local machine rendering**, **Farm rendering** or **Use existing frames**.
- **Review**: the render also gets review media. Its default comes from the **Review** setting of the creator.

With **Sync created products with render queue** on, the Publisher mirrors the Render Queue each time it opens or refreshes: a composition queued directly in After Effects gets a render instance with the default variant in the current context, and an instance whose composition left the queue is removed.

The instance data is stored in the project's metadata.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what After Effects adds.

### Render targets

The render settings and the output file name come from the composition's item in the Render Queue, which must be there exactly once. A Render Queue item that is already rendered (**Done**) is never edited; when AYON needs to change its output, it works on a copy.

| Render target | What happens |
|---|---|
| **Local machine rendering** | The Render Queue item is rendered into a staging folder and the files found there are published. With **Review** on, the first representation is used for review. |
| **Farm rendering** | The expected files are computed in a `renders/aftereffects/<workfile name>` folder next to the workfile, and the farm addon submits the render with `aerender` and the publish job. The audio of the composition is passed to the job. |
| **Use existing frames** | The files already rendered from the Render Queue item are collected and published, without rendering again. |

The render version takes the version of the workfile, so the workfile name needs a version, such as `sh010_comp_v001.aep`.

### What a publish does

- **Collect**: the render instances are built from the compositions and their Render Queue items. A problem with the Render Queue item of one composition is recorded on its instance for **Validate Render Queue** instead of stopping the collection.
- **Validate**:
  - **Validate Render Queue**: the composition has exactly one Render Queue item. **Repair** keeps one item and removes the others, or adds a missing composition to the queue.
  - **Validate Scene Settings**: the composition's duration, and, unless skipped for the task, its frame range, handles, frame rate and resolution, match the task or folder; the workfile exists on disk. It has a **Repair** action; what is checked is set in [Publish plugins](settings.md#publish-plugins).
  - **Validate Footage Items**: the files of the footage used in the composition exist on the machine, since After Effects fails silently on missing files.
  - **Validate Footage Location**: all footage of the project is under a project root, so the farm and other machines can reach it. It has a **Select invalid footage** action; off by default.
  - **Validate Rendered Files**: for **Use existing frames**, the files expected from the Render Queue exist. It has a **Repair** action.
  - **Validate Instance in Context**: the instance's folder and task are the current context. It has a **Repair** action.
  - Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.
- **Extract**: the project is saved, the composition names are stored with the workfile representation (Premiere Pro uses them to choose a composition to load), and local renders are rendered.
- **Farm submission**: the publish highlight is removed from the composition name before the submission and added back after it.
- **Integrate**: after a successful publish, the optional **Increment Workfile** plugin saves the next workfile version.

### Farm rendering

The farm path is described in [Farm](../../../pipeline/farm.md). After Effects renders on the farm with the [Deadline addon](../../farm-managers/deadline/index.md).

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the panel):

| Loader | Products | Creates |
|---|---|---|
| **Load file** | `image`, `plate`, `render`, `prerender`, `review`, `audio`, `workfile` | Imported footage. Representations with several files are imported as a sequence, interpreted at the frame rate of the version, task or folder. A `.psd` file is imported as a composition. |
| **Load JSON Background** | `background` | A folder of the images of a background JSON, with a composition that has one layer per image. |

### Scene Inventory

The [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...** in the panel) lists the loaded items, which can be updated, switched or removed there. After Effects adds **Lock versions** and **Unlock versions**: a locked item keeps its version.

## Workfiles

Projects are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Workfiles...**). At launch, the last workfile of the task is opened when there is one; whether that happens is a core setting, see [Open last workfile on launch](../../essentials/core/settings.md#workfiles-open-last-workfile-on-launch).

### Workfile templates

After Effects has two ways to start a workfile from a template:

- **Workfile Builder**: a template project per task type, set in the [Workfile Builder](settings.md#workfile-builder) settings, optionally saved as the first workfile.
- **Templated workfile build**: the [template builder](../../../pipeline/template-builder.md), with profiles in the [Templated Workfile Build Settings](settings.md#templated-workfile-build-settings). **Build Workfile from template** in the panel builds the workfile. Placeholders are compositions, made with **Create Placeholder** and edited with **Update Placeholder**. There are two placeholder plugins, **AfterEffects create** and **AfterEffects load**. Populating a create placeholder renames the composition, creates a `render` instance on it and applies the task's frame range and resolution.

## Scripts

Scripts (`.js` or `.jsx`) are listed per project in the [Scripts](settings.md#scripts) settings, optionally limited to task types and task names. A script path can use the keys of the current context, the project roots and environment variables.

- **Automatic scripts** run when a workfile is opened.
- **Manual scripts** are listed in the **Run Scripts...** window of the panel, which runs the selected script in After Effects and shows the result. **Refresh** reloads the list from the project settings.

**Script Editor** opens AYON's Python console (**Python Script Editor - AFX**) in the AYON process that drives After Effects.

## Color management

When enabled in the [OCIO config](settings.md#ocio-config) settings, After Effects follows the color management of the core addon, with optional file rules of its own; see [Color management in publishing](../../../pipeline/color-management-in-publishing.md).

## Launch hooks

These hooks run when After Effects is started from the [Launcher](../../../pipeline/launcher.md) on the local machine:

- **Install AYON extension**: installs the extension into the user's Adobe CEP extensions folder, and replaces it when its version differs from the one in the addon. Failures are logged and do not stop the launch. Set by **Install AYON Extension**.
- **Open panel on launch**: places a startup script in the After Effects Scripts/Startup folder that opens the panel. Set by **Auto-open AYON Panel**.
- **Launch arguments**: starts After Effects through the AYON launch script, with the last workfile or a given workfile when one exists. On Windows, the After Effects console window is shown only when the launcher runs as `ayon_console`.

## Troubleshooting

- **Validate Render Queue fails**: the composition is in the Render Queue more than once, often after queuing it again after a local render, or not at all. **Repair** fixes the queue; check the Output Module of the remaining item afterwards, then refresh the Publisher.
- **Missing workfile version**: the render can't be versioned because the workfile name has no version. Save the workfile with the Workfiles tool, and check that `aftereffects` is in the host names of the core **Collect Version from Workfile** plugin.
- **The panel shows a connection banner**: the panel lost the WebSocket connection to the launcher. It reconnects on its own; **Retry now** forces a new attempt.
- **Validate Footage Items fails**: footage files are missing on this machine. Relink or copy them, since After Effects renders them as missing without an error.

## Related

- [After Effects addon](index.md)
- [After Effects addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
- [Premiere Pro addon](../premiere-pro/index.md)
