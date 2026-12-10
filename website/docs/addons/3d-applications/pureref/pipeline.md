---
title: PureRef pipeline
sidebar_label: Pipeline
description: "How AYON works with PureRef, not released yet: how the integration works, the AYON tools window, the image and workfile products, what a publish does, loading, and workfiles with their AYON metadata."
addon: pureref
addon_repo: ayon-pureref
addon_version: 0.1.0
addon_flags: [unreleased]
verified: 2026-12-04
sources:
  - https://github.com/ynput/ayon-pureref/tree/0.1.0
---

# PureRef pipeline

<AddonInfo />

## How the integration works

The addon drives PureRef through its command line and a local WebSocket connection:

1. The launch replaces the PureRef command with an AYON process that runs `launch_script.py`, and stores the PureRef executable in `PUREREF_EXE`. On Windows the process gets its own console window.
2. The AYON process starts a WebSocket server on a free port, sets `WEBSOCKET_URL` to it (`ws://localhost:6010` when it is not set), starts PureRef and waits for it to connect.
3. After the connection, the process shows the **Ayon tools** window.
4. Opening, saving and exporting run the PureRef executable with command line commands such as `load`, `save`, `exportScene` and `exit`.

The launch also starts PureRef with these settings: `OpenFilesIn=CurrentWindow`, `Unsaved_Scene_Behavior=Discard`, `Always_On_Top=true` and `PeriodicSave=true`. All of this applies to local launches of the `pureref` application group. The addon sets `AYON_LOG_NO_COLORS=1` when it is not set and removes `QT_AUTO_SCREEN_SCALE_FACTOR` from the environment.

## Menus

### AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) of PureRef is the **Ayon tools** window, which stays on top while PureRef runs. It has the AYON tools without the Scene Inventory.

<!-- screenshot: the Ayon tools window next to a PureRef board -->

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `image` | Image | The board rendered to an image |
| `workfile` | Workfile | The `.pur` file itself, created automatically |

## Creating products

Products are created in the **Create** tab of the [Publisher](../../../pipeline/publisher.md). The **Image** creator has one attribute, **Review** (on by default), which marks the published image as reviewable.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md).

### What a publish does

- **Collect**: the path of the current workfile (with an error in the log when the board is not saved), and the `.pur` file as the representation of the workfile instance.
- **Validate**: that the workfile is saved, see [Validators](#validators).
- **Extract**: **Extract Image** loads the workfile in PureRef, exports the board with the `exportScene` command and adds a representation named after the image extension. When **Review** is on, the image gets the `review` family and its representation the `review` tag, with the frame range 1001 to 1001 and the frame rate of the context. **Save current file** saves the workfile as the next version.
- **Integrate**: core integrates the representations.

Extract Image adds these options to the Publisher, with their defaults from the [Extract Image](settings.md#publish-extract-image) settings:

- **Resolution width**, **Resolution height**: the size of the exported image in pixels.
- **Canvas background**, **Image borders**, **Include children**: the matching options of the export.

:::caution
In version 0.1.0 the values of **Canvas background**, **Image borders** and **Include children** do not reach the export command, which always runs with the three options off.
:::

### Validators

- **Validate Workfile is saved** (`workfile`): fails when the current file is `untitled.pur`, the unsaved board.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the tools window):

| Loader | Loads | What it does |
|---|---|---|
| **Load Image** | `render2d`, `source`, `plate`, `render`, `prerender`, `review`, `image` (the image extensions known to AYON core) | Opens the image in PureRef, which adds it to the current board, and records a container for it. |
| **Load Workfile** | `workfile` (`.pur`) | Opens the board in PureRef as the current workfile. |

The loaders have no update or remove actions, so loaded images can't be updated or removed from the [Scene Inventory](../../../pipeline/scene-inventory.md).

## Workfiles

Boards are opened and saved as `.pur` with the [Workfiles tool](../../../pipeline/workfiles.md) (**Workfile...** in the tools window). At launch, PureRef opens the last workfile, and `CURRENT_PUR` points to it. When the last workfile is not used or does not exist, PureRef starts with an empty `untitled.pur` in the temporary folder of the project.

A `.pur` file has no place for AYON data, so the addon keeps it as JSON files in a `.pureref_metadata` folder in the work directory (`AYON_WORKDIR`):

- `context`: the project, folder path and task of the session.
- `create_context`: the creator context data, such as publish attribute states.
- `instances`: the publish instances of the workfile.
- `containers`: the items loaded into the workfile.

The last three are kept in a subfolder named after the workfile, and are copied to the new name when the workfile is saved under a new name through AYON. When PureRef closes, the data of the `untitled` workfile is removed. The addon can't detect unsaved changes in PureRef, so the workfile is always reported as having none.

## Related

- [PureRef addon](index.md)
- [PureRef addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Product types](../../../pipeline/product-types.md)
