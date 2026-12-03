---
title: Blender pipeline
sidebar_label: Pipeline
description: "How AYON works with Blender: the AYON menu, the products Blender creates, the extractors and validators, loading, linking and version locks, workfiles and context changes, templated workfile build, scene and render setup, color management and launch hooks."
addon: blender
addon_repo: ayon-blender
addon_version: 1.1.13
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-blender/tree/1.1.13
---

# Blender pipeline

<AddonInfo />

How AYON works in Blender: the menu the [Blender addon](index.md) adds, how products are created, published and loaded, what happens to a scene when it is created, opened or saved, and how renders and colors follow the project. The shared tools are described on their own pages; only the Blender-specific behavior is here.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) sits in Blender's top bar. Its first entry, disabled, shows the current folder and task.

| Entry | What it does |
|---|---|
| **Version Up Workfile** | Saves the workfile as the next version. Shown only when the core [Version Up Workfile](../../essentials/core/settings.md#tools-version-up-workfile) setting is on. |
| **Work Files...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |
| **Create...** | Opens the [Publisher](../../../pipeline/publisher.md) on its create tab. |
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the Publisher on its publish tab. |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Set Frame Range** | Sets the scene's frame range and frame rate from the current task. |
| **Set Resolution** | Sets the scene's resolution from the current task. |
| **Set Unit Scale** | Applies the unit scale of the [Unit scale](settings.md#unit-scale) settings. |
| **Create Render Setup** | Builds the compositor setup for rendering from the project settings, see [Render setup](#render-setup). |
| **Templated Workfile** | A submenu for the [templated workfile build](#templated-workfile-build): **Create First Workfile from Template**, **Build Workfile from Template**, **Open Template**, **Create Placeholder** and **Update Placeholder**. |

<!-- screenshot: the AYON menu in Blender's top bar -->

## Products

Each creator makes one kind of publish instance in the scene.

| Creator | Product base type | What it publishes |
|---|---|---|
| Action | `action` | An action, for example of a character rig |
| Animation | `animation` | Animation of a character rig |
| Blender Scene | `blendScene` | A generic `.blend` export of selected data blocks |
| Camera | `camera` | A single baked camera |
| Layout | `layout` | A layout of character rigs |
| Look | `look` | The look of a character |
| Model | `model` | Static polygonal geometry |
| Point Cache | `pointcache` | Geometry as a point cache |
| Render | `render` | Renders, from the compositor **File Output** node |
| Review | `review` | A viewport render for review |
| Rig | `rig` | A rig with controls to drive motion |
| USD | `usd` | A USD export |
| Workfile | `workfile` | The workfile itself, created automatically |

A legacy convertor finds products created by earlier versions of the addon and converts them. The creators are set in the [Creator plugins](settings.md#creator-plugins) settings.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Blender adds. The settings of each plugin are in [Publish plugins](settings.md#publish-plugins).

### Extractors

The extractors decide which representations a product is published as. Most of them are optional and can be turned on or off per studio and project.

| Product base type | Published as |
|---|---|
| `action` | `.blend` |
| `animation` | Alembic (`.abc`), `.blend`, FBX |
| `blendScene` | `.blend` |
| `camera` | `.blend`, Alembic, FBX |
| `layout` | `.blend`, JSON |
| `look` | `.blend` |
| `model` | Alembic, `.blend`, FBX, USD |
| `pointcache` | Alembic |
| `render` | Rendered images, rendered locally during the publish, or on the render farm through the Deadline addon |
| `review` | Viewport playblast and thumbnail |
| `rig` | `.blend`, FBX |
| `usd` | USD |

### Validators

| Validator | Checks | Applies to |
|---|---|---|
| Validate Absolute Data Block Paths | That no external data uses an absolute file path | Workfile |
| Validate Instance is not Empty | That the instance contains something to publish | Model, point cache, rig, camera, layout, Blender scene |
| Validate Object Mode | That objects are in object mode | Model, rig, layout |
| Validate Frame Range | That the scene's frame range matches the AYON context | Animation, camera, point cache, render, review |
| Validate Resolution | That the scene's resolution matches the AYON context | Render, review |
| Validate Scene Colorspace | That the scene's display, view, exposure, gamma and working space match the [workfile color management](#color-management) settings. Does nothing while they are off; the repair action applies them | The whole publish |
| Mesh Has UVs | That geometry has a UV set | Model |
| Mesh UVs named map1 | That the UV set is named `map1` | Model |
| Mesh No Negative Scale | That no object has a negative scale | Model |
| Transform Zero | That transforms are zero | Model |
| No Colons in names | That names contain no `:` | Model, rig |
| No Animation | That meshes carry no animation data | Blender scene, model, rig |
| Zero Keyframe | That a camera has a keyframe at frame 0 | Camera |
| No Action | That the objects have an action with animation data | Action |
| No Material | That the objects have a material assigned | Look |
| Validate No Linked Object | That no object is linked from another file | Look |
| Validate Render Camera Is Set | That a renderable camera exists | Render |
| Validate Render Inputs | That every image slot of the compositor **File Output** node is connected | Render |
| Validate Scene Output | That the scene's render output file path is not empty | Render |
| Validate Output Paths | That the output paths of the File Output node are valid | Render |
| Validate Render No Compositing | That **Post Processing > Compositing** is on in the render settings, because the render workflow relies on the compositor nodes | Render |
| Validate Existing Frames | That all files of the representations exist on disk | Local render without rendering |
| Validate Renderlayer Active | That the view layers are in the state the render instances expect | Render |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Other publish plugins

- **Increment Workfile Version** saves the workfile as the next version after a publish, for the product base types and the farm renders it covers.
- **Save current file** saves the scene before extraction.
- **Collectors** gather the current file, the frame range, the review data, the render and its colorspace data, and the files a scene depends on.

### Farm rendering

The farm path is described in [Farm](../../../pipeline/farm.md). Render instances set to render on the farm are submitted by the [Deadline addon](../../farm-managers/deadline/index.md).

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu). The loader options are in the [Loader plugins](settings.md#loader-plugins) settings.

| Loader | Loads | Formats |
|---|---|---|
| Append Blend | Camera, model, animation, layout, rig | `.blend` |
| Link Blend Hierarchy | The same types and workfiles, linked | `.blend` |
| Append Blend (Blender scene) | `blendScene` | `.blend` |
| Link Blend (Flat) | `blendScene`, as flat objects | `.blend` |
| Append Workfile | Workfile, unmanaged | `.blend` |
| Link Action | Action | `.blend` |
| Load Look | Look, as a material data block | `.blend` |
| Load Cache | Any product | `.abc`, `.usd`, `.usda`, `.usdc`, `.usdz`, `.obj` |
| Load FBX | Any product | `.fbx` |
| Load Camera (ABC) | Camera | `.abc` |
| Load Camera (FBX) | Camera | `.fbx` |
| Load Layout | Layout, for example published from Unreal | `.json` |
| Load Audio | Audio | `.wav` |
| Load in Compositor | Render, image, plate | Images |
| Load to Shader Editor | Render, texture, image, plate | Images |

Loaded products are tracked, so they can be updated or switched in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**). Removing a loaded rig there also removes the animation instances made from it. Blender adds the actions **Lock versions** and **Unlock versions**: the lock is stored in the container's AYON data, and a locked container is skipped when versions are updated and by the outdated-content check.

## Workfiles

Scenes are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...**). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../../essentials/core/settings.md#workfiles-open-last-workfile-on-launch).

- **New scene**: the resolution and frame range are set from the task when the [Startup](settings.md#startup) settings say so, the unit scale and the [workfile color management](#color-management) are applied, then the [templated workfile build](#templated-workfile-build) runs when its profile says so.
- **Opened scene**: the resolution and frame range are set the same way; the unit scale and the workfile color management only when their **Apply on Opening Existing Files** setting is on.
- **Saved into another folder or task**: when the Workfiles tool saves the scene into another context, a dialog offers to reset the frame range and FPS, the resolution, the colorspace (when the workfile color management is on), and to move the publish instances to the new folder and task.

## Templated workfile build

The [templated workfile builder](../../../pipeline/template-builder.md) builds a scene from a template set in the [Templated workfile build](settings.md#templated-workfile-build) settings. Profiles select the template by task, folder and other filters. A template can be applied when Blender is launched without an existing workfile, to every new empty scene, or from the **Templated Workfile** menu, and it can save the first workfile version. Placeholders can be created, updated, or kept after the build. The script fields of the Run Python Script placeholder have Python syntax highlighting with core 1.10.8 or newer.

<!-- screenshot: the placeholder dialog of a Blender load placeholder -->

## Scene setup

The Blender addon can apply the project's values when a scene is created or opened: the resolution, the frame range and frame rate, and the unit scale, see [Workfiles](#workfiles). Handles can be included in or left out of the default playback and render range, per task type or task name, in the [Handles](settings.md#handles) settings.

## Render setup

**Create Render Setup** builds the compositor setup for rendering from the [Render settings](settings.md#render-settings) of the project: the default render folder, the AOV separator, the image format, multilayer EXR, the renderer, the AOVs to create and custom passes. Only the view layers selected when creating the instance are used, and the active state of a File Output node is carried over to its view layer nodes. The Composite output exists only up to Blender 4.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../../pipeline/color-management-on-launch.md). When the [Color management (ImageIO)](settings.md#color-management-imageio) settings are on, Blender uses the OCIO config of the core addon, and file rules map file patterns to colorspaces. Published renders carry their colorspace data.

The **Workfile** group of the same settings sets the scene color management: the display, view, look, exposure and gamma, the working space of the blend file (Blender 5.0 and newer) and the colorspace of the Video Sequencer. When it is on, the values are applied to new scenes, optionally to opened ones, and checked by **Validate Scene Colorspace**. Empty text values leave the scene's value as it is.

## Launch hooks

| Hook | What it does |
|---|---|
| Add Python script to launch arguments | Starts Blender with the AYON startup script. |
| Add `--python-use-system-env` | Starts Blender with `--python-use-system-env`, so that it uses the `PYTHONPATH` of the launch context. Without it the AYON integration does not load. Set in the [Hooks](settings.md#hooks) settings. |
| Install PySide | Installs a Qt binding into Blender's Python when none is available. Set in the [Hooks](settings.md#hooks) settings. |
| Blender console (Windows only) | Starts Blender in its own console window, so that its output is visible. |

The Install PySide hook finds Blender's install folder (a version folder such as `5.2` with a `python` folder) next to the executable, below it or in its parent folders, so the executable in the Applications settings can be a wrapper script inside the installation. When no install folder is found, the log explains how to fix the executable path, and the AYON menu does not load.

## Related

- [Blender addon](index.md)
- [Blender addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
