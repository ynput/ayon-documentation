---
title: 3DEqualizer pipeline
sidebar_label: Pipeline
description: "How AYON works with 3DEqualizer: the AYON menu, the match move and lens distortion products and their publish options, the validators and collectors, loading plates and models, where AYON stores its data in the 3DE project, workfiles and launch hooks."
addon: equalizer
addon_repo: ayon-equalizer
addon_version: 0.2.3
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-equalizer/tree/0.2.3
---

# 3DEqualizer pipeline

<AddonInfo />

How AYON works in 3DEqualizer (3DE): the menu the [3DEqualizer addon](index.md) adds, the products it creates, publishes and loads, and what happens when 3DE starts. The shared tools are described on their own pages; only the 3DE-specific behavior is here.

## AYON menu

The 3DEqualizer addon puts a script for each tool into the **AYON** menu of the 3DE main window. It registers them by adding its startup folder to the `PYTHON_CUSTOM_SCRIPTS_3DE4` environment variable, after the folders already set there, so a studio startup script that replaces that variable removes the menu.

| Entry | What it does |
|---|---|
| **Create ...** | Opens the [Publisher](../../../pipeline/publisher.md) on its create tab. |
| **Load ...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish ...** | Opens the Publisher on its publish tab. |
| **Manage ...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md). |
| **Work files ...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |

The AYON tools run in Qt inside 3DE, which hands control to them at the [Heartbeat Interval](settings.md#general).

<!-- screenshot: the AYON menu in the 3DE main window -->

## Products

| Creator | Product base type | What it publishes |
|---|---|---|
| **Match Move** | `matchmove` | Export scripts of the tracked cameras and models |
| **Lens Distortion** | `lensDistortion` | A lens distortion node for Nuke, for the current camera |

Each creator can make other product types on the same base type, set in its **Product type items** in the [Creator plugins](settings.md#creator-plugins) settings. See [Product types](../../../pipeline/product-types.md).

The Match Move creator has two instance options.

| Option | Values | Default |
|---|---|---|
| **Camera(s) to publish** | **All Cameras**, **Current Camera**, **Reference Cameras**, **Sequence Cameras**, or one enabled camera by name | **Current Camera** |
| **Model(s) to publish** | **No 3D Models At All**, **All 3D Models**, or one model by name | **No 3D Models At All** |

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what 3DE adds.

### Extractors

The extractors run the export scripts that ship with 3DE, so the output follows the installed 3DE version.

| Extractor | Product base type | Published as | Optional |
|---|---|---|---|
| Extract Maya Script | `matchmove` | A MEL script (`.mel`) with 3DE 7, a Python script (`.py`) with 3DE 8 | Yes |
| Extract Nuke Script | `matchmove` | A Nuke script (`.nk`) | Yes |
| Extract Lens Distortion Nuke node | `lensDistortion` | A Nuke script with the lens distortion node (`.nk`) | No |

The Maya script extractor has these options in the Publisher. They have no settings and start with the built-in defaults.

| Option | Default | Description |
|---|---|---|
| **Hide Reference Frame** | Off | Hides the reference frames in the export. |
| **Export UV Textures** | Off | Includes UV textures. |
| **Overscan Width %** | 100 | Overscan width in percent (1 to 1000). |
| **Overscan Height %** | 100 | Overscan height in percent (1 to 1000). |
| **Units** | `mm` | One of `mm`, `cm`, `m`, `in`, `ft`, `yd`. |
| **Export Point Sets** | On | Includes point sets. |
| **Export 2.5D Points** | On | Includes 2.5D points. |

The lens distortion extractor has the option **FOV Mode**: `legacy` (default) or `new (v8+)`.

The published `matchmove` scripts are run in Nuke by its **Run matchmove script** loader, see [Nuke pipeline](../../compositing-editorial-applications/nuke/pipeline.md#loading).

### Validators

| Validator | Checks | Applies to |
|---|---|---|
| Validate Camera Point Group | That the project has a point group of type camera | `matchmove` |
| Validate Instance has Camera data | That camera data was collected for the instance | `matchmove` |

### Collectors

The collectors gather the 3DE installation directory and version, the camera data of the selected cameras (name, enabled state, calculation range, playback range, FOV, FPS and path) and the current project file, which is published as the workfile.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load ...** in the AYON menu):

| Loader | Loads | Formats | What it does |
|---|---|---|---|
| Load sequence | `imagesequence`, `review`, `render`, `plate`, `image`, `online` | Image formats | Creates a new sequence camera, sets the sequence path, the frame range (including handles), the frame offset and the frame rate. |
| Load model | `model` | `.obj` | Imports the model into the selected point group. Exactly one point group has to be selected. |

Both loaders can update and switch versions in the [Scene Inventory](../../../pipeline/scene-inventory.md).

:::caution AYON data in the project notes
The 3DEqualizer addon stores the loaded containers and the publish instances in the project notes of the 3DE project, in a block delimited by `AYON_CONTEXT::` and `::AYON_CONTEXT_END`. Editing that block can break version management and the publish instances.
:::

## Workfiles

3DE projects (`.3de`) are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work files ...** in the AYON menu). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../../essentials/core/settings.md#workfiles-open-last-workfile-on-launch).

## Launch hooks

| Hook | What it does |
|---|---|
| Install Qt Binding | Checks for a Qt binding in 3DE's Python and installs one when it is missing: PySide2 for 3DE Python 3.10 and older, PySide6 for newer versions. |
| Add last workfile to launch arguments | Starts 3DE with the workfile to open (`-open <path>`): an explicit workfile path, or the last workfile when the launcher is set to start it. |

The Install Qt Binding hook finds 3DE through the `TDE4_ROOT` environment variable, or from the executable path in the applications settings. The installation fails when 3DE is in a protected location, such as a network drive or a folder without write access; the Qt binding then has to be installed into 3DE's Python by hand.

## Related

- [3DEqualizer addon](index.md)
- [3DEqualizer addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Nuke addon](../../compositing-editorial-applications/nuke/index.md)
