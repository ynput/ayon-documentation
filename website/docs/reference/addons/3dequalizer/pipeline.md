---
title: 3DEqualizer pipeline
sidebar_label: Pipeline
description: "How AYON works with 3DEqualizer: the AYON menu, the match move and lens distortion products and their publish options, the validators and collectors, loading plates and models, where AYON stores its data in the 3DE project, workfiles and launch hooks."
addon: equalizer
addon_repo: ayon-equalizer
addon_version: 0.2.3
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-equalizer/tree/0.2.3
---

# 3DEqualizer pipeline

<AddonInfo />

How AYON works in 3DEqualizer (3DE): the menu the [3DEqualizer addon](index.md) adds, the products it creates, publishes and loads, and its workfiles. The shared tools are described on their own pages; only the 3DE-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in the 3DE main window has only the AYON tools: no context line, workfile actions or workfile builder. The tools run in Qt inside 3DE, which hands control to them at the [Heartbeat Interval](settings.md#general). The Qt binding comes from a launch hook, which installs PySide2 into the Python of 3DE (PySide6 for Python newer than 3.10) when it is missing.

</Column>
<Column>

![The AYON menu in the 3DE main window, next to the Adjustment menu: Create ..., Load ..., Manage ..., Publish ... and Work files ...](assets/ayon-menu.webp)

</Column>
</Columns>

:::caution Keep `PYTHON_CUSTOM_SCRIPTS_3DE4`
The addon adds the menu through the `PYTHON_CUSTOM_SCRIPTS_3DE4` environment variable, after the folders already set there. A studio startup script that replaces the variable, instead of adding to it, removes the menu.
:::

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `matchmove` | **Match Move** | Export scripts of the tracked cameras and models, for Maya and Nuke. |
| `lensDistortion` | **Lens Distortion** | A lens distortion node for Nuke, for the current camera. |
| `workfile` | Created automatically | The 3DE project itself. |

Each creator can make other product types on the same base type, set in its **Product type items** in the [Creator plugins](settings.md#creator-plugins) settings. See [Product types](../../pipeline/product-types.md).

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create ...** in the AYON menu). The creators don't use a selection. What a `matchmove` product exports is set with its attributes in the Publisher:

- **Camera(s) to publish**: **All Cameras**, **Current Camera** (the default), **Reference Cameras**, **Sequence Cameras**, or one enabled camera by name.
- **Model(s) to publish**: **No 3D Models At All** (the default), **All 3D Models**, or one model by name.

A `lensDistortion` product is always made for the current camera.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what 3DE adds.

### What a publish does

- **Collect**: the 3DE installation directory and version, the camera data of the selected cameras (name, enabled state, calculation range, playback range, FOV, FPS and path), and the current project file, which is published as the workfile.
- **Validate**: a `matchmove` instance needs a point group of type camera in the project (**Validate Camera Point Group**) and collected camera data (**Validate Instance has Camera data**). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: the extractors run the export scripts that ship with 3DE, mostly with their default options, so the output follows the installed 3DE version:
  - **Extract Maya Script** (`matchmove`, optional): a MEL script (`.mel`) with 3DE 7, a Python script (`.py`) with 3DE 8.
  - **Extract Nuke Script** (`matchmove`, optional): a Nuke script (`.nk`).
  - **Extract Lens Distortion Nuke node** (`lensDistortion`): a Nuke script with the lens distortion node (`.nk`), made with 3DE's lens distortion plugin kit (LDPK).

Switching off one of the two `matchmove` extractors in the Publisher publishes the script for the other application only.

### Export options

The extractors add these options to the Publisher. They have no settings and start with the built-in defaults; which ones apply depends on the 3DE version and its export scripts.

- **Extract Maya Script**:
  - **Hide Reference Frame**: hides the reference frames in the export. Off by default.
  - **Export UV Textures**: includes UV textures. Off by default.
  - **Overscan Width %** and **Overscan Height %**: the overscan in percent, 1 to 1000. 100 by default.
  - **Units**: `mm` (the default), `cm`, `m`, `in`, `ft` or `yd`.
  - **Export Point Sets** and **Export 2.5D Points**: include point sets and 2.5D points. On by default.
- **Extract Lens Distortion Nuke node**: **FOV Mode**, `legacy` (the default) or `new (v8+)`, the FOV mode added in 3DE 8.

The Maya script is run in Maya by its **Run matchmove script** loader, see [Maya pipeline](../maya/pipeline.md#loading). In Nuke, the matchmove script is imported with **Import Nuke Nodes** and the lens distortion node loaded with **Load Gizmo**, see [Nuke pipeline](../nuke/pipeline.md#loading).

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load ...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load sequence** | `imagesequence`, `review`, `render`, `plate`, `image`, `online` image sequences | A new sequence camera with the sequence path, the frame range (including handles), the frame offset and the frame rate. |
| **Load model** | `model` in `.obj` | The model, in the selected point group. Exactly one point group has to be selected. |

### Scene Inventory and project notes

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage ...** in the AYON menu) lists the loaded containers; both loaders can update and switch their versions there.

AYON keeps track of the loaded containers and the publish instances in the **Project Notes** of the 3DE project, in a block between `AYON_CONTEXT::` and `::AYON_CONTEXT_END`. The rest of the notes can be used as before.

:::caution Don't edit the AYON block in the project notes
Changing the `AYON_CONTEXT::` block breaks the version management of the loaded sequences and models, and the publish instances.
:::

## Workfiles

3DE projects (`.3de`) are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work files ...** in the AYON menu). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch). A launch hook then starts 3DE with that project, or with the workfile given to the launch.

## Troubleshooting

- **The AYON menu is missing**: a startup script replaced `PYTHON_CUSTOM_SCRIPTS_3DE4`, see [AYON menu](#ayon-menu).
- **The AYON tools don't open**: the launch hook couldn't install the Qt binding, because 3DE is in a protected location, such as a network drive or a folder without write access. The hook finds 3DE through the `TDE4_ROOT` environment variable, or from the executable in the Applications settings. Install the binding by hand, see [Installing the Qt binding by hand](../../../guides/admin/applications/3dequalizer.md#install-pyside-in-3dequalizer-by-hand).

## Related

- [3DEqualizer addon](index.md)
- [3DEqualizer addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Nuke addon](../nuke/index.md)
