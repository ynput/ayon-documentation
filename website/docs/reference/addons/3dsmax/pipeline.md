---
title: 3ds Max pipeline
sidebar_label: Pipeline
description: "How AYON works with 3ds Max: the AYON menu, the products 3ds Max creates, render targets and review, the extractors and validators, loading and version locks in the Scene Inventory, workfiles and context changes, templated workfile build, scene setup, color management and launch hooks."
addon: max
addon_repo: ayon-3dsmax
addon_version: 0.5.6
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-3dsmax/tree/0.5.6
---

# 3ds Max pipeline

<AddonInfo />

How AYON works in 3ds Max: the menu the [3ds Max addon](index.md) adds, how products are created, published and loaded, what happens to a scene when it is created, opened or saved, and how units and colors follow the project. The shared tools are described on their own pages; only the 3ds Max-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md), in the 3ds Max menu bar before the Help menu, has the context line, the AYON tools (with **Version Up Workfile** when its core setting is on), the workfile actions **Set Resolution**, **Set Frame Range** and **Set Colorspace**, and the **Template Builder** submenu, see [Templated workfile build](#templated-workfile-build). It has no **Create...** entry: instances are created on the create tab of the Publisher. 3ds Max adds:

- **Set Unit Scale**: applies the unit scale of the [Set Unit Scale](settings.md#set-unit-scale) setting.

The menu label can be changed with the `AYON_MENU_LABEL` environment variable.

</Column>
<Column>

![The AYON menu in 3ds Max, before the Help menu: Load..., Publish..., Manage..., Library..., Work Files..., Set Resolution, Set Frame Range and Set Colorspace](assets/ayon-menu.webp)

</Column>
</Columns>

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `camera` | **Camera** | A single camera, with or without animation. |
| `matlib` | **Material Library** | A material library. |
| `maxScene` | **Max Scene** | The selected objects as a native `.max` scene. |
| `model` | **Model** | Geometry. |
| `pointcache` | **Point Cache** | Animated geometry as an Alembic cache. |
| `pointcloud` | **Point Cloud** | tyFlow particles as a PRT point cloud. |
| `redshiftproxy` | **Redshift Proxy** | Objects converted to a Redshift proxy. |
| `maxrender` | **Render** | A render of the scene, locally or on a farm. |
| `renderpreset` | **Render Preset** | A render settings preset. |
| `review` | **Review** | A preview animation of a camera. |
| `tycache`, `tyspline` | **TyFlow** | tyFlow caches (`.tyc`): one product per **Export Particles** operator, a `tycache` or a `tyspline` depending on the export mode of the operator. |
| `workfile` | Created automatically | The scene itself. |

A legacy convertor finds products created by earlier versions of the addon and converts them.

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Publish...** in the AYON menu). The creators publish the nodes selected when the instance is created:

- **Camera**, **Review**: the selected camera. The **Review** creator shows the width, height, percent of output, image format, visual style, viewport preset, anti-aliasing and texture options as instance attributes, with defaults from the [Create Review](settings.md#create-review) settings.
- **Render**: the selected camera, with the render settings of the scene. The **Render target** attribute is **Local machine rendering**, **Use existing frames (local)** or **Farm Rendering**, and **Multiple Cameras Submission** renders several cameras. Render instances publish the passes of V-Ray, Redshift and the 3ds Max standard renderers; with Arnold only the beauty pass is published, because of limits of the `pymxs` API. Creating the instance sets the render range of the scene to the frame range of the task with its handles, and the render output and passes to the project settings.
- **Redshift Proxy**: the selected objects; Redshift has to be installed and be the current renderer.
- **Point Cloud**, **TyFlow**: the selected tyFlow objects. For **TyFlow**, the tyFlow setup needs an **Export Particles (tyCache)** node with a name of its own: each such operator becomes a product named after the instance and the operator. The channels of a point cloud are set in the [Point Cloud](settings.md#point-cloud) settings.

:::info Switching renderers
A render instance keeps the settings of the renderer it was created with. After switching to another renderer, remove the render instance and create a new one.
:::

:::caution tyFlow needs a publish template and a license
Core's template name profiles send `tycache` products of 3ds Max to a publish template named `tycache`, which the project anatomy doesn't have by default. Add it to **Anatomy > Templates > Publish** of each project, with the file name template `{originalBasename}.{ext}`, so the tyFlow file names are kept. The **TyFlow** product needs a tyFlow PRO license; **Point Cloud** also works with the free edition.
:::

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what 3ds Max adds. The settings of each plugin are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the current file, the instance members, the frame range, the render layers, local render instances, review data, the tyFlow channel attributes and the workfile. **Collect Render** can sync the render version with the workfile version. A custom frame range on a render instance that lists no frame, or a scene render range whose end is before its start, stops the publish with an error.
  - **Collect Frames to Fix**, off by default, adds a **Frames to fix** field to render instances, such as `5,10-15`: only those frames are rendered, and the others are copied from the previous version. Frames that the previous version can't provide are rendered too. An optional **Rewrite latest version** toggle publishes into the latest version instead of a new one. It is turned on in the [Collectors](settings.md#collectors) settings.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: the scene is saved first, for renders once per camera, then each product is written:
  - `camera`: Alembic (`.abc`), FBX and a raw `.max` scene.
  - `model`: Alembic, OBJ, FBX, USD and a raw `.max` scene.
  - `maxScene`: a raw `.max` scene. `matlib`: a `.mat` material library. `renderpreset`: a render preset (`.rps`).
  - `pointcache`: Alembic. `pointcloud`: PRT (`.prt`), through tyFlow operators. `tycache`, `tyspline`: TyCache (`.tyc`), with the tyFlow mesh and material files.
  - `redshiftproxy`: a Redshift proxy (`.rs`).
  - `maxrender`: the rendered images, rendered locally during the publish, or on the farm, see [Farm rendering](#farm-rendering).
  - `review`: a preview animation through the camera of the instance, and image sequences when **Keep Image Sequences** is on, plus a thumbnail.

  The model and camera extractors are optional, so the artist chooses the formats in the Publisher.
- **Integrate**: after a publish of a render or the workfile, **Increment Workfile Version** saves the workfile as the next version.

:::caution Alembic from 3ds Max
The Alembic files that the 3ds Max extractor writes may load only in 3ds Max, not with the Alembic loaders of other applications such as Maya.
:::

### Validators

Whether a validator runs, can be skipped or is selected by default is set in the [Publish plugins](settings.md#publish-plugins) settings.

- **Every instance**: **Instance in same Context** fails when the folder and task of the instance aren't the current context. **Container Contents** fails when the instance has no members.
- **Camera and review**: **Camera Contents** fails when the instance holds anything but cameras and their targets. **Validate Camera Attributes** fails when the focal length, near and far range or near and far clip of a camera differ from the configured values (a value of 0 skips that check).
- **Model**: **Model Contents** fails on cameras, lights or shapes in the instance, **Validate Mesh Has UVs** on meshes without texture vertices, **Validate Model Name** on names that don't match the configured regex, and **Validate No Animation** on animation.
- **Frame range and resolution**: **Validate Frame Range** fails when the frame range of the instance differs from the folder's, for cameras, renders, point caches, point clouds, reviews and Redshift proxies; **Validate Frame Range (TyCache)** does the same for tyFlow caches. **Validate Resolution Setting** and **Validate Review Resolution Setting** fail when the render or review resolution differs from the folder's.
- **Render**: **Renderable Camera** fails when the instance has no camera, or a camera that isn't in the scene; its repair action sets the camera of the current viewport. **Validate Frame Range Frames to Fix** fails when the frames to fix are outside the frame range of the instance, or their pattern is invalid. **No Render Active Viewport** fails when **Render active viewport** is off in the render settings; it can't be skipped and has a repair action. **Validate Generic Render Setting**, and its Arnold and V-Ray versions, fail when the render output folder, image extension or render element file names don't match the project settings, for renders and render presets; they can be repaired. **Validate Existing Frames** fails when files are missing for **Use existing frames (local)**.
- **Review**: **Validate Extended Viewport** fails when no viewport is a regular one.
- **Redshift proxy**: **Redshift Renderer** fails when Redshift isn't the current renderer.
- **tyFlow**: **Validate Point Cloud** fails when tyFlow doesn't export PRT, the partition values aren't the defaults, or a configured channel attribute is missing. **TyFlow Data** and **TyFlow Data (TyCache)** fail when the tyFlow operators aren't set up correctly.
- **Material library**: **Material Library Is Saved** fails when the material library isn't saved. **No Material Library** fails when the material library file is missing or isn't open in 3ds Max; its repair action opens it, or removes the instance when the file is gone.
- **Workfile**: **Validate Workfile is saved** fails when the workfile isn't saved.
- **Configurable**: **Validate Loaded Plugins** fails when a 3ds Max plugin configured for the product type isn't loaded (its repair action loads it), and **Attributes** when properties of scene nodes differ from a configured dictionary.

### Farm rendering

The farm path is described in [Farm](../../pipeline/farm.md). Render instances with **Farm Rendering** are submitted by the [Deadline addon](../deadline/index.md).

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu). Each loader creates a container that holds the loaded objects:

| Loader | Products | Formats |
|---|---|---|
| **Load Alembic**, **Load Alembic with Ornatrix** | Camera, animation, point cache | `.abc` |
| **Load Camera (Fbx)** | Camera | `.fbx` |
| **Load Max Scene** | Camera, Max scene, model | `.max` |
| **Load Model with Alembic**, **Load Model (Fbx)**, **Load Model (Obj)**, **Load Model (USD)** | Model | `.abc`, `.fbx`, `.obj`, `.usd`, `.usda`, `.usdc` |
| **Load Point Cloud** | Any product | `.prt` |
| **Load TyCache**, **Load TySpline Cache** | TyCache, TySpline | `.tyc` |
| **Load Redshift Proxy** | Redshift proxy | `.rs` |
| **Load VDB** | VDB cache | `.vdb` |
| **Load Material Library** | Material library | `.mat` |
| **Load Render Preset** | Render preset | `.rps` |
| **Load Image** | Render, image, plate, texture | Images, into the Slate Material Editor |

The **Set frame range** submenu in the actions of the Loader, **Without handles** or **With handles**, sets the timeline and the render range of the scene from the selected versions, without loading anything. With several versions, the range goes from the lowest start frame to the highest end frame.

### Scene Inventory and version locks

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded containers, to update or switch them. 3ds Max adds:

- **Lock versions** and **Unlock versions**: the lock is stored as a user property of the container node, and a locked container is skipped when versions are updated and by the outdated-content check.

## Workfiles

Scenes are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...**). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch). 3ds Max starts with the work directory as its current directory.

### New and opened scenes

- **New scene**: the [templated workfile build](#templated-workfile-build) runs when its profile says so, then the task's resolution, frame range and colorspace are applied.
- **Opened scene**: the 3ds Max project folder is set to the work directory when project creation is on, then the unit scale is checked, see [Scene setup](#scene-setup).
- **Saved under a new name**: the render output paths are renamed to follow the new scene name.
- **Saved into another folder or task**: when the Workfiles tool saves the scene into another context, a dialog offers to reset the FPS, the frame range, the resolution and the colorspace, and to move the publish instances to the new folder and task with the task's frame range.

### Templated workfile build

The [templated workfile builder](../../pipeline/template-builder.md) builds a scene from a template set in the [Templated Workfile Build](settings.md#templated-workfile-build) settings. Profiles select a template by task type, task name, folder type and folder path. The template can be applied when 3ds Max starts with no workfile yet, to every new empty scene, or from the **Template Builder** menu, and it can save the first workfile version. Placeholders can be kept after the build.

The **Template Builder** submenu has **Create First Workfile from Template**, **Build Workfile from Template**, **Update Workfile from Template**, **Open Template**, **Create Placeholders** and **Update Placeholders**. The placeholder types are **Max load**, **Run Python Script** and **Set Context Settings**. The script fields of the Run Python Script placeholder have Python syntax highlighting with core 1.10.8 or newer.

<!-- screenshot: the placeholder dialog of a Max load placeholder -->

## Scene setup

- **Unit scale**: when the [Set Unit Scale](settings.md#set-unit-scale) setting is on, opening a workfile checks the scene's metric unit against the configured one and shows a **Fix** dialog when they differ. When it is off, the display unit is set to Generic.
- **Auto key**: the default frame for auto keys comes from the [Auto Key Default Value](settings.md#auto-key-default-value) setting.
- **Workspace**: when project creation is on in the [Max Workspace](settings.md#max-workspace) settings, a `workspace.mxp` with the configured content is created in the work directory at launch, if there is none yet. The work directory is then set as the 3ds Max project folder, at launch and whenever a workfile is opened.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md). When the [Color Management (ImageIO)](settings.md#color-management-imageio) settings are on, 3ds Max uses the OCIO config of the core addon, and file rules map file patterns to colorspaces. **Set Colorspace** in the menu applies the configuration of the task.

## Troubleshooting

- **Validate Frame Range fails**: the frame range of the instance differs from the folder's. Fix the range, or switch the validator off in the Publisher when it is optional in the [publish plugin](settings.md#publish-plugins) settings.
- **A render publishes only the beauty pass**: the scene renders with Arnold, whose passes the addon can't publish.
- **A tyFlow publish fails or renames its files**: the project anatomy has no `tycache` publish template, see [Creating products](#creating-products).

## Related

- [3ds Max addon](index.md)
- [3ds Max addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Templated workfile builder](../../pipeline/template-builder.md)
