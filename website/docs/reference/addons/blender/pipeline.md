---
title: Blender pipeline
sidebar_label: Pipeline
description: "How AYON works with Blender: the AYON menu, the products Blender creates, the extractors and validators, loading, linking and version locks, workfiles and context changes, templated workfile build, scene and render setup, color management and troubleshooting."
addon: blender
addon_repo: ayon-blender
addon_version: 1.1.14
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-blender/tree/1.1.14
---

# Blender pipeline

<AddonInfo />

How AYON works in Blender: the menu the [Blender addon](index.md) adds, how products are created, published and loaded, what happens to a scene when it is created, opened or saved, and how renders and colors follow the project. The shared tools are described on their own pages; only the Blender-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in Blender's top bar has the context line, the AYON tools (with **Version Up Workfile** when its core setting is on), the workfile actions **Set Frame Range** and **Set Resolution**, and the **Templated Workfile** submenu, see [Templated workfile build](#templated-workfile-build). Blender adds:

- **Set Unit Scale**: applies the unit scale of the [Unit scale](settings.md#unit-scale) settings.
- **Create Render Setup**: builds the compositor setup for rendering from the project settings, see [Render setup](#render-setup).

The menu label can be changed with the `AYON_MENU_LABEL` environment variable.

The integration loads through a startup script that the launch adds to Blender. It needs a Qt binding in Blender's Python, which a launch hook installs when it is missing, see [Troubleshooting](#troubleshooting). On Windows, Blender starts in its own console window, so that its output is visible.

</Column>
<Column>

![The AYON menu in the Blender top bar: the context /blender/chars/vanguard, rigging, then Create..., Load..., Publish..., Manage..., Library..., Set Frame Range, Set Resolution and Work Files...](assets/ayon-menu.webp)

</Column>
</Columns>

:::caution Keep `--python-use-system-env`
A launch hook starts Blender with `--python-use-system-env`, so that it uses the `PYTHONPATH` of the launch. Without the flag, the AYON integration doesn't load and the menu is missing. Keep the hook on in the [Hooks](settings.md#hooks) settings.
:::

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `action` | **Action** | An action, the animation data-block of an object or armature. |
| `animation` | **Animation** | Animation of a character rig. |
| `blendScene` | **Blender Scene** | A general `.blend` export of the selected data, with its collections, for a prop, a set, a character rig or an environment. It supports linking. |
| `camera` | **Camera** | A single baked camera. |
| `layout` | **Layout** | A layout of loaded products, rigged characters with their animation included. An older product: **Blender Scene** covers the same and supports collections and linking. |
| `look` | **Look** | The look of a character. |
| `model` | **Model** | Static polygonal geometry. |
| `pointcache` | **Point Cache** | Geometry as a point cache. |
| `render` | **Render** | Renders, from the compositor **File Output** node. |
| `review` | **Review** | A viewport render for review. |
| `rig` | **Rig** | A rig with controls to drive motion. |
| `usd` | **USD** | A USD export. |
| `workfile` | Created automatically | The scene itself. |

A legacy convertor finds products created by earlier versions of the addon and converts them. The creators are set in the [Creator plugins](settings.md#creator-plugins) settings.

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). With **Use selection** on, the default, a creator takes the objects selected in the Outliner.

- **Where instances live**: each instance is an object or a collection inside the `AYON_INSTANCES` collection of the scene. It holds the instance data; don't remove it.
- **Model**, **Rig**, **Layout**: the selected objects are parented under a new empty that stands for the product. Select only the top-level parent of a hierarchy, so the existing parenting is kept.
- **Rig**: select the armature, not the geometry it deforms: geometry bound with an Armature modifier comes along. Objects attached to bones with simple parenting (`Ctrl+P`) aren't part of the rig; attach them with constraints and select them with the armature.
- **Action**: select a single object or armature with animation.
- **Blender Scene**: different variants give different flavors of the product, such as `blendSceneRig` or `blendSceneEnviro`.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Blender adds. The settings of each plugin are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the current file, the frame range, the review data, the render and its colorspace data, and the files a scene depends on.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: the scene is saved first, then each product is written. Most extractors are optional and can be turned on or off per studio and project:
  - `action`, `blendScene`, `look`: `.blend`.
  - `animation`: Alembic (`.abc`), `.blend` and FBX. `camera`: `.blend`, Alembic and FBX.
  - `layout`: `.blend` and JSON. `rig`: `.blend` and FBX.
  - `model`: Alembic, `.blend`, FBX and USD. `pointcache`: Alembic. `usd`: USD.
  - `render`: the rendered images, rendered locally during the publish, or on the farm, see [Farm rendering](#farm-rendering).
  - `review`: a viewport playblast and a thumbnail.

  The images used by materials are packed into the published `.blend`, when [Pack Textures](settings.md#extractors) is on (the default). Only the published file gets them; the open scene is left as it is. Blender can't pack image sequences and movies, so the published file refers to those on disk.
- **Integrate**: **Increment Workfile Version** saves the workfile as the next version after a publish, for the product base types and the farm renders it covers.

### Validators

Whether a validator runs, can be skipped or is selected by default is set in the [Publish plugins](settings.md#publish-plugins) settings.

- **Workfile and scene**: **Validate Absolute Data Block Paths** fails when external data uses an absolute file path. **Validate Scene Colorspace** fails when the display, view, exposure, gamma or working space of the scene differ from the [workfile color management](#color-management) settings; it does nothing while they are off, and its repair action applies them.
- **Every instance**: **Validate Instance is not Empty** fails when a model, point cache, rig, camera, layout or Blender scene instance has nothing to publish. **Validate Object Mode** fails when objects of a model, rig or layout aren't in object mode.
- **Frame range and resolution**: **Validate Frame Range** fails when the frame range of the scene differs from the AYON context, for animations, cameras, point caches, renders and reviews. **Validate Resolution** does the same for the resolution of renders and reviews.
- **Model**: **Mesh Has UVs** fails on geometry without a UV set, **Mesh UVs named map1** when the UV set isn't named `map1`, **Mesh No Negative Scale** on a negative scale, and **Transform Zero** on transforms that aren't zero. **No Colons in names** fails on `:` in names of models and rigs, and **No Animation** on animation data on meshes of Blender scenes, models and rigs.
- **Camera**: **Zero Keyframe** fails when a camera has no keyframe at frame 0.
- **Action**: **No Action** fails when the objects have no action with animation data.
- **Look**: **No Material** fails when the objects have no material, and **Validate No Linked Object** when an object is linked from another file.
- **USD**: **USD No Packed Images** fails when a material uses a packed image, because the published USD would point to a texture file that doesn't exist. Its repair action unpacks the images to a `textures` folder next to the workfile, which has to be saved first.
- **Render**: **Validate Render Camera Is Set** fails without a renderable camera. **Validate Render Inputs** fails when an image slot of the compositor **File Output** node isn't connected, **Validate Scene Output** when the render output path of the scene is empty, and **Validate Output Paths** when the output paths of the File Output node aren't valid. **Validate Render No Compositing** fails when **Post Processing > Compositing** is off, because the render workflow relies on the compositor nodes. **Validate Renderlayer Active** fails when the view layers aren't in the state the render instances expect. **Validate Existing Frames** fails when files are missing for a local render that uses existing frames.

### Farm rendering

The farm path is described in [Farm](../../pipeline/farm.md). Render instances set to render on the farm are submitted by the [Deadline addon](../deadline/index.md) as two jobs: the render, and the publish job that integrates the frames and makes the review media.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu). The loader options are in the [Loader plugins](settings.md#loader-plugins) settings.

| Loader | Products | Formats |
|---|---|---|
| **Append Blend** | Camera, model, animation, layout, rig | `.blend` |
| **Link Blend Hierarchy** | The same products and workfiles, linked | `.blend` |
| **Append Blend (Blender scene)**, **Link Blend (Flat)** | `blendScene`, appended, or linked as flat objects | `.blend` |
| **Append Workfile** | Workfile, not tracked in the Scene Inventory | `.blend` |
| **Link Action** | Action; its **Use Fake User** option, on by default, keeps Blender from deleting an action that nothing uses when the scene is saved | `.blend` |
| **Load Look** | Look, as a material data-block | `.blend` |
| **Load Cache** | Any product | `.abc`, `.usd`, `.usda`, `.usdc`, `.usdz`, `.obj` |
| **Load FBX** | Any product | `.fbx` |
| **Load Camera (ABC)**, **Load Camera (FBX)** | Camera | `.abc`, `.fbx` |
| **Load Layout** | Layout, for example published from Unreal | `.json` |
| **Load Audio** | Audio | `.wav` |
| **Load in Compositor** | Render, image, plate | Images |
| **Load to Shader Editor** | Render, texture, image, plate; several images loaded at once with **New Material** go into one new material | Images |

### Scene Inventory and version locks

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded containers, to update or switch them, also when they were appended rather than linked. Removing a loaded rig there also removes the animation instances made from it. Blender adds:

- **Lock versions** and **Unlock versions**: the lock is stored in the AYON data of the container, and a locked container is skipped when versions are updated and by the outdated-content check.

## Workfiles

Scenes are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...**). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch).

### New and opened scenes

- **New scene**: the resolution and frame range are set from the task when the [Startup](settings.md#startup) settings say so, the unit scale and the [workfile color management](#color-management) are applied, then the [templated workfile build](#templated-workfile-build) runs when its profile says so.
- **Opened scene**: the resolution and frame range are set the same way; the unit scale and the workfile color management only when their **Apply on Opening Existing Files** setting is on.
- **Saved into another folder or task**: when the Workfiles tool saves the scene into another context, a dialog offers to reset the frame range and FPS, the resolution, the colorspace (when the workfile color management is on), and to move the publish instances to the new folder and task.

### Templated workfile build

The [templated workfile builder](../../pipeline/template-builder.md) builds a scene from a template set in the [Templated workfile build](settings.md#templated-workfile-build) settings. Profiles select the template by task, folder and other filters. A template can be applied when Blender is launched without an existing workfile, to every new empty scene, or from the **Templated Workfile** menu, and it can save the first workfile version. Placeholders can be created, updated, or kept after the build.

The **Templated Workfile** submenu has **Create First Workfile from Template**, **Build Workfile from Template**, **Open Template**, **Create Placeholder** and **Update Placeholder**. The placeholder types are **Run Python Script** and **Set Context Settings**; Blender has none to load or create products. The script fields of the Run Python Script placeholder have Python syntax highlighting with core 1.10.8 or newer.

<!-- screenshot: the placeholder dialog of a Blender Run Python Script placeholder -->

## Scene setup

- **Values of the task**: the resolution, the frame range and frame rate, and the unit scale, applied when a scene is created or opened, see [New and opened scenes](#new-and-opened-scenes), or with the workfile actions of the AYON menu.
- **Handles**: included in or left out of the default playback and render range, per task type or task name, in the [Handles](settings.md#handles) settings.

## Render setup

**Create Render Setup** builds the compositor setup for rendering from the [Render settings](settings.md#render-settings) of the project: the default render folder, the AOV separator, the image format, multilayer EXR, the renderer, the AOVs to create and custom passes. Only the view layers selected when creating the instance are used, and the active state of a File Output node is carried over to its view layer nodes. The Composite output exists only up to Blender 4.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md). When the [Color management (ImageIO)](settings.md#color-management-imageio) settings are on, Blender uses the OCIO config of the core addon, and file rules map file patterns to colorspaces. Published renders carry their colorspace data.

The **Workfile** group of the same settings sets the scene color management: the display, view, look, exposure and gamma, the working space of the blend file (Blender 5.0 and newer) and the colorspace of the Video Sequencer. When it is on, the values are applied to new scenes, optionally to opened ones, and checked by **Validate Scene Colorspace**. Empty text values leave the scene's value as it is.

## Troubleshooting

- **The AYON menu is missing**: Blender didn't start with `--python-use-system-env`, see [AYON menu](#ayon-menu), or the Qt binding is missing, see below.
- **The Qt binding isn't installed**: the launch hook looks for Blender's install folder, a version folder such as `4.5` with a `python` folder, next to the executable, below it or in its parent folders, so the executable in the Applications settings can be a wrapper script inside the installation. When no install folder is found, the log explains how to fix the executable path. When the installation fails, for example without write access to the Blender folder, install the binding by hand, see [Install PySide in Blender by hand](../../../guides/admin/applications/blender.md#install-pyside-in-blender-by-hand).

## Related

- [Blender addon](index.md)
- [Blender addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Templated workfile builder](../../pipeline/template-builder.md)
