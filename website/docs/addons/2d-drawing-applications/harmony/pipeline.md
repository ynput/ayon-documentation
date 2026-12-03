---
title: Harmony pipeline
sidebar_label: Pipeline
description: "How AYON works with Toon Boom Harmony: the launch, the AYON menu, zipped workfiles and their local copies, the products Harmony creates, what a publish does with its extractors and validators, and the loaders."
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

How AYON works in Toon Boom Harmony: how the [Harmony addon](index.md) starts Harmony, the AYON menu, how workfiles are stored, and how products are created, published and loaded. The shared tools are described on their own pages; only the Harmony-specific behavior is here.

## Launch

The launch hook **HarmonyPrelaunchHook** runs for local launches. It starts Harmony through the AYON launcher with a launch script, which talks to Harmony over a local connection. The hook adds the workfile path (the given one, or the last workfile when starting the last workfile is requested and it exists), tells the launch script whether to show the Workfiles tool at launch and, when the core setting is on, enables the **Version Up Workfile** entry. On Windows it opens a console window when the AYON console executable is used.

The Harmony addon bundles the OpenHarmony library and exposes its path to Harmony through the environment variable `LIB_OPENHARMONY_PATH`.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) is added to Harmony's menu bar when a scene is opened:

| Entry | What it does |
|---|---|
| **Version Up Workfile** | Saves the workfile as the next version. Shown only when **Version Up Workfile** is enabled in the core [AYON menu settings](../../essentials/core/settings.md#tools-version-up-workfile). |
| **Workfiles...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |
| **Create...** | Opens the create tab of the [Publisher](../../../pipeline/publisher.md). |
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the [Publisher](../../../pipeline/publisher.md). |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Set Scene Settings...** | Sets the frame rate, frame range, handles and resolution of the scene from the current folder and task. |
| **Experimental Tools...** | Opens the [Experimental tools](../../../pipeline/experimental-tools.md). |

<!-- screenshot: the AYON menu in Harmony -->

## Workfiles

| Item | Behavior |
|---|---|
| Workfile format | A zip archive (`.zip`) of the Harmony scene folder. |
| Local copy | The scene is unpacked to a local folder in `~/.ayon/harmony` and edited there. Saving packs it again and moves the zip to the work folder. |
| Newer local copy | When a local copy exists that is newer than or as new as the stored file, a dialog asks whether to use the local copy or to unpack from the server again. The [Cache conflict resolution](settings.md#cache-conflict-resolution) settings can skip the dialog. |
| New scene | Harmony can't hold an unsaved scene, so a temporary workfile is used. On opening it, a dialog offers to open the Workfiles tool to save it. |
| Outdated containers | When the scene holds outdated loaded products, their `Read` nodes are colored and a dialog offers to open the Scene Inventory. |
| Published workfiles | The Workfiles tool can copy and open a published workfile at launch. |

## Products

The creators of the [Publisher](../../../pipeline/publisher.md) make these products:

| Creator | Product base type | What it publishes |
|---|---|---|
| **Render** | `render` | A `Write` node that renders the connected nodes, set to PNG with alpha. Each render has a **Render target** (local machine or farm) and a **Review** switch. |
| **Render Layer** | `render` | A group of Harmony layers that share a color group, rendered as one sequence. |
| **Render Pass** | `render` | A part of a render layer, made of marked layers of that color group. It needs a render layer. |
| **Render Layer/Passes** | `render` | Creates render layer and render pass instances from the color groups and layers of the scene, optionally renaming the groups first. |
| **Template** | `harmony.template` | A backdrop around selected nodes, published as a template with the connected nodes and their dependencies. |
| **Workfile** | `workfile` | The workfile itself, created automatically. |
| **Review** | `review` | A movie of the `Top/Display` node, created automatically. Disabled by default. |

Palettes have no creator. At publish time the palettes in the scene are collected as `harmony.palette` products, for the tasks the settings allow. A legacy convertor finds products created by earlier versions of the addon and converts them.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Harmony adds.

### Extractors

| Product base type | Published as |
|---|---|
| `render` (local) | An image sequence rendered by a batch run of Harmony over the frame range of the scene, tagged for review. Optionally converted to EXR. |
| `render` (farm) | Not extracted locally. The render is submitted to the farm. |
| `review` | A `.mov` exported from the `Top/Display` node with the openH264 codec. Local only. |
| `harmony.template` | A `tpl` representation, a zip of the exported template. |
| `workfile` | A `tpl` representation, a zip of the complete scene folder without the rendered frames. The archive is tested for corruption. |
| `harmony.palette` | A `plt` palette file with a swatch thumbnail. |

**Extract Save Scene** saves the scene before extraction. **Extract Sequence EXR** converts the PNG renders to EXR when it is enabled in the settings. It uses the OpenImageIO tool and does not work on macOS.

A farm render is submitted by the **Submit to Deadline** plugin of the [Deadline addon](../../farm-managers/deadline/index.md), for the `render.farm` family. The farm path is described in [Farm](../../../pipeline/farm.md).

### Validators

| Validator | Checks | Applies to |
|---|---|---|
| Validate Audio | That the scene has a sound column | `render` |
| Validate Scene Settings | That the frame rate, frame range, handles and resolution of the scene match the folder, and that the scene file exists. Has a repair action. | `workfile` |
| Validate Instance | That the folder stored in the instance is the current folder. Has a repair action. | All instances |
| Validate Palette Location | That a palette is stored at scene level, not at environment or job level | `harmony.palette` |
| Validate Top Display | That a `Top/Display` node exists | `review` |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Other publish plugins

- **Increment Workfile** saves the workfile as the next version after a successful publish and marks the previous local folder for deletion. It is optional.
- **Collectors** gather the current file, scene data (frame rate, frame range, resolution, audio path), instances from node metadata, render instances, palettes and the audio file of farm renders.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Loads | Formats |
|---|---|---|
| **Load Image or Sequence** | `shot`, `render`, `image`, `plate`, `reference`, `review` | `.png`, `.jpg`, `.jpeg` |
| **Load Photoshop Layers** | `image` | `.psd` |
| **Load Template** | `harmony.template`, as a backdrop container | `.zip` |
| **Import Template** | `workfile`, imported into the scene | `.tpl` |
| **Import Workfile** | `workfile`, imported into the scene | `.zip` |
| **Link Palette** | `palette`, `harmony.palette` | `.plt` |
| **Import Palette** | `palette`, `harmony.palette`, copied into the scene directory | `.plt` |
| **Import Audio** | `shot`, `audio` | `.wav` |
| **BackgroundLoader** | `background` | `.json` |

Images and image sequences are loaded as `Read` nodes. Their containers can be updated, switched and removed in the [Scene Inventory](../../../pipeline/scene-inventory.md). Templates and workfiles are imported into the scene, so a newer version has to be loaded again. A linked palette is added to the top of the palette list, so it acts as an override.

## Related

- [Harmony addon](index.md)
- [Harmony addon settings](settings.md)
- [Photoshop addon](../photoshop/index.md)
- [Publisher](../../../pipeline/publisher.md)
