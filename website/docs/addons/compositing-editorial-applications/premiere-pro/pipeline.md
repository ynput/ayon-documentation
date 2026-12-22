---
title: Premiere Pro pipeline
sidebar_label: Pipeline
description: "How AYON works with Adobe Premiere Pro: the AYON panel and its connection, where AYON stores its data, the workfile product, loading footage, image sequences and After Effects compositions into bins, workfiles and troubleshooting."
addon: premiere
addon_repo: ayon-premiere
addon_version: 0.2.4
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-premiere/tree/0.2.4
---

# Premiere Pro pipeline

<AddonInfo />

How AYON works in Adobe Premiere Pro: the panel the [Premiere Pro addon](index.md) adds, how the project file is published, and how footage and compositions are loaded into bins. The shared tools are described on their own pages; only the Premiere Pro-specific behavior is here.

## Menus

### AYON panel

The Premiere Pro integration shows the [AYON menu](../../../pipeline/ayon-menu.md) as a CEP extension panel, **AYON** (**Window > Extensions > AYON**), with the AYON tools and **Experimental Tools...**. It has no workfile actions and no template builder entries.

<!-- screenshot: the AYON panel in Premiere Pro -->

The panel is the extension `extension.zxp` (extension bundle id `io.ynput.PPRO.panel`) that ships with the addon. With **Install AYON Extension** on in the [settings](settings.md), a launch hook extracts it into the user's CEP extensions folder on local launches, and replaces an installed one only when the bundle versions differ. Failures are logged as warnings and don't stop the launch.

### Connection

When Premiere Pro is started from the [Launcher](../../../pipeline/launcher.md), it starts through the AYON launch script, which runs a Python process with the AYON tools next to it. The panel talks to that process over a local WebSocket connection (default `ws://localhost:8096/ws/`, set with the `WEBSOCKET_URL` environment variable). The panel buttons call the AYON tools, and AYON calls back into Premiere Pro to open, save, import and replace items.

## Products

The [Publisher](../../../pipeline/publisher.md) (**Publish...** in the AYON panel) publishes one product:

| Product base type | Creator | What is published |
|---|---|---|
| `workfile` | Created automatically | The current `.prproj` file. |

The workfile instance is created without artist action and re-created when removed. It can be switched off for a publish in the Publisher, and follows the new folder or task when the context of the session changes.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Premiere Pro adds.

### What a publish does

- **Collect**: the path of the current project file, and a `prproj` representation for the `workfile` instance.
- **Validate**: the addon has no validators of its own; Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run.
- **Integrate**: after the publish, **Increment Workfile**, which is optional, saves the project as the next workfile version, unless a plugin of the publish failed.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON panel):

| Loader | Products | What it creates |
|---|---|---|
| **Load file** | Image and video files of any product | A bin named after the folder and product, with the imported files. Representations with several files are imported as an image sequence. |
| **Load AfterEffects Compositions** | Workfile, as `.aep` | One bin for each composition chosen in the **Available compositions** option. The compositions listed come from the data that the [After Effects addon](../after-effects/index.md) stores with the published workfile. |

### Scene Inventory

The [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...** in the AYON panel) lists the loaded items, to update them to another version, switch them to another folder or product, or remove them. When an image sequence is updated, the existing item is pointed to the new files, so the trims of its clips in the sequences are kept; when that is not possible, the new files are imported and the clips repointed, which can lose trims.

### Where AYON stores its data

AYON stores its data, such as the created instances and the loaded containers, in the project file: in the **Description** metadata of a placeholder sequence named `AYON Metadata - DO NOT DELETE`, which is created when it is missing.

:::caution Don't delete the AYON metadata sequence
Deleting the `AYON Metadata - DO NOT DELETE` sequence loses the information about the loaded items and the instances. A new, empty one is created the next time AYON reads its data.
:::

## Workfiles

Premiere Pro projects (`.prproj`) are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Workfiles...** in the AYON panel). The launch opens the given workfile, or the last workfile when it exists and opening it is requested, see [Open last workfile on launch](../../essentials/core/settings.md#workfiles-open-last-workfile-on-launch), and shows the Workfiles tool when the launch asks for it. On Windows, the console window is shown only when the launcher runs as `ayon_console`.

## Troubleshooting

- **The AYON panel is missing under Window > Extensions**: the extension is not installed. Keep **Install AYON Extension** on, or install `extension.zxp` by hand with an extension manager such as Anastasiy's Extension Manager. The file is in the addon folder of the launcher's user data: `ayon_premiere/api/extension.zxp` in `%LOCALAPPDATA%\Ynput\AYON\addons\premiere_<version>` on Windows, `~/Library/Application Support/Ynput/AYON/addons/premiere_<version>` on macOS and `~/.local/share/Ynput/AYON/addons/premiere_<version>` on Linux.
- **Loaded items are no longer listed in the Scene Inventory**: the `AYON Metadata - DO NOT DELETE` sequence was deleted from the project.
- **The Publisher or the Scene Inventory doesn't open after an error**: the AYON data in the project may be broken. As a last resort, delete the `AYON Metadata - DO NOT DELETE` sequence; it is created again empty, so the loaded items are no longer tracked.
- **The panel buttons do nothing**: the panel can't reach the AYON process. Start Premiere Pro from the Launcher, and check that nothing else uses the WebSocket port.

## Related

- [Premiere Pro addon](index.md)
- [Premiere Pro addon settings](settings.md)
- [After Effects pipeline](../after-effects/pipeline.md)
