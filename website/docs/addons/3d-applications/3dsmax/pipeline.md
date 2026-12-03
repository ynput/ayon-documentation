---
title: 3ds Max pipeline
sidebar_label: Pipeline
description: "How AYON works with 3ds Max: the AYON menu, the products 3ds Max creates, render targets and review, the extractors and validators, loading and version locks in the Scene Inventory, workfiles and context changes, templated workfile build, scene setup, color management and launch hooks."
addon: max
addon_repo: ayon-3dsmax
addon_version: 0.5.4
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-3dsmax/tree/0.5.4
---

# 3ds Max pipeline

<AddonInfo />

How AYON works in 3ds Max: the menu the [3ds Max addon](index.md) adds, how products are created, published and loaded, what happens to a scene when it is created, opened or saved, and how units and colors follow the project. The shared tools are described on their own pages; only the 3ds Max-specific behavior is here. The addon runs in 3ds Max through `pymxs`.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) sits in the 3ds Max menu bar, before the Help menu. Its first entry, disabled, shows the current context.

| Entry | What it does |
|---|---|
| **Version Up Workfile** | Saves the workfile as the next version. Shown only when the core [Version Up Workfile](../../essentials/core/settings.md#tools-version-up-workfile) setting is on. |
| **Work Files...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the [Publisher](../../../pipeline/publisher.md), where instances are created and published. |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Library...** | Opens the Loader for products of library projects. |
| **Set Resolution** | Sets the scene's render resolution from the current task. |
| **Set Frame Range** | Sets the timeline's frame range and frame rate from the current task. |
| **Set Colorspace** | Sets the OCIO configuration from the current task. |
| **Set Unit Scale** | Applies the unit scale of the [Set Unit Scale](settings.md#set-unit-scale) setting. |
| **Template Builder** | A submenu for the [templated workfile build](#templated-workfile-build): **Create First Workfile from Template**, **Build Workfile from Template**, **Update Workfile from Template**, **Open Template**, **Create Placeholders** and **Update Placeholders**. |

The menu has no **Create...** entry: instances are created on the create tab of the Publisher.

<!-- screenshot: the AYON menu in 3ds Max -->

## Products

Each creator makes one kind of publish instance from the selected nodes.

| Creator | Product base type | What it publishes |
|---|---|---|
| Camera | `camera` | A single camera, with or without animation |
| Material Library | `matlib` | A material library |
| Max Scene | `maxScene` | The selected objects as a native `.max` scene |
| Model | `model` | Geometry |
| Point Cache | `pointcache` | Animated geometry as an Alembic cache |
| Point Cloud | `pointcloud` | tyFlow particles as a PRT point cloud |
| Redshift Proxy | `redshiftproxy` | Objects converted to a Redshift proxy |
| Render | `maxrender` | A render of the scene, locally or on a farm |
| Render Preset | `renderpreset` | A render settings preset |
| Review | `review` | A preview animation of a camera |
| TyFlow | `tyflow` | A tyFlow cache (`.tyc`) and spline cache |
| Workfile | `workfile` | The workfile itself, created automatically |

A legacy convertor finds products created by earlier versions of the addon and converts them.

The **Render** creator has a **Render target** attribute, **Local machine rendering**, **Use existing frames (local)** or **Farm Rendering**, and a **Multiple Cameras Submission** option. Render instances publish the passes of V-Ray, Redshift and the 3ds Max standard renderers; with Arnold only the beauty pass is published, because of limits of the `pymxs` API.

The **Review** creator shows the width, height, percent of output, image format, visual style, viewport preset, anti-aliasing and texture options as instance attributes. Their defaults come from the [Create Review](settings.md#create-review) settings.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what 3ds Max adds. The settings of each plugin are in [Publish plugins](settings.md#publish-plugins).

### Extractors

| Product base type | Published as |
|---|---|
| `camera` | Alembic (`.abc`), FBX, raw `.max` scene |
| `maxScene` | Raw `.max` scene |
| `matlib` | `.mat` material library |
| `model` | Alembic, OBJ, FBX, USD, raw `.max` scene |
| `pointcache` | Alembic |
| `pointcloud` | PRT (`.prt`), through tyFlow operators |
| `redshiftproxy` | Redshift proxy (`.rs`) |
| `maxrender` | Rendered images, rendered locally during the publish, or submitted to a render farm by the Deadline addon |
| `renderpreset` | Render preset (`.rps`) |
| `review` | Preview animation, and image sequences when **Keep Image Sequences** is on, plus a thumbnail |
| `tyflow` | TyCache (`.tyc`) and spline cache |

The model and camera extractors are optional, so the artist can choose the formats in the Publisher.

### Validators

| Validator | Checks | Applies to |
|---|---|---|
| Instance in same Context | That the instance's folder and task match the current context | All instances |
| Container Contents | That the instance has members | Camera, model, Max scene, review, point cache, point cloud, Redshift proxy |
| Camera Contents | That the instance holds only cameras (and camera targets) | Camera, review |
| Model Contents | That the instance holds no cameras, lights or shapes | Model |
| Validate Mesh Has UVs | That meshes have texture vertices | Model |
| Validate Model Name | That the name matches a configurable regex | Model |
| Validate No Animation | That the model has no animation | Model |
| Validate Camera Attributes | That focal length, near and far range and near and far clip match the configured values. A configured value of 0 skips that check. | Camera |
| Validate Frame Range | That the instance's frame range matches the folder's | Camera, render, point cache, point cloud, review, Redshift proxy |
| Validate Frame Range (TyCache) | The same check for tyFlow caches | TyCache, TySpline |
| Validate Resolution Setting | That the render resolution matches the folder's | Render |
| Validate Review Resolution Setting | The same check for the review | Review |
| Renderable Camera | That a renderable camera exists | Render |
| No Render Active Viewport | That **Render active viewport** is on in the render settings. Not optional, with a repair action | Render |
| Validate Extended Viewport | That at least one viewport is a regular (not extended) viewport | Review |
| Validate Generic Render Setting | That the render output folder, image extension and render element file names match the project settings. Repairable | Render, render preset |
| Validate Arnold Render Setting, Validate Vray Render Setting | The same, for the Arnold and V-Ray renderers | Render, render preset |
| Validate Existing Frames | That all files of the representations exist on disk | Local render without rendering |
| Redshift Renderer | That Redshift is the current renderer | Redshift proxy |
| Validate Point Cloud | That tyFlow exports PRT, the partition values are default and the configured channel attributes exist | Point cloud |
| TyFlow Data, TyFlow Data (TyCache) | That the tyFlow operators are set up correctly | Point cloud, TyCache, TySpline |
| Material Library Is Saved | That the material library is saved | Material library |
| No Material Library | That no material library is present | Material library |
| Validate Workfile is saved | That the workfile has been saved | Workfile |
| Validate Loaded Plugins | That the 3ds Max plugins configured per product type are loaded | Configurable |
| Attributes | That properties of scene nodes match a configured dictionary | Context |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Other publish plugins

- **Increment Workfile Version** saves the workfile as the next version after a publish of a render or workfile.
- **Save current file** and **Save Scene files for cameras** save the scene before the render extraction.
- **Collectors** gather the current file, instance members, frame range, render layers, local render instances, review data, tyFlow channel attributes and the workfile. **Collect Render** can sync the render version with the workfile version. A custom frame range on a render instance that lists no frame, or a scene render range whose end is before its start, stops the publish with an error.

### Farm rendering

The farm path is described in [Farm](../../../pipeline/farm.md). Render instances with **Farm Rendering** are submitted by the [Deadline addon](../../farm-managers/deadline/index.md).

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Loads | Formats |
|---|---|---|
| Load Alembic | Camera, animation, point cache | `.abc` |
| Load Alembic with Ornatrix | Camera, animation, point cache | `.abc` |
| Load Camera (Fbx) | Camera | `.fbx` |
| Load Max Scene | Camera, Max scene, model | `.max` |
| Load Model with Alembic | Model | `.abc` |
| Load Model (Fbx) | Model | `.fbx` |
| Load Model (Obj) | Model | `.obj` |
| Load Model (USD) | Model | `.usd`, `.usda`, `.usdc` |
| Load Point Cloud | Any product | `.prt` |
| Load TyCache | TyCache | `.tyc` |
| Load TySpline Cache | TySpline | `.tyc` |
| Load Redshift Proxy | Redshift proxy | `.rs` |
| Load VDB | VDB cache | `.vdb` |
| Load Material Library | Material library | `.mat` |
| Load Render Preset | Render preset | `.rps` |
| Load Image | Render, image, plate, texture | Images, into the Slate Material Editor |

Loaded products are tracked in containers, so they can be updated or switched in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**). 3ds Max adds the actions **Lock versions** and **Unlock versions**: the lock is stored as a user property of the container node, and a locked container is skipped when versions are updated and by the outdated-content check.

## Workfiles

Scenes are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...**). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../../essentials/core/settings.md#workfiles-open-last-workfile-on-launch).

- **New scene**: the [templated workfile build](#templated-workfile-build) runs when its profile says so, then the task's resolution, frame range and colorspace are applied.
- **Opened scene**: the 3ds Max project folder is set to the work directory, then the unit scale is checked, see [Scene setup](#scene-setup).
- **Saved under a new name**: the render output paths are renamed to follow the new scene name.
- **Saved into another folder or task**: when the Workfiles tool saves the scene into another context, a dialog offers to reset the FPS, the frame range, the resolution and the colorspace, and to move the publish instances to the new folder and task with the task's frame range.

## Templated workfile build

The [templated workfile builder](../../../pipeline/template-builder.md) builds a scene from a template set in the [Templated Workfile Build](settings.md#templated-workfile-build) settings. Profiles select a template by task type, task name, folder type and folder path. The template can be applied when 3ds Max starts with no workfile yet, to every new empty scene, or from the **Template Builder** menu, and it can save the first workfile version. Placeholders can be kept after the build.

The placeholder types are **Max load**, **Run Python Script** and **Set Context Settings**. The script fields of the Run Python Script placeholder have Python syntax highlighting with core 1.10.8 or newer.

<!-- screenshot: the placeholder dialog of a Max load placeholder -->

## Scene setup

| Feature | Behavior |
|---|---|
| Unit scale | When the [Set Unit Scale](settings.md#set-unit-scale) setting is on, opening a workfile checks the scene's metric unit against the configured one and shows a **Fix** dialog when they differ. When it is off, the display unit is set to Generic. |
| Auto key | The default frame for auto keys comes from the [Auto Key Default Value](settings.md#auto-key-default-value) setting. |
| Workspace | When project creation is on in the [Max Workspace](settings.md#max-workspace) settings, a `workspace.mxp` with the configured content is created in the work directory at launch. |

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../../pipeline/color-management-on-launch.md). When the [Color Management (ImageIO)](settings.md#color-management-imageio) settings are on, 3ds Max uses the OCIO config of the core addon, and file rules map file patterns to colorspaces. **Set Colorspace** in the menu applies the configuration of the task.

## Launch hooks

The launch hooks run for the `adsk_3dsmax` application group.

| Hook | What it does |
|---|---|
| PreCopyMxp | Creates `workspace.mxp` in the work directory when the project creation setting is on. |
| SetPath | Starts 3ds Max with the work directory as its current directory. |

## Related

- [3ds Max addon](index.md)
- [3ds Max addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
