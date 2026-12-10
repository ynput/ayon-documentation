---
title: Harmony pipeline
sidebar_label: Pipeline
description: "How AYON works with Toon Boom Harmony: the AYON menu and its startup script, the products Harmony creates, what a publish does, the loaders, zipped workfiles and their local copies, and troubleshooting."
addon: harmony
addon_repo: ayon-harmony
addon_version: 0.5.4
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-harmony/tree/0.5.4
---

# Harmony pipeline

<AddonInfo />

How AYON works in Toon Boom Harmony: the menu the [Harmony addon](index.md) adds, how products are created, published and loaded, and how workfiles are stored. The shared tools are described on their own pages; only the Harmony-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../../pipeline/ayon-menu.md) in Harmony's menu bar has the AYON tools (with **Version Up Workfile** when its core setting is on) and **Experimental Tools...**. It has no context line. Harmony adds:

- **Set Scene Settings...**: sets the frame rate, frame range, handles and resolution of the scene from the current folder and task.

The AYON tools run in a separate process that talks to Harmony over a local connection: the launch starts Harmony through the AYON launcher with a launch script. Only one tool is open at a time; a tool opened while another is open waits until the first one is closed. The menu label can be changed with the `AYON_MENU_LABEL` environment variable.

The menu comes from AYON's `TB_sceneOpened.js` startup script, which Harmony runs when a scene is opened. When `TOONBOOM_GLOBAL_SCRIPT_LOCATION` isn't set, the launch points it to the addon's script folder. The addon also bundles the OpenHarmony library, and exposes its path to Harmony through `LIB_OPENHARMONY_PATH`.

</Column>
<Column>

![The AYON menu in Harmony: Create..., Load..., Publish..., Manage..., Workfiles..., Set Scene Settings... and Experimental Tools...](assets/ayon-menu.webp)

</Column>
</Columns>

:::caution A studio `TB_sceneOpened.js` is overwritten
When a studio sets `TOONBOOM_GLOBAL_SCRIPT_LOCATION`, the launch copies AYON's `TB_sceneOpened.js` into that folder, replacing a studio script of the same name. Put studio startup logic in a Harmony package or in `TB_sceneOpenedUI.js` instead.
:::

## Products

The creators of the [Publisher](../../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `render` | **Render** | A `Write` node that renders the connected nodes, as PNG with alpha. |
| `render` | **Render Layer** | A group of Harmony layers that share a color group, rendered as one sequence. |
| `render` | **Render Pass** | A part of a render layer, made of marked layers of that color group. |
| `render` | **Render Layer/Passes** | Render layer and render pass instances made from the color groups and layers of the scene. |
| `harmony.template` | **Template** | A backdrop around selected nodes, published as a template with the connected nodes and their dependencies and backdrops. |
| `review` | **Review** | A movie of the `Top/Display` node, created automatically. Disabled by default. |
| `workfile` | Created automatically | The scene itself. |
| `harmony.palette` | No creator | The palettes in the scene, collected at publish time for the tasks the settings allow. |

A legacy convertor finds products created by earlier versions of the addon and converts them.

## Creating products

Products are created on the [create tab](../../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). With **Use selection**, the selected nodes are connected to the created node. Two instances can't have the same name.

- **Render**: each render has a **Render target** (local machine or farm) and a **Review** switch. With **Auto connect to Composite node** in the [Render and Render on Farm](settings.md#render-and-render-on-farm) settings, a new `Write` node is connected to the composite node that matches the configured name pattern.
- **Render Pass**: needs a render layer.
- **Render Layer/Passes**: can rename the color groups first, see [Auto-Detect Create Render Layers and Passes](settings.md#auto-detect-create-render-layers-and-passes).

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Harmony adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the current file, the scene data (frame rate, frame range, resolution, audio path), the instances from node metadata, the render instances, the palettes and the audio file of farm renders.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.
- **Extract**: **Extract Save Scene** saves the scene first, then each product is written:
  - `render` (local): an image sequence rendered by a batch run of Harmony over the frame range of the scene, tagged for review. **Extract Sequence EXR**, when it is on in the settings, converts the PNG renders to EXR with OpenImageIO; it doesn't work on macOS.
  - `render` (farm): not extracted locally, see [Farm rendering](#farm-rendering).
  - `review`: a `.mov` exported from the `Top/Display` node with the openH264 codec. Local only.
  - `harmony.template`: a `tpl` representation, a zip of the exported template.
  - `workfile`: a `tpl` representation, a zip of the complete scene folder without the rendered frames. The archive is tested for corruption.
  - `harmony.palette`: a `plt` palette file with a swatch thumbnail.
- **Integrate**: after a successful publish, **Increment Workfile**, which is optional, saves the workfile as the next version and marks the previous local folder for deletion.

### Validators

- **Validate Audio** (render) fails when the scene has no sound column.
- **Validate Scene Settings** (workfile) fails when the frame rate, frame range, handles or resolution of the scene differ from the folder's, or when the scene file doesn't exist. The repair action sets them.
- **Validate Instance** (all instances) fails when the folder stored in the instance isn't the current folder. The repair action updates it.
- **Validate Palette Location** (palette) fails when a palette is stored at environment or job level instead of scene level.
- **Validate Top Display** (review) fails when the scene has no `Top/Display` node.

Each validator describes the issue in the Publisher; after a repair, **Refresh** runs the publish again.

### Farm rendering

The farm path is described in [Farm](../../../pipeline/farm.md). Render instances with the farm target are submitted by the **Submit to Deadline** plugin of the [Deadline addon](../../farm-managers/deadline/index.md).

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Formats |
|---|---|---|
| **Load Image or Sequence** | Shot, render, image, plate, reference, review, as `Read` nodes | `.png`, `.jpg`, `.jpeg` |
| **Load Photoshop Layers** | Image | `.psd` |
| **Load Template** | `harmony.template`, as a backdrop container | `.zip` |
| **Import Template** | Workfile, imported into the scene | `.tpl` |
| **Import Workfile** | Workfile, imported into the scene | `.zip` |
| **Link Palette** | Palette, `harmony.palette`, added to the top of the palette list, so it acts as an override | `.plt` |
| **Import Palette** | Palette, `harmony.palette`, copied into the scene directory | `.plt` |
| **Import Audio** | Shot, audio | `.wav` |
| **BackgroundLoader** | Background | `.json` |

Templates and workfiles are imported into the scene, not referenced, so a newer version has to be loaded again.

### Scene Inventory

The [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded `Read` nodes, to update, switch or remove them. When a scene is opened, the `Read` nodes of outdated containers are colored and a dialog offers to open the Scene Inventory.

## Workfiles

Workfiles are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Workfiles...** in the AYON menu). The launch opens the given workfile, or the last workfile when that is requested and it exists, and can show the Workfiles tool at launch. The Workfiles tool can also copy and open a published workfile.

### Zipped workfiles and local copies

- **Workfile format**: a zip archive (`.zip`) of the Harmony scene folder.
- **Local copy**: the scene is unpacked to a local folder in `~/.ayon/harmony` and edited there, to save network bandwidth. Saving packs it again and moves the zip to the work folder; a progress dialog shows the archiving, and a second save waits until the first one finishes.
- **Newer local copy**: when a local copy exists that is as new as the stored file or newer, a dialog asks whether to use the local copy or to unpack from the server again. The [Cache conflict resolution](settings.md#cache-conflict-resolution) settings can skip the dialog.
- **New scene**: Harmony can't hold an unsaved scene, so a temporary workfile is used. On opening it, a dialog offers to open the Workfiles tool to save it.

:::caution Let a save finish before closing Harmony
The zip is written to the work folder after Harmony saves the local copy. Closing Harmony, or its console window, before the archiving is done can leave a broken workfile.
:::

## Troubleshooting

- **The AYON menu is missing**: Harmony was used before it had fully started, or a studio startup script replaced AYON's. Wait for Harmony to start completely. To add the menu by hand, run the `start` function of `TB_sceneOpened.js` from Harmony's Script Editor.
- **Validate Scene Settings fails**: the scene's frame rate, range, handles or resolution differ from the folder's. Use the repair action, or **Set Scene Settings...** in the AYON menu.

## Related

- [Harmony addon](index.md)
- [Harmony addon settings](settings.md)
- [Photoshop addon](../photoshop/index.md)
- [Publisher](../../../pipeline/publisher.md)
