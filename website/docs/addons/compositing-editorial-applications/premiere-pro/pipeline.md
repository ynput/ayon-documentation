---
title: Premiere Pro pipeline
sidebar_label: Pipeline
description: "How AYON works with Adobe Premiere Pro: the AYON panel and its connection, where AYON stores its data, the workfile product, loading footage, image sequences and After Effects compositions into bins, the launch hooks and troubleshooting."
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

## AYON panel

The Premiere Pro integration shows the [AYON menu](../../../pipeline/ayon-menu.md) as a CEP extension panel, **AYON** (extension bundle id `io.ynput.PPRO.panel`), opened from **Window > Extensions** in Premiere Pro. It has these buttons:

- **Workfiles...**: the [Workfiles tool](../../../pipeline/workfiles.md). Premiere Pro workfiles use the `.prproj` extension.
- **Load...**, **Publish...** and **Manage...**: the [Loader](../../../pipeline/loader.md), the [Publisher](../../../pipeline/publisher.md) and the [Scene Inventory](../../../pipeline/scene-inventory.md).
- **Experimental Tools...**: the [Experimental tools](../../../pipeline/experimental-tools.md) window.

The panel has no buttons for the resolution, the frame range or templated workfiles.

<!-- screenshot: the AYON panel in Premiere Pro -->

### Connection

When Premiere Pro is started from the [Launcher](../../../pipeline/launcher.md), a pre-launch hook starts a Python process with the AYON tools next to it. The panel talks to that process over a local WebSocket connection (default `ws://localhost:8096/ws/`, set with the `WEBSOCKET_URL` environment variable). The panel buttons call the AYON tools, and AYON calls back into Premiere Pro to open, save, import and replace items.

### Where AYON stores its data

AYON stores its data, such as the created instances and the loaded containers, in the project file: in the description field of a clip in a bin named `AYON Metadata - DO NOT DELETE`. Deleting that bin loses the information about the loaded items.

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `workfile` | Created automatically | The current `.prproj` file. |

The workfile instance is created without artist action and re-created when removed. It can be switched off for a publish in the Publisher, and follows the new folder or task when the context of the session changes.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md). Premiere Pro publishes only the workfile:

- **Collect**: the path of the current project file, and a `prproj` representation for the `workfile` instance.
- **Validate**: the addon has no validators of its own; Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run.
- **Integrate**: the optional **Increment Workfile** saves the project as the next workfile version after the publish, unless a plugin of the publish failed.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the panel):

| Loader | Products | Creates |
|---|---|---|
| **Load file** | Image and video files of any product | A bin named after the folder and product, with the imported files. Representations with several files are imported as an image sequence. |
| **Load AfterEffects Compositions** | `workfile` as `.aep` | One bin for each composition chosen in the **Available compositions** option. The compositions listed come from the data that the [After Effects addon](../after-effects/index.md) stores with the published workfile. |

### Scene Inventory

The loaded items are listed in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**), where they can be updated to another version, switched to another folder or product, and removed. When an image sequence is updated, the existing item is pointed to the new files, so the trims of its clips in the sequences are kept; when that is not possible, the new files are imported and the clips repointed, which can lose trims.

## Launch hooks

These hooks run when Premiere Pro is started from the Launcher on the local machine:

- **Install AYON extension**: with **Install AYON Extension** on in the [settings](settings.md), extracts the extension into the user's CEP extensions folder, and replaces an installed one only when the bundle versions differ. Failures are logged as warnings and do not stop the launch.
- **Premiere prelaunch**: starts Premiere Pro through the AYON launch script, with the workfile to open (a given workfile, or the last workfile when it exists and opening it is requested), and tells the integration whether to show the Workfiles tool on launch. On Windows, the console window is shown only when the launcher runs as `ayon_console`.

## Troubleshooting

- **The AYON panel is missing under Window > Extensions**: the extension is not installed. Keep **Install AYON Extension** on, or install `extension.zxp` from the addon with an extension installer.
- **Loaded items are no longer listed in the Scene Inventory**: the `AYON Metadata - DO NOT DELETE` bin was deleted from the project.
- **The panel buttons do nothing**: the panel can't reach the AYON process. Start Premiere Pro from the Launcher, and check that nothing else uses the WebSocket port.

## Related

- [Premiere Pro addon](index.md)
- [Premiere Pro addon settings](settings.md)
- [After Effects pipeline](../after-effects/pipeline.md)
