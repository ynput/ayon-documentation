---
title: Cinema4D pipeline
sidebar_label: Pipeline
description: "How AYON works with Cinema 4D: the AYON menu, the products Cinema 4D creates, creating products and render takes, what a publish does, loading, workfiles, color management and troubleshooting."
addon: cinema4d
addon_repo: ayon-cinema4d
addon_version: 0.2.2
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-cinema4d/tree/0.2.2
---

# Cinema4D pipeline

<AddonInfo />

How AYON works in Cinema 4D: the menu the [Cinema4D addon](index.md) adds, how products are created, published and loaded, how render takes are sent to the farm, and how colors follow the project. The shared tools are described on their own pages; only the Cinema 4D-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in Cinema 4D's main menu bar, after the Extensions menu, has the context line, the AYON tools (with **Version Up Workfile** when its core setting is on), the workfile actions **Reset Frame Range**, **Reset Scene Resolution** and **Reset Colorspace**, and **Experimental Tools**. Cinema 4D adds:

- **Reset Render Settings**: applies the default render setup, see [Render takes](#render-takes).

The integration loads through a startup plugin that the launch adds to the `g_additionalModulePath` environment variable, before the folders already set there. It needs a Qt binding in Cinema 4D's Python, which the addon doesn't install, see [Troubleshooting](#troubleshooting).

</Column>
<Column>

![The AYON menu in Cinema 4D, before the Window menu: the context /assets/props/antennaA, Modeling, then Create..., Load..., Publish..., Manage..., Library..., Workfiles..., Reset Frame Range, Reset Scene Resolution, Reset Colorspace and Experimental Tools](assets/ayon-menu.webp)

</Column>
</Columns>

:::caution Keep `g_additionalModulePath`
A studio setup that replaces `g_additionalModulePath` in the environment of the launch, instead of adding to it, removes the AYON menu.
:::

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `camera` | **Camera** | A single baked camera, as Alembic. |
| `pointcache` | **Pointcache** | Geometry as an Alembic point cache. |
| `redshiftproxy` | **Redshift Proxy** | Objects as a Redshift proxy. |
| `render` | **Render** | Renders, one instance for each take, see [Render takes](#render-takes). |
| `review` | **Review** | A viewport playblast for review. |
| `workfile` | Created automatically | The scene itself. |

The creators are set in the [Create plugins](settings.md#create-plugins) settings.

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). With **Use selection**, the instance holds the selected objects. Each instance is a selection object under a null named `AYON` in the Object Manager.

- **Camera**: **Bake to World Space**, on by default, bakes the camera in world space; when it is off, the parent hierarchy is included in the baked result.

### Render takes

The **Render** creator works on Cinema 4D takes. Creating a render instance adds a take named after the variant, or marks an existing take with that name. After the first render instance exists, every take in the scene is collected as a render instance. Each take can override render settings, so the frame range, renderer and output paths are read from the take's effective render data.

**Reset Render Settings** sets Redshift as the renderer, saves only the multi-pass image (the regular image is not saved), uses the output path `./renders/cinema4d/$prj/$take/$pass` with a pass-name suffix, turns on a multi-layer file and sets its format to EXR.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Cinema 4D adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the active document, the current file, the instances, the workfile and the render data. For renders, the expected output files are computed (with Redshift support), and the scene's OCIO config, display, view and render colorspace are recorded for the published renders.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: the scene is saved first, then each product is written:
  - `camera`, `pointcache`: Alembic (`.abc`).
  - `redshiftproxy`: a Redshift proxy (`.rs`), with frame numbers added to the file names.
  - `review`: an `.mp4` viewport playblast over the frame range including handles.
  - `render`: the rendered images, produced on the farm, see [Farm rendering](#farm-rendering).
- **Integrate**: after a publish, **Increment current file**, which is optional, saves the workfile as the next version.

### Validators

- **Validate Frame Range** (camera, point cache, Redshift proxy, render, review; optional) fails when the frame start, frame end or handles of the instance differ from those of the task (or folder). The repair action resets the frame range.
- **Validate Resolution** (render; optional) fails when the render width, height or pixel aspect of the take differ from the task's. The repair action fixes them.
- **Validate Render Relative Paths** (render) fails when the regular image path, or the multi-pass image path when that output is saved, is relative. The scene renders from its published location, so a relative path would send the output into the publish folder. The repair action makes the paths absolute, starting from the folder of the workfile.

### Farm rendering

The farm path is described in [Farm](../../pipeline/farm.md). Render instances are always farm instances, submitted by the [Deadline addon](../deadline/index.md).

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Formats |
|---|---|---|
| **Load Alembic** | Any product | `.abc` |
| **Load Camera** | Camera | `.abc` |
| **Load Redshift Proxy** | Any product | `.rs` |
| **Load VDB to Redshift** | Any product, as a Redshift volume | `.vdb` |
| **Load VDB to Volume Loader** | Any product, as a Cinema 4D volume loader | `.vdb` |
| **Load XRef** | Any product, as an XRef object | `.c4d`, `.fbx`, `.abc` |
| **Set frame range**, **Set frame range (with handles)** | Animation, camera, point cache, VDB cache, USD, render, plate, Maya scene, review; sets the scene's frame range from the version, without or with handles | Any |

A loaded Alembic can be made editable (Cinema 4D shortcut <kbd>C</kbd>) and its version can still be updated.

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded containers, to update, switch or remove them. The containers are kept on a hidden, locked layer named `AYON_CONTAINERS`, and each one stores the project it was loaded from.

## Workfiles

Cinema 4D scenes (`.c4d`) are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Workfiles...** in the AYON menu). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch). The scene's frame range, resolution and colorspace are not changed when a scene is opened; the **Reset** entries of the AYON menu apply them. When the task changes, the context line of the menu follows.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md). When the [Color management (ImageIO)](settings.md#color-management-imageio) settings are on, Cinema 4D follows the OCIO config of the core addon, and file rules map file patterns to colorspaces.

**Reset Colorspace** sets the document's color management to OCIO with the project's OCIO config and, when the workfile color management setting is on, applies its render space, display, view and thumbnail space to the document and to the Redshift render settings.

## Troubleshooting

- **The AYON menu is missing or the AYON tools don't open**: Cinema 4D's Python has no Qt binding, see [Installing the Qt binding by hand](../../../guides/admin/applications/cinema4d.md#install-pyside-in-cinema-4ds-python), or a studio setup replaced `g_additionalModulePath`, see [AYON menu](#ayon-menu).
- **The Redshift render view is scaled wrongly on a high DPI monitor**: Qt scaling variables that AYON sets affect it. Set `QT_AUTO_SCREEN_SCALE_FACTOR` to `0` in the environment of the Cinema 4D application in the Applications addon:

  ```json
  {
    "QT_AUTO_SCREEN_SCALE_FACTOR": "0"
  }
  ```

- **Validate Render Relative Paths fails**: the regular or multi-pass image path of the take is relative. Repair it, or set absolute output paths, since the farm renders the scene from its published location.

## Related

- [Cinema4D addon](index.md)
- [Cinema4D addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Deadline addon](../deadline/index.md)
