---
title: Unreal pipeline
sidebar_label: Pipeline
description: "How AYON works with Unreal Engine: project preparation at launch, the AYON tools window, publish instances, the products Unreal creates and publishes, validators, loaders and Scene Inventory actions, local and farm rendering with Movie Render Queue and Movie Render Graph, Perforce and color management."
addon: unreal
addon_repo: ayon-unreal
addon_version: 0.4.1
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-unreal/tree/0.4.1
---

# Unreal pipeline

<AddonInfo />

How AYON works in Unreal Engine: how the [Unreal addon](index.md) prepares the project of a task, the AYON tools window, how products are created, published and loaded, and how level sequences are rendered. The shared tools are described on their own pages; only the Unreal behavior is here.

## Launch and project preparation

Launching Unreal through AYON runs these steps:

| Step | What happens |
|---|---|
| **Plugin** | When the environment variable `AYON_BUILT_UNREAL_PLUGIN` points to a compiled AYON plugin, it is copied into the engine. Otherwise `AYON_UNREAL_PLUGIN` points to the plugin source, by default the `integration/UE_<major>.<minor>` folder of the addon, or the closest compatible one. When the engine has no AYON plugin yet, the addon builds it, with a progress splash screen. |
| **Project** | The Unreal project is the workfile, a `.uproject` file in the work folder of the task. When it does not exist and **Allow project creation** is on, the addon copies the project of **Use Existing UProject for Project Creation** when that folder holds a `.uproject`, sets its engine version and renames it, or generates a new project. |
| **Missing project** | When project creation is off and **Force existing project** is on, the launch stops with an error. When both are off, Unreal starts without a project. |
| **Project name** | A name longer than 20 characters stops the launch. A name that does not start with a letter gets a `P` prefix. |
| **Qt binding** | A launch hook installs PySide into Unreal's Python when none is available, see the [Prelaunch settings](settings.md#prelaunch-settings). |

These options are in the [Project setup](settings.md#project-setup) settings. The addon sets the environment variables `AYON_UNREAL_PLUGIN`, `AYON_UNREAL_VERSION`, `AYON_LOG_NO_COLORS` and `UE_PYTHONPATH` when they are not set already; `AYON_UNREAL_VERSION` is set for farm launches too.

## AYON tools

The AYON Unreal plugin opens an AYON tools window in the editor, listed as a tools window in the [AYON menu](../../../pipeline/ayon-menu.md) matrix:

| Entry | What it does |
|---|---|
| Context button | Shows the current folder and task, and opens the context dialog to change them. |
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the [Publisher](../../../pipeline/publisher.md), which also holds the creators. |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md). |
| **Render...** | Renders the selected render instances locally, see [Rendering](#rendering). |
| **Build sequence hierarchy...** | Builds maps and level sequences from the folder hierarchy of the AYON project. |
| **Console...** | Opens a Python script editor for Unreal. |
| **Experimental tools...** | Opens the [Experimental tools](../../../pipeline/experimental-tools.md). |

<!-- screenshot: the AYON tools window in the Unreal editor -->

The publish context of the project is stored in a file in the project's content folder. With the [Perforce addon](../../pipeline-features/perforce/index.md) enabled, that file is opened for edit and submitted when AYON writes it, so it does not show up as an uncommitted change.

## Products

Each creator makes a publish instance, stored as an `AyonPublishInstance` asset in the project and named after the folder and the product, for example `sh010_renderMain`. The creators make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `camera` | **Camera** | A level sequence with a camera cut track, as FBX. |
| `layout` | **Layout** | The selected actors of a level, as a layout of loaded assets. |
| `render` | **Render** | A level sequence rendered locally or on the farm. |
| `staticMesh` | **Static Mesh (FBX)** | Static meshes, as FBX. |
| `uasset` | **UAsset** | A single `.uasset` file. |
| `uasset` | **Level** | A single `.umap` file. |

The variants and **Product Type Items** of each creator are in the [Creators](settings.md#creators) settings, see [Product types](../../../pipeline/product-types.md).

- **Layout**: the pre-create option **Export to Blender** makes the layout reference the `.blend` representation of its assets.
- **Render**: the creator renders a selected level sequence, with **Use Hierarchy** for its subsequences, or creates a new level sequence from a start and end frame with **Create a new Level Sequence**, which saves the current level and creates a new master level. Its instance attributes are **Render target** (**Local machine rendering** or **Farm rendering**), **Render Preset** and **Generate review**. The creator stops with an error when the project has no render preset.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Unreal adds.

### Extractors

| Extractor | Product base type | Published as |
|---|---|---|
| **Extract Camera** (optional) | `camera` | FBX, exported from the level sequence. |
| **Extract Fbx (Static Mesh)** | `staticMesh` | FBX. |
| **Extract Layout** (optional) | `layout` | JSON with the transform and the source representation of each actor. |
| **Extract UAsset** (optional) | `uasset`, `umap` | The `.uasset` or `.umap` file, copied from disk. Only one asset per instance. |
| **Extract Media Render Queue as Manifest** | Farm renders | The render queue of the instance, saved as a manifest file in the work folder for the farm job. |

A local `render` instance has no extractor: the publish collects the frames that **Render...** wrote, see [Rendering](#rendering).

### Validators

| Validator | Checks | Applies to |
|---|---|---|
| **Layout Actors Existing in Scene** | That the actors of the instance exist in the level. The repair action sets the selected actors as members. | Layout |
| **Validate Camera Tracks** | That the members are level sequences with a camera cut track. The repair action adds the track. | Camera |
| **Validate Frame Range** | That the clip in and out of the instance match the frame range of the folder, including handles. The repair action sets the camera cut section range. | Camera |
| **Validate Model Content** | That all members are static meshes. | Static mesh |
| **Check no dependencies** (optional) | That the asset has no hard references to other assets under `/Game/`. | UAsset |
| **Validate Sequence Frames** (optional) | That the rendered files form one complete sequence matching the frame range of the folder. | Local render |
| **Validate Media Render Queue** | That no map or content package has unsaved changes, and that the maps of the jobs can be loaded by an external process. It only reports: save and check in the work before publishing. | Farm render |
| **Validate Movie Render Graph Output** | For a Movie Render Graph preset: that the graph exposes the `OutputDirectory` and `FileNameFormat` variables, and that one image sequence output node saves the **Render format** of the settings. The **Show Render Graph** action selects the graph in the Content Browser. | Farm render |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Other publish plugins

- **Collectors** gather the current project file, the frame range of camera instances, the members of camera, static mesh and UAsset instances, and the rendered files of local renders.
- **Switch Render Targets** marks a render instance as local or farm from its **Render target** attribute.
- **Create Farm Render Instances** and **Collect Remote Render Files** prepare the farm jobs and their expected files.
- **Remove Marked Instances** drops the instances that the collectors flagged for removal.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...**):

| Loader | Products | Format |
|---|---|---|
| **Import Alembic Static Mesh** | `model`, `staticMesh` | `.abc` |
| **Import FBX Static Mesh** | `model`, `staticMesh` | `.fbx` |
| **Import Alembic Skeletal Mesh** | `pointcache`, `skeletalMesh` | `.abc` |
| **Import FBX Skeletal Mesh** | `rig`, `skeletalMesh` | `.fbx` |
| **Import Alembic Point Cache** | `model`, `pointcache` | `.abc` |
| **Import Alembic Animation** | `animation` | `.abc` |
| **Import FBX Animation** | `animation` | `.fbx` |
| **Load Camera** | `camera` | `.fbx` |
| **Load Layout** | `layout` | `.json` |
| **Load Layout on Existing Scene** | `layout`, matched to assets already in the project | `.json` |
| **Import image texture 2d** | `image`, `texture`, `render` | `.png`, `.jpg`, `.tiff`, `.exr` |
| **Load UAsset** | `uasset` | `.uasset` |
| **Load Level** | `uasset` | `.umap` |
| **Import Yeti** | `yeticacheUE` | `.abc` |

Every loaded product gets an `AyonAssetContainer` asset in its folder, which holds the data the Scene Inventory uses. The Alembic loaders offer a conversion preset for UV and transform. **Load Layout** creates level sequences for the layout when **Generate level sequences when loading layouts** is on. The [Import settings](settings.md#import-settings) set the target folders, names and these options.

### Scene Inventory actions

The [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**) has these Unreal actions:

| Action | What it does |
|---|---|
| **Connect Fbx Animation to Level Sequence** | Adds a loaded animation to the level sequence of a layout. |
| **Connect Alembic Animation to Level Sequence** | The same, for an Alembic animation. |
| **Replace all Actors in level to this version** | Updates all actors in the current level to the selected version. |
| **Replace selected Actors in level to this version** | Updates only the selected actors. |
| **Delete Unused Assets** | Deletes the loaded assets that no level uses. |
| **Update Container Path** | Updates the container path of assets that move to the content plugin. |

## Rendering

Rendering uses Unreal's Movie Render Pipeline. A render instance takes its **Render Preset** from the project: any Movie Render Queue configuration (`MoviePipelinePrimaryConfig`) or Movie Render Graph (`MovieGraphConfig`) asset, with graphs marked **(Movie Render Graph)** in the list. Without a preset on the instance, the **Render Config Path** of the [Render setup](settings.md#render-setup) settings is used.

Renders are written to the work folder of the task, the work directory template of the anatomy without its version parts, in a subfolder per sequence. Renders made with earlier versions in `{root[renders]}/<project>` are still collected.

### Local rendering

**Render...** in the AYON tools window renders the selected render instances, with the subsequences of their level sequence, in the editor with the play-in-editor executor. The **Pre-roll frames** of the settings delay the start of each render. A Movie Render Queue preset is copied into the job with the frame range of the instance, an output resolution of 1920 by 1080 and the **Render format** of the settings. A Movie Render Graph preset keeps its own resolution, frame range and format; only its output path is set. The publish then collects the frames.

### Farm rendering

With **Farm rendering**, the publish builds a render queue with one job for each render instance, saves it as a manifest file in the work folder, and the [Deadline addon](../../farm-managers/deadline/index.md) submits a job that renders the manifest on the farm and publishes the frames, see [Farm](../../../pipeline/farm.md). The render queue asset of the project and the render presets are not changed. The output of a Movie Render Queue preset is set on the job; a Movie Render Graph preset has to expose the output variables:

- `OutputDirectory`, connected to **Output Directory** of the Global Output Settings node in the Globals branch;
- `FileNameFormat`, connected to **File Name Format** of every image sequence output node.

Both properties need their override checkbox on, and one image sequence output node has to save the **Render format** of the settings, which the publish uses for the expected files. Only the nodes of the top-level graph are checked.

:::caution Save and check in before a farm publish
The farm opens the project from disk or source control. **Validate Media Render Queue** fails when maps or assets have unsaved changes, and does not save them for the artist.
:::

## Color management

When [color management](settings.md#color-management-imageio) is enabled, Unreal follows the global color management, with an optional OCIO config and file rules of its own, see [Color management on launch](../../../pipeline/color-management-on-launch.md).

## Related

- [Unreal addon](index.md)
- [Unreal addon settings](settings.md)
- [Farm](../../../pipeline/farm.md)
- [Publisher](../../../pipeline/publisher.md)
