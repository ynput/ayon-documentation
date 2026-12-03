---
title: PureRef addon
icon: pureref
sidebar_label: Overview
description: "The AYON integration for PureRef: requirements and setup, how PureRef is launched with a small AYON process, the AYON tools window, the workfile metadata, the image and workfile products it creates and publishes, the loaders, and where its settings are."
addon: pureref
addon_repo: ayon-pureref
addon_version: 0.1.0
addon_surfaces: [pipeline, settings]
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-pureref/tree/0.1.0
  - https://github.com/ynput/ayon-applications/tree/1.4.6
---

# PureRef addon

<AddonInfo />

The PureRef addon connects [PureRef](https://www.pureref.com), a reference image board application, to AYON, for artists who collect reference boards on AYON tasks. It publishes a board as an image or as a workfile, and loads images and boards into PureRef.

## Requirements

- Applications: <Icon name="pureref" /> PureRef, as the `pureref` host of the [Applications addon](../../essentials/applications/index.md). The default variant is `2.1.3` with the executable `C:\Program Files\PureRef\PureRef.exe` on Windows; no macOS or Linux executable is set by default.
- The addon is installed from its GitHub release, as it is not listed in the AYON Market.

## Features

- **AYON tools window**: the Loader, Publisher and Workfiles tool next to PureRef, see [AYON tools window](#ayon-tools-window).
- **Workfiles**: `.pur` boards opened and saved in their task context, with the AYON data kept beside them, see [Workfile metadata](#workfile-metadata).
- **Publish a board**: the board as an image, optionally reviewable, or as a workfile, see [Products](#products) and [Publishing](#publishing).
- **Load references**: images and boards added to PureRef, see [Loading](#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the PureRef executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make PureRef available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).

## Pipeline

### How the integration works

The addon works through the PureRef command line and a local WebSocket connection.

1. Launch hooks replace the PureRef command with an AYON process that runs `launch_script.py`. The hooks set the environment variable `PUREREF_EXE` to the PureRef executable.
2. The AYON process starts a WebSocket server on a free port and starts PureRef. It waits for PureRef to connect. `WEBSOCKET_URL` defaults to `ws://localhost:6010` when it is not set, and the process sets it to the port it uses.
3. After the connection, the process shows the **Ayon tools** window. The connection also offers routes for the Workfiles, Loader and Publisher tools.
4. Operations such as opening, saving and exporting run the PureRef executable with command line commands such as `load`, `save`, `exportScene` and `exit`.

### Launch hooks

| Hook | Order | What it does |
|---|---|---|
| `PureRefStartupScript` | 10 | Stores the executable in `PUREREF_EXE` and wraps the launch in the AYON process described above. |
| `ConfigurePureRefSettings` | 11 | Adds PureRef settings arguments to the launch: `OpenFilesIn=CurrentWindow`, `Unsaved_Scene_Behavior=Discard`, `Always_On_Top=true` and `PeriodicSave=true`. |
| `SetCurrentPurerefWorkfile` | 12 | Passes the last workfile to PureRef and sets `CURRENT_PUR` to it. When the last workfile is not used or does not exist, an empty `untitled.pur` in the temporary folder of the project is used. |
| `LaunchServerNoWindow` | 1000 | Windows only. Starts the process in a new console window. |

All hooks apply to local launches of the `pureref` application group. The addon also sets `AYON_LOG_NO_COLORS=1` when it is not set and removes `QT_AUTO_SCREEN_SCALE_FACTOR` from the environment.

### AYON tools window

The window **Ayon tools** stays on top while PureRef runs:

| Button | Opens |
|---|---|
| **Load...** | The [Loader](../../../pipeline/loader.md). |
| **Publish...** | The [Publisher](../../../pipeline/publisher.md), where products are also created. |
| **Workfile...** | The [Workfiles tool](../../../pipeline/workfiles.md). Workfiles use the `.pur` extension. |

<!-- screenshot: the Ayon tools window next to a PureRef board -->

### Workfile metadata

A `.pur` file has no place for AYON data. The addon stores it as JSON files in a `.pureref_metadata` folder in the work directory (`AYON_WORKDIR`).

| Data | Holds |
|---|---|
| `context` | The project, folder path and task of the session. |
| `create_context` | The creator context data, such as publish attribute states. |
| `instances` | The publish instances of the workfile. |
| `containers` | The items loaded into the workfile. |

The last three are kept in a subfolder named after the workfile, and are copied to the new name when the workfile is saved under a new name through AYON. When PureRef closes, the data of the `untitled` workfile is removed. The addon cannot detect unsaved changes in PureRef, so the workfile is always reported as having none.

### Products

| Creator | Product base type | What it publishes |
|---|---|---|
| Image | `image` | The board rendered to an image |
| Workfile | `workfile` | The `.pur` file itself, created automatically |

The Image creator has one attribute, **Review** (default on), which marks the published image as reviewable.

### Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); PureRef adds:

| Plugin | Applies to | What it does |
|---|---|---|
| Collect Current File | Context | Collects the path of the current workfile. Logs an error when the scene is not saved. |
| Collect Workfile | `workfile` | Adds the `.pur` file as the representation of the workfile instance. |
| Validate Workfile is saved | `workfile` | Checks that the current file is not `untitled.pur`, which is the unsaved board. |
| Extract Image | `image` | Loads the workfile in PureRef, exports the board with the `exportScene` command and adds a representation named after the extension. |
| Save current file | `workfile` | Saves the workfile as the next version while publishing. |

When **Review** is on, the image instance gets the `review` family and its representation the `review` tag, with the frame range 1001 to 1001 and the frame rate of the context.

Extract Image adds these options to the Publisher, with their defaults from the [Extract Image](settings.md#publish-extract-image) settings:

| Option | Description |
|---|---|
| Resolution width, Resolution height | Size of the exported image in pixels. |
| Canvas background | Canvas background option of the export. |
| Image borders | Image borders option of the export. |
| Include children | Include children option of the export. |

:::caution
In version 0.1.0 the values of **Canvas background**, **Image borders** and **Include children** do not reach the export command, which always runs with the three options off.
:::

### Loading

| Loader | Loads | Formats |
|---|---|---|
| Load Image | `render2d`, `source`, `plate`, `render`, `prerender`, `review`, `image` | The image extensions known to AYON core |
| Load Workfile | `workfile` | `.pur` |

Load Image opens the image file in PureRef, so it is added to the current board, and records a container for it. Load Workfile opens the `.pur` file in PureRef as the current workfile. The loaders define no update or remove actions.

## Settings

<SettingLocation uri="ayon+settings://pureref" scope="studio project" />

The settings are studio settings with project overrides, and hold the defaults of the Extract Image publish plugin: the image format, the resolution and the export options. See the [settings page](settings.md).

## Related

- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
