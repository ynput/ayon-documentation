---
title: Unreal pipeline
sidebar_label: Pipeline
description: "How AYON works with Unreal Engine: project preparation at launch, the AYON tools window, the products Unreal creates, what a publish does, loading and the Scene Inventory, local and farm rendering with Movie Render Queue and Movie Render Graph, the project as workfile, Perforce, color management and troubleshooting."
addon: unreal
addon_repo: ayon-unreal
addon_version: 0.4.1
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-unreal/tree/0.4.1
---

# Unreal pipeline

<AddonInfo />

How AYON works in Unreal Engine: how the [Unreal addon](index.md) prepares the project of a task, the AYON tools window, how products are created, published and loaded, and how level sequences are rendered. The shared tools are described on their own pages; only the Unreal behavior is here.

## Launch and project preparation

Unreal is started from the AYON launcher, not from the Epic Games Launcher. The launch prepares the engine and the project:

- **Plugin**: the AYON plugin lives in the engine, in `Engine/Plugins/Marketplace/Ayon`, and is also available from Fab. When the environment variable `AYON_BUILT_UNREAL_PLUGIN` points to a compiled AYON plugin, it is copied into the engine, which suits a studio-wide setup. Otherwise `AYON_UNREAL_PLUGIN` points to the plugin source, by default the `integration/UE_<major>.<minor>` folder of the addon, or the closest compatible one. When the engine has no compiled AYON plugin yet, the addon builds it with the engine's `RunUAT BuildPlugin`, with a progress splash screen; this needs the C++ build tools of Unreal and write access to the engine folder.
- **Project**: the Unreal project is the workfile, a `.uproject` file in the work folder of the task, see [Workfiles](#workfiles). When it doesn't exist and **Allow project creation** is on, the addon copies the project of **Use Existing UProject for Project Creation** when that folder holds a `.uproject`, sets its engine version and renames it, or generates a new project.
- **Missing project**: when project creation is off and **Force existing project** is on, the launch stops with an error. When both are off, Unreal starts without a project.
- **Project name**: a name longer than 20 characters stops the launch. A name that doesn't start with a letter gets a `P` prefix.
- **Qt binding**: a launch hook installs PySide into Unreal's Python when none is available, see the [Prelaunch settings](settings.md#prelaunch-settings) and [Installing the Qt binding by hand](../../../guides/admin/applications/unreal.md#install-pyside-in-unreal-engine-by-hand).

These options are in the [Project setup](settings.md#project-setup) settings. The addon sets the environment variables `AYON_UNREAL_PLUGIN`, `AYON_UNREAL_VERSION`, `AYON_LOG_NO_COLORS` and `UE_PYTHONPATH` when they are not set already; `AYON_UNREAL_VERSION` is set for farm launches too.

## Menus

### AYON tools

<Columns widths="60 40">
<Column>

The AYON Unreal plugin opens an AYON tools window in the editor, listed as a tools window in the [AYON menu](../../pipeline/ayon-menu.md) matrix. It has a context button with the current folder and task, which opens the context dialog to change them, the AYON tools (the creators are in the Publisher, and there is no Workfiles entry) and **Experimental tools...**. Unreal adds:

- **Render...**: renders the selected render instances locally, see [Local rendering](#local-rendering).
- **Build sequence hierarchy...**: asks for folders of the AYON project and builds a map and a level sequence for each, plus level sequences in their parent folders that hold the level visibility of the maps and the subsequences.
- **Console...**: opens a Python script editor for Unreal.

</Column>
<Column>

![The AYON tools window in the Unreal editor: Load..., Publisher..., Manage..., Render..., Build sequence hierarchy... and Experimental tools...](assets/ayon-tools.webp)

</Column>
</Columns>

### AYON content folder

AYON keeps its data in the `/Game/Ayon` folder of the Content Browser (`/Content/Ayon` on disk), created the first time an instance is created or a product is loaded. Its subfolders follow the AYON project hierarchy, and loaded assets go to `/Game/Ayon/Assets` by default, see the [Import settings](settings.md#import-settings). AYON adds two asset types that hold only its metadata and aren't used in the levels:

- `AyonPublishInstance`, with the `_INS` suffix, in `/Game/Ayon/AyonPublishInstances`: a publish instance.
- `AyonAssetContainer`, with the `_CON` suffix: the container of a loaded product.

The publish context of the project is stored in `Ayon/context.json` in the project's content folder. With the [Perforce addon](../perforce/index.md) enabled, that file is opened for edit and submitted when AYON writes it, so it doesn't show up as an uncommitted change.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `camera` | **Camera** | A level sequence with a camera cut track, as FBX. |
| `layout` | **Layout** | The selected actors of a level, as a layout of loaded assets. |
| `render` | **Render** | A level sequence rendered locally or on the farm. |
| `staticMesh` | **Static Mesh (FBX)** | One static mesh, as FBX. With several meshes in the instance, only one ends up in the file. |
| `uasset` | **UAsset** | A single `.uasset` file, without dependencies. |
| `uasset` | **Level** | A single `.umap` file. |

The variants and **Product Type Items** of each creator are in the [Creators](settings.md#creators) settings, see [Product types](../../pipeline/product-types.md).

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Publish...** in the AYON tools window). With **Use selection**, the instance holds the assets selected in the Content Browser. Each instance is an `AyonPublishInstance` asset named after the folder and the product, for example `sh010_renderMain`.

- **Layout**: the pre-create option **Export to Blender** makes the layout reference the `.blend` representation of its assets.
- **Render**: renders a selected level sequence, with **Use Hierarchy** for its subsequences, or creates a new level sequence from a start and end frame with **Create a new Level Sequence**, which saves the current level and creates a new master level. Its instance attributes are **Render target** (**Local machine rendering** or **Farm rendering**), **Render Preset** and **Generate review**. The creator stops with an error when the project has no render preset.

Since one Unreal project serves many shots and assets, the folder path and task of an instance can be changed on the publish tab, to publish a render or a layout to another folder of the project.

UAsset and level products are published with the `unrealuasset` publish template, chosen by the core template name profiles. The default anatomy has it; a project with an anatomy of its own needs it too.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Unreal adds.

### What a publish does

- **Collect**: the current project file, the frame range of camera instances, the members of camera, static mesh and UAsset instances, and the rendered files of local renders. **Switch Render Targets** marks a render instance as local or farm from its **Render target** attribute; **Create Farm Render Instances** and **Collect Remote Render Files** prepare the farm jobs and their expected files. **Remove Marked Instances** drops the instances that the collectors flagged for removal.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**:
  - `camera`: **Extract Camera** (optional), FBX exported from the level sequence. The level the instance was created in has to be open.
  - `staticMesh`: **Extract Fbx (Static Mesh)**, FBX.
  - `layout`: **Extract Layout** (optional), JSON with the transform and the source representation of each actor.
  - `uasset`, `umap`: **Extract UAsset** (optional), the `.uasset` or `.umap` file copied from disk. Only one asset per instance.
  - Farm renders: **Extract Media Render Queue as Manifest** saves the render queue of the instance as a manifest file in the work folder for the farm job.

  A local `render` instance has no extractor: the publish collects the frames that **Render...** wrote, see [Rendering](#rendering).

### Validators

- **Camera**:
  - **Validate Camera Tracks** fails when a member isn't a level sequence with a camera cut track. The repair action adds the track.
  - **Validate Frame Range** fails when the clip in and out of the instance differ from the frame range of the folder, including handles. The repair action sets the camera cut section range.
- **Layout**: **Layout Actors Existing in Scene** fails when none of the actors of the instance is in the level. The repair action sets the selected actors as members.
- **Static mesh**: **Validate Model Content** fails when a member isn't a static mesh.
- **UAsset**: **Check no dependencies** (optional) fails when the asset has hard references to other assets under `/Game/`.

  :::warning
  **Check no dependencies** doesn't run in this version: its plugin has the same internal name as **Validate Model Content**, and only the first of the two is loaded. Check the references of the asset with the **Reference Viewer** of Unreal before publishing.
  :::

- **Local render**: **Validate Sequence Frames** (optional) is meant to fail when the rendered files aren't one complete sequence matching the clip in and out of the folder.

  :::warning
  **Validate Sequence Frames** doesn't check anything in this version: the instances that hold the rendered files aren't the ones it runs on. Check the frames of a local render before publishing.
  :::
- **Farm render**:
  - **Validate Media Render Queue** fails when a map or content package has unsaved changes, or the maps of the jobs can't be loaded by an external process. It only reports: save and check in the work before publishing.
  - **Validate Movie Render Graph Output** fails, for a Movie Render Graph preset, when the graph doesn't expose the `OutputDirectory` and `FileNameFormat` variables, or no image sequence output node saves the **Render format** of the settings. The **Show Render Graph** action selects the graph in the Content Browser.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON tools window):

| Loader | Products | Formats |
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
| **Load Layout on Existing Scene** | `layout`, matched to assets already in the project, also ones imported by hand | `.json` |
| **Import image texture 2d** | `image`, `texture`, `render` | `.png`, `.jpg`, `.tiff`, `.exr` |
| **Load UAsset** | `uasset` | `.uasset` |
| **Load Level** | `uasset` | `.umap` |
| **Import Yeti** | `yeticacheUE` | `.abc` |

Every loaded product gets an `AyonAssetContainer` asset in its folder, which holds the data the Scene Inventory uses. The Alembic loaders offer a conversion preset for UV and transform. **Load Layout** creates level sequences for the layout when **Generate level sequences when loading layouts** is on. The [Import settings](settings.md#import-settings) set the target folders, names and these options.

:::caution Update the layout, not its assets
The rigs and models that a layout loaded come with the layout's version. In the Scene Inventory, update the layout and leave the rigs and models it loaded as they are. The update rebuilds the level of the layout, which removes the actors added to it by hand.
:::

:::note Layouts from Maya
The JSON layout is also how scenes move from Maya to Unreal. A [Maya layout](../maya/pipeline.md#layout-and-set-dress) stores the loaded assets with their transforms and the axis conversion; **Load Layout** loads the same assets in Unreal from their FBX or Alembic representations, so publish the models and rigs with the [Unreal creators](../maya/pipeline.md#products) or with these representations. Animation and cameras published from Maya are then added to the layout's level sequence with the **Connect Fbx Animation to Level Sequence** and **Connect Alembic Animation to Level Sequence** actions. This workflow is specific to Maya and Unreal and to AYON's own layout format.
:::

### Scene Inventory actions

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON tools window) lists the loaded containers, to update, switch or remove them. A layout loaded with **Load Layout on Existing Scene** can't be updated from there in this version: the update stops with an error after it changed the scene. An update to a version that wasn't loaded before gets its own version folder, with its level sequence and map. Unreal adds, in the **Actions** submenu:

- **Connect Fbx Animation to Level Sequence** and **Connect Alembic Animation to Level Sequence**: add a loaded animation, and a loaded camera, to the level sequence of a layout. Select the layout and the animation or camera together. It doesn't work on a level sequence that already has a camera cut track; remove the track first.
- **Replace all Actors in level to this version** and **Replace selected Actors in level to this version**: update all actors, or only the selected ones, in the current level to the selected version.
- **Delete Unused Assets**: deletes the assets of the selected `model` and `rig` containers that no level uses.
- **Update Container Path**: updates the container path of assets that move to the content plugin.

## Rendering

Rendering uses Unreal's Movie Render Pipeline. A render instance takes its **Render Preset** from the project: any Movie Render Queue configuration (`MoviePipelinePrimaryConfig`) or Movie Render Graph (`MovieGraphConfig`) asset, with graphs marked **(Movie Render Graph)** in the list. Without a preset on the instance, the **Render Config Path** of the [Render setup](settings.md#render-setup) settings is used.

Renders are written to the work folder of the task, the work directory template of the anatomy without its version parts, in a subfolder per sequence. Renders made with earlier versions in `{root[renders]}/<project>` are still collected.

### Local rendering

**Render...** in the AYON tools window renders the selected render instances, with the subsequences of their level sequence, in the editor with the play-in-editor executor. It uses the level that is open in the editor, also when the instance was created in another one. The publish makes one product per rendered sequence, named after the render product and the sequence; sequences with `_camera` in their name are skipped. The **Pre-roll frames** of the settings delay the start of each render. A Movie Render Queue preset is copied into the job with the frame range of the instance, an output resolution of 1920 by 1080 and the **Render format** of the settings. A Movie Render Graph preset keeps its own resolution, frame range and format; only its output path is set. The publish then collects the frames.

### Farm rendering

With **Farm rendering**, the publish builds a render queue with one job for each render instance, saves it as a manifest file in the work folder, and the [Deadline addon](../deadline/index.md) submits a job that renders the manifest on the farm and publishes the frames, see [Farm](../../pipeline/farm.md). The job renders the playback range of the level sequence at the time of the publish. The render queue asset of the project and the render presets are not changed. The output of a Movie Render Queue preset is set on the job; a Movie Render Graph preset has to expose the output variables:

- `OutputDirectory`, connected to **Output Directory** of the Global Output Settings node in the Globals branch;
- `FileNameFormat`, connected to **File Name Format** of every image sequence output node.

Both properties need their override checkbox on, and one image sequence output node has to save the **Render format** of the settings, which the publish uses for the expected files. Only the nodes of the top-level graph are checked.

:::caution Save and check in before a farm publish
The farm opens the project from disk or source control. **Validate Media Render Queue** fails when maps or assets have unsaved changes, and doesn't save them for the artist.
:::

## Workfiles

### One project per AYON project

The Unreal project (`.uproject`) is the workfile of the task it is launched from, and it holds the content of the whole project, so one Unreal project serves the AYON project, also for episodic work. A task dedicated to Unreal keeps it in one place; renders and other products go to their folders through the folder path of each instance, see [Creating products](#creating-products). There is no Workfiles tool entry: the project isn't versioned up like the workfiles of other applications.

### Versioning with Perforce

The states of the project are kept with source control: with the [Perforce addon](../perforce/index.md), each state is a Perforce submit, and the farm takes the project from Perforce.

## Color management

When [color management](settings.md#color-management-imageio) is on, Unreal follows the global color management, with an optional OCIO config and file rules of its own, see [Color management on launch](../../pipeline/color-management-on-launch.md).

## Troubleshooting

- **The launch fails while building the AYON plugin**: the engine has no compiled AYON plugin, so the launch builds it, which needs the C++ build tools of Unreal and write access to the engine folder. Install the plugin from Fab, or point `AYON_BUILT_UNREAL_PLUGIN` to a compiled plugin, see [Launch and project preparation](#launch-and-project-preparation).
- **Unreal warns that PySide6 is missing, and the AYON tools don't open**: the Qt binding install of the launch failed, see [Installing the Qt binding by hand](../../../guides/admin/applications/unreal.md#install-pyside-in-unreal-engine-by-hand).
- **The launch stops with a project name error**: the project name is longer than 20 characters. See [Launch and project preparation](#launch-and-project-preparation).
- **The Render creator stops with an error**: the project has no render preset. Create a Movie Render Queue configuration or a Movie Render Graph in the project, or set the **Render Config Path** in the [Render setup](settings.md#render-setup) settings.
- **Validate Media Render Queue fails**: maps or assets have unsaved changes. Save them, and check them in when the project is under source control, then publish again.

## Related

- [Unreal addon](index.md)
- [Unreal addon settings](settings.md)
- [Farm](../../pipeline/farm.md)
- [Publisher](../../pipeline/publisher.md)
