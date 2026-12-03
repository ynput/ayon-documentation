---
title: Cinema4D pipeline
sidebar_label: Pipeline
description: "How AYON works with Cinema 4D: the AYON menu, the products Cinema 4D creates, render takes and the default render settings, the extractors and validators, loading, workfiles, color management and troubleshooting."
addon: cinema4d
addon_repo: ayon-cinema4d
addon_version: 0.2.2
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-cinema4d/tree/0.2.2
---

# Cinema4D pipeline

<AddonInfo />

How AYON works in Cinema 4D: the menu the [Cinema4D addon](index.md) adds, how products are created, published and loaded, how render takes are sent to the farm, and how colors follow the project. The shared tools are described on their own pages; only the Cinema 4D-specific behavior is here.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) sits in Cinema 4D's main menu bar. Its first entry is a label with the current folder path and task name.

| Entry | What it does |
|---|---|
| **Version Up Workfile** | Saves the workfile as the next version. Shown only when the core [Version Up Workfile](../../essentials/core/settings.md#tools-version-up-workfile) setting is on. |
| **Create...** | Opens the [Publisher](../../../pipeline/publisher.md) on its create tab. |
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the Publisher on its publish tab. |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Workfiles...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |
| **Reset Frame Range** | Sets the scene's frame range and frame rate from the current task. |
| **Reset Scene Resolution** | Sets the render resolution from the current task. |
| **Reset Colorspace** | Sets the document's color management, see [Color management](#color-management). |
| **Reset Render Settings** | Applies a default render setup, see [Render takes](#render-takes). |
| **Experimental Tools** | Opens the [experimental tools](../../../pipeline/experimental-tools.md) dialog. |

<!-- screenshot: the AYON menu in Cinema 4D -->

## Products

| Creator | Product base type | What it publishes |
|---|---|---|
| Camera | `camera` | A single baked camera. Has the option **Bake to World Space** (on by default); when off, the parent hierarchy is included in the baked result. |
| Pointcache | `pointcache` | Geometry as an Alembic point cache |
| Redshift Proxy | `redshiftproxy` | A Redshift proxy |
| Render | `render` | Renders, one instance for each take, see [Render takes](#render-takes) |
| Review | `review` | A viewport render for review |
| Workfile | `workfile` | The workfile itself, created automatically |

The creators are set in the [Create plugins](settings.md#create-plugins) settings.

## Render takes

The Render creator works on Cinema 4D takes. Creating a render instance adds a take named after the variant, or marks an existing take with that name. After the first render instance exists, every take in the scene is collected as a render instance. Each take can override render settings, so the frame range, renderer and output paths are read from the take's effective render data.

Render instances are farm instances, submitted by the [Deadline addon](../../farm-managers/deadline/index.md); see [Farm](../../../pipeline/farm.md). The collector computes the expected output files, supports the Redshift renderer, and records the scene's OCIO config, display, view and render colorspace for the published renders.

**Reset Render Settings** sets Redshift as the renderer, saves only the multi-pass image (the regular image is not saved), uses the output path `./renders/cinema4d/$prj/$take/$pass` with a pass-name suffix, turns on a multi-layer file and sets its format to EXR.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Cinema 4D adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### Extractors

| Product base type | Published as |
|---|---|
| `camera` | Alembic (`.abc`) |
| `pointcache` | Alembic (`.abc`) |
| `redshiftproxy` | Redshift proxy (`.rs`), with frame numbers added to the file names |
| `review` | `.mp4` viewport playblast over the frame range including handles |
| `render` | Rendered images, produced by the render farm |

### Validators

| Validator | Checks | Applies to | Optional |
|---|---|---|---|
| Validate Frame Range | That the instance's frame start, frame end and handles equal those of the task (or folder). The repair action resets the frame range. | Camera, pointcache, Redshift proxy, render, review | Yes |
| Validate Resolution | That the take's render width, height and pixel aspect equal the values of the AYON context. The repair action fixes it. | Render | Yes |
| Validate Render Relative Paths | That the regular image path and the multi-pass image path (when those outputs are saved) are absolute, because the scene renders from the published location and a relative path would send the output to the publish folder. | Render | No (not configurable in settings) |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Other publish plugins

- **Increment current file** saves the workfile as the next version after a publish. It is optional.
- **Save current file** saves the scene before extraction.
- **Collectors** gather the active document, the current file, the instances, the workfile data and the render data.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Loads | Formats |
|---|---|---|
| Load Alembic | Any product | `.abc` |
| Load Camera | `camera` | `.abc` |
| Load Redshift Proxy | Any product | `.rs` |
| Load VDB to Redshift | Any product | `.vdb`, as a Redshift volume |
| Load VDB to Volume Loader | Any product | `.vdb`, as a Cinema 4D volume loader |
| Load XRef | Any product | `.c4d`, `.fbx`, `.abc`, as an XRef object |
| Set frame range | Animation, camera, pointcache, vdbcache, usd, render, plate, mayaScene, review | Any; sets the frame range without handles |
| Set frame range (with handles) | The same products | Any; sets the frame range including handles |

Loaded products are tracked on a containers layer, so they can be updated or removed in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**). Each container stores the project it was loaded from.

## Workfiles

Cinema 4D scenes (`.c4d`) are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Workfiles...**). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../../essentials/core/settings.md#workfiles-open-last-workfile-on-launch). The scene's frame range, resolution and colorspace are not changed when a scene is opened; the **Reset** entries of the AYON menu apply them.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../../pipeline/color-management-on-launch.md). When the [Color management (ImageIO)](settings.md#color-management-imageio) settings are on, Cinema 4D follows the OCIO config of the core addon, and file rules map file patterns to colorspaces.

**Reset Colorspace** sets the document's color management to OCIO with the project's OCIO config and, when the workfile color management setting is on, applies its render space, display, view and thumbnail space to the document and to the Redshift render settings.

## Troubleshooting

- **The AYON tools do not open**: Cinema 4D's Python has no Qt binding. Install a `PySide6` or `PySide2` package that matches its Python version.
- **The Redshift render view is scaled wrongly on a high DPI monitor**: Qt scaling variables that AYON sets affect it. Set `QT_AUTO_SCREEN_SCALE_FACTOR` to `0` in the environment of the Cinema 4D application.
- **Validate Render Relative Paths fails**: the regular or multi-pass image path of the take is relative. Set absolute output paths, since the farm renders the scene from its published location.

## Related

- [Cinema4D addon](index.md)
- [Cinema4D addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Deadline addon](../../farm-managers/deadline/index.md)
