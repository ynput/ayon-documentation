---
title: TVPaint pipeline
sidebar_label: Pipeline
description: "How AYON works with TVPaint Animation: the launch, the AYON plugin and where it is installed, reusing a running TVPaint, the AYON Tools panel, workfiles and their metadata, the products TVPaint creates, what a publish does, and loading."
addon: tvpaint
addon_repo: ayon-tvpaint
addon_version: 1.0.3
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-tvpaint/tree/1.0.3
---

# TVPaint pipeline

<AddonInfo />

How AYON works in TVPaint Animation: how the [TVPaint addon](index.md) starts and controls TVPaint, the AYON Tools panel, how workfiles store their AYON data, and how products are created, published and loaded. The shared tools are described on their own pages; only the TVPaint-specific behavior is here.

## Launch

The TVPaint addon ships a native TVPaint plugin, built for Windows (64-bit and 32-bit), Linux and macOS. The plugin runs a websocket server inside TVPaint. The AYON pipeline tools run in the AYON launcher process, which connects to that server and controls TVPaint with George commands.

Both launch hooks run for local launches:

| Hook | What it does |
|---|---|
| **TvpaintPrelaunchHook** | Starts TVPaint through the AYON launcher with the addon's launch script, which installs the TVPaint host, instead of starting the executable directly. |
| **TvpaintGeorgeWritePopup** | Windows and Linux. Sets the TVPaint preference `georgecanwritefiledisplaypopup` to `0` in the `config.ini` of the installed TVPaint versions, so that TVPaint does not show its modal "Write to file" permission popup. |

### Plugin installation

Before TVPaint starts, the launch script copies the AYON plugin where TVPaint loads it:

- **Windows, 64-bit**: into `plugins` of the TVPaint user profile, for example `%APPDATA%/tvp animation 11 pro/default/plugins`, which needs no admin permissions. A plugin that is already up to date in the TVPaint installation is used instead, and an outdated one there is removed.
- **Windows, 32-bit, or before TVPaint created its user profile**: into `plugins` of the TVPaint installation, which asks for admin permissions.
- **Linux**: into `plugins` of the TVPaint user profile, for example `~/.tvp/tvp animation 11 pro/default/plugins`, unless the plugin is already in the installation. Before the profile exists, the installation is used, which fails when the user can't write to it.
- **macOS**: into `plugins` of the TVPaint user profile, for example `~/Library/tvp animation 11 pro/default/plugins`. The profile must exist: start TVPaint once without AYON to create it.

The Standard and Pro editions have their own profile folders.

### Running TVPaint

TVPaint is a single-instance application. When TVPaint is launched from AYON while it already runs with the same executable:

- **Running with AYON**: the workfile is opened in the running TVPaint, in the context of the launch, which can be another project. When the running TVPaint uses another bundle or settings variant, a warning asks whether to ignore it and open the workfile with the addons of the running bundle, or to cancel.
- **Running without AYON**, for example started by the user with the plugin installed: AYON attaches to it.

## AYON Tools panel

The AYON plugin adds a panel named **AYON Tools** to TVPaint. With the environment variable `AYON_MENU_LABEL` set, the panel is named `<label> Tools`.

| Entry | What it does |
|---|---|
| **Workfiles** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |
| **Load** | Opens the [Loader](../../../pipeline/loader.md). |
| **Scene inventory** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Publish** | Opens the [Publisher](../../../pipeline/publisher.md). Publish instances are created in the Publisher. |
| **Experimental tools** | Opens the [Experimental tools](../../../pipeline/experimental-tools.md). |

<!-- screenshot: the AYON Tools panel in TVPaint -->

## Workfiles

| Item | Behavior |
|---|---|
| Workfile extension | `.tvpp` |
| Metadata | The context (project, folder, task), the publish instances and the loaded containers are stored as metadata in the clip of the workfile, in an `ayon` section. Workfiles of older versions stored them in the project, in an `avalon` section; they are moved to the clip the first time they are read. After a workfile is opened, the current context is stored in it again. |
| Missing files | Paths are checked before files are loaded, and the folder is created before a workfile is saved, so that TVPaint doesn't block on its missing file dialog. |
| Context checks | The validators **Validate Workfile Metadata** and **Validate Workfile Project Name** check that the stored metadata exists and belongs to the current project. |

When the [Stop timer on application exit](settings.md#general) setting is on, the TVPaint addon asks the timers manager to stop the running timer when TVPaint closes.

## Products

Instances are created explicitly in the [Publisher](../../../pipeline/publisher.md), except for the automatic ones:

| Creator | Product base type | What it publishes |
|---|---|---|
| **Render Layer** | `render` | All layers of one TVPaint color group, rendered as one sequence. The variant is used as the name of the color group. |
| **Render Pass** | `render` | A part of a render layer: selected TVPaint layers that are marked with the color group of that render layer. It needs a render layer. |
| **Render Layer/Passes** | `render` | Creates render layer and render pass instances from the scene: the color group name becomes the variant of a render layer and the TVPaint layer name the variant of a render pass. It can rename the color groups first. Disabled by default. |
| **Scene Render** | `render` | The whole scene as one render instance, created automatically. Inactive by default. |
| **Review** | `review` | A review of the visible layers, created automatically. |
| **Workfile** | `workfile` | The workfile itself, created automatically. |

A legacy convertor finds products created by earlier versions of the addon and converts them. Product name templates for render layers and passes can use the keys `renderlayer` and `renderpass`; the templates are defined in the product name profiles of the core addon.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what TVPaint adds.

### Extractors and collectors

| Plugin | What it does |
|---|---|
| Extract Sequence | Renders the visible layers of `render` and `review` instances to a `png` image sequence over the mark in to mark out range of the scene, plus a thumbnail. The scene start frame is set to 0 during rendering and restored afterwards. Review instances are exported with the **Review BG color**. Other instances are rendered layer by layer with an alpha channel and full density, then composited with each layer's own opacity. Instances marked for the farm are skipped. Instances marked for review get the `review` tag. |
| Extract Sequence EXR | Converts the PNG renders to EXR when enabled in the settings. It uses the OpenImageIO tool and does not work on macOS. Instances marked for the farm are skipped. |
| Collect Workfile | Adds the workfile as the representation of the `workfile` instance, named by its extension (`tvpp`). |
| Collect Render Instances | Collects the layers and review state of render layer, render pass, scene render and review instances. Render passes can ignore the opacity of their layers (setting **Ignore Render Pass opacity**). |
| Collect Current File, Collect Workfile Data, Collect output frame range | Gather the current file, the scene data (marks, start frame, frame rate, resolution, background color, layers) and the output frame range. |
| Increment Workfile Version | Saves the workfile as the next version after a successful publish. Optional. |

### Validators

| Validator | Checks | Applies to |
|---|---|---|
| Validate Folder Paths | That the folder path stored in each instance equals the current context's. Has a repair action. | Context |
| Validate Scene Settings | That the frame rate, resolution and pixel aspect of the scene match the attributes of the task. | Context |
| Validate Mark In/Out | That mark in and mark out are enabled and that their duration equals the frame range of the folder plus handles. Has a repair action. | Context |
| Validate Start Frame | That the start frame of the scene is 0. Has a repair action. | Context |
| Validate Layers Visibility | That at least one layer of the instance is visible. | `review`, `render` |
| Validate Missing Layers Names | That the layers of a render pass exist. | Render passes |
| Validate Duplicated Layers Names | That the layer names of a render pass are unique in the whole workfile. | Render passes |
| Validate Layers Group | That the layers of a render pass are in the same color group as when the pass was created. | Render passes |
| Validate Render Layers Group | That no two render layers use the same color group. | Render layers |
| Validate Workfile Metadata | That the workfile contains the metadata required for publishing. The repair action **Use current context** saves the workfile, which stores the metadata. | `workfile` |
| Validate Workfile Project Name | That the project name stored in the workfile is the project of the current session. | Context |

Validate Scene Settings, Validate Mark In/Out, Validate Start Frame and Validate Folder Paths have settings, see [Publish plugins](settings.md#publish-plugins); the others always run. Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load** in the AYON Tools panel):

| Loader | Loads | Behavior |
|---|---|---|
| **Load Image** | `render`, `image`, `background`, `plate`, `review` | Loads an image or sequence as a new layer and registers a container, so that it can be managed in the [Scene Inventory](../../../pipeline/scene-inventory.md). Options: **Stretch to project size**, **Stretch to timeline length**, **Preload loaded image/s**. |
| **Import Image** | `render`, `image`, `background`, `plate`, `review` | Loads an image or sequence as a new layer without registering a container. Same options. |
| **Import Sound** | `audio`, `review`, `plate` | Loads a sound into the TVPaint clip. Video files are accepted without a check that they contain audio. |
| **Load Workfile** | `workfile` (`.tvpp`) | Loads a published workfile into TVPaint. |

## Job Queue worker

With the Job Queue addon (`jobqueue`) in the bundle, the TVPaint addon has a worker that starts TVPaint and runs the TVPaint commands it receives as jobs from the Job Queue.

## Related

- [TVPaint addon](index.md)
- [TVPaint addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Harmony addon](../harmony/index.md)
