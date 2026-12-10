---
title: TVPaint pipeline
sidebar_label: Pipeline
description: "How AYON works with TVPaint Animation: the launch, the AYON plugin and where it is installed, reusing a running TVPaint, the AYON Tools panel, the products TVPaint creates, render layers and passes, what a publish does, loading, workfiles and their metadata, and troubleshooting."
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

How AYON works in TVPaint Animation: how the [TVPaint addon](index.md) starts and controls TVPaint, the AYON Tools panel, how products are created, published and loaded, and how workfiles store their AYON data. The shared tools are described on their own pages; only the TVPaint-specific behavior is here.

## Launch

The TVPaint addon ships a native TVPaint plugin, built for Windows (64-bit and 32-bit), Linux and macOS. The plugin runs a websocket server inside TVPaint. The AYON pipeline tools run in the AYON launcher process, which connects to that server and controls TVPaint with George commands.

For local launches, a launch hook starts TVPaint through the AYON launcher with the addon's launch script, which installs the TVPaint host, instead of starting the executable directly. On Windows and Linux, a second hook sets the TVPaint preference `georgecanwritefiledisplaypopup` to `0` in the `config.ini` of the installed TVPaint versions, so that TVPaint doesn't show its modal "Write to file" permission popup.

### Plugin installation

Before TVPaint starts, the launch script copies the AYON plugin where TVPaint loads it:

- **Windows, 64-bit**: into `plugins` of the TVPaint user profile, for example `%APPDATA%/tvp animation 11 pro/default/plugins`, which needs no admin permissions. A plugin that is already up to date in the TVPaint installation is used instead, and an outdated one there is removed.
- **Windows, 32-bit, or before TVPaint created its user profile**: into `plugins` of the TVPaint installation, which asks for admin permissions. On the first launch, Windows asks to replace the file in the destination and to continue; both are confirmed.
- **Linux**: into `plugins` of the TVPaint user profile, for example `~/.tvp/tvp animation 11 pro/default/plugins`, unless the plugin is already in the installation. Before the profile exists, the installation is used, which fails when the user can't write to it.
- **macOS**: into `plugins` of the TVPaint user profile, for example `~/Library/tvp animation 11 pro/default/plugins`. The profile must exist: start TVPaint once without AYON to create it.

The Standard and Pro editions have their own profile folders.

### Running TVPaint

TVPaint is a single-instance application. When TVPaint is launched from AYON while it already runs with the same executable:

- **Running with AYON**: the workfile is opened in the running TVPaint, in the context of the launch, which can be another project. When the running TVPaint uses another bundle or settings variant, a warning asks whether to ignore it and open the workfile with the addons of the running bundle, or to cancel.
- **Running without AYON**, for example started by the user with the plugin installed: AYON attaches to it.

## Menus

### AYON Tools panel

The AYON plugin adds a panel named **AYON Tools** to TVPaint, with the AYON tools and **Experimental tools**. Publish instances are created in the [Publisher](../../../pipeline/publisher.md) (**Publish**), which has no separate create entry. When the panel is hidden, **Windows > Plugins > AYON** shows it. With the environment variable `AYON_MENU_LABEL` set, the panel is named `<label> Tools`.

<!-- screenshot: the AYON Tools panel in TVPaint -->

## Products

The creators of the [Publisher](../../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `render` | **Render Layer** | All layers of one TVPaint color group, rendered as one sequence. |
| `render` | **Render Pass** | A part of a render layer: selected TVPaint layers that are marked with the color group of that render layer. |
| `render` | **Render Layer/Passes** | Render layer and render pass instances made from the scene. Disabled by default. |
| `render` | **Scene Render** | The whole scene as one render, created automatically. Inactive by default. |
| `review` | **Review** | A review of the visible layers, created automatically. |
| `workfile` | Created automatically | The workfile itself. |

A legacy convertor finds products created by earlier versions of the addon and converts them. Product name templates for render layers and passes can use the keys `renderlayer` and `renderpass`; the templates are defined in the product name profiles of the core addon.

## Creating products

The integration doesn't guess what to publish from the scene: render layers and passes are created on the [create tab](../../../pipeline/publisher.md#create-tab) of the Publisher. The automatic instances (review, workfile, scene render) can be switched off in the Publisher to skip them.

- **Render Layer**: the variant is the name of the render layer, and the color group is renamed to it. **Group** picks the color group, or **&lt;Use selection&gt;** takes the color group of the selected layer. Then the animation layers that render together are assigned that color group, with the **Color group** button at the bottom left of the timeline. Layers with the same color form one render layer.
- **Render Pass**: the selected TVPaint layers, as a pass of the render layer chosen in **Render Layer** (refresh the Publisher when a new render layer is missing). The variant is the pass name, such as `Line`, `Color` or `Shadow`. The selected layers are then marked with the color group of that render layer.
- **Render Layer/Passes**: the color group name becomes the variant of a render layer and the TVPaint layer name the variant of a render pass. It can rename the color groups first.

Render layers and passes have a **Review** attribute, on by default. The variant and the render layer of a pass can be changed later on the publish tab.

:::caution Don't rename the layers of a render pass
A render pass refers to its TVPaint layers by name. After a layer is renamed, the pass has to be removed and created again.
:::

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what TVPaint adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the current file, the scene data (marks, start frame, frame rate, resolution, background color, layers), the output frame range, and the layers and review state of render layer, render pass, scene render and review instances. Render passes can ignore the opacity of their layers (setting **Ignore Render Pass opacity**). The workfile is added as the representation of the `workfile` instance, named by its extension (`tvpp`).
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.
- **Extract**:
  - **Extract Sequence** renders the visible layers of `render` and `review` instances to a `png` image sequence over the mark in to mark out range of the scene, plus a thumbnail. The scene start frame is set to 0 during rendering and restored afterwards. Review instances are exported with the **Review BG color**. Other instances are rendered layer by layer with an alpha channel and full density, then composited with each layer's own opacity. Instances marked for review get the `review` tag.
  - **Extract Sequence EXR** converts the PNG renders to EXR when it is on in the settings. It uses the OpenImageIO tool and doesn't work on macOS.

  Both skip instances marked for the farm.
- **Integrate**: after a successful publish, **Increment Workfile Version**, which is optional, saves the workfile as the next version.

### Validators

Validate Scene Settings, Validate Mark In/Out, Validate Start Frame and Validate Folder Paths have settings; the others always run.

- **Scene and context**:
  - **Validate Folder Paths** fails when the folder path stored in an instance differs from the current context's. It has a repair action.
  - **Validate Scene Settings** fails when the frame rate, resolution or pixel aspect of the scene differ from the attributes of the task.
  - **Validate Mark In/Out** fails when mark in or mark out is off, or their duration differs from the frame range of the folder plus handles. It has a repair action.
  - **Validate Start Frame** fails when the start frame of the scene isn't 0. It has a repair action.
- **Layers** (`render`, `review`):
  - **Validate Layers Visibility** fails when no layer of the instance is visible.
  - **Validate Missing Layers Names** fails when a layer of a render pass doesn't exist.
  - **Validate Duplicated Layers Names** fails when a layer name of a render pass isn't unique in the workfile.
  - **Validate Layers Group** fails when the layers of a render pass are no longer in the color group they had when the pass was created.
  - **Validate Render Layers Group** fails when two render layers use the same color group.
- **Workfile**:
  - **Validate Workfile Metadata** fails when the workfile lacks the metadata required for publishing. The repair action **Use current context** saves the workfile, which stores the metadata.
  - **Validate Workfile Project Name** fails when the project name stored in the workfile isn't the project of the current session.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load** in the AYON Tools panel):

| Loader | Products | Behavior |
|---|---|---|
| **Load Image** | `render`, `image`, `background`, `plate`, `review` | Loads an image or sequence as a new layer and registers a container. Options: **Stretch to project size**, **Stretch to timeline length**, **Preload loaded image/s**. |
| **Import Image** | `render`, `image`, `background`, `plate`, `review` | Loads an image or sequence as a new layer without registering a container. Same options. |
| **Import Sound** | `audio`, `review`, `plate` | Loads a sound into the TVPaint clip. Video files are accepted without a check that they contain audio. |
| **Load Workfile** | `workfile` (`.tvpp`) | Loads a published workfile into TVPaint. |

### Scene Inventory

The [Scene Inventory](../../../pipeline/scene-inventory.md) (**Scene inventory** in the AYON Tools panel) lists what **Load Image** loaded, to update, switch or remove it.

## Workfiles

TVPaint projects (`.tvpp`) are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Workfiles** in the AYON Tools panel).

### Metadata

The context (project, folder, task), the publish instances and the loaded containers are stored as metadata in the clip of the workfile, in an `ayon` section. Workfiles of older versions stored them in the project, in an `avalon` section; they are moved to the clip the first time they are read. After a workfile is opened, the current context is stored in it again. **Validate Workfile Metadata** and **Validate Workfile Project Name** check that the stored metadata exists and belongs to the current project.

### Missing files and timers

Paths are checked before files are loaded, and the folder is created before a workfile is saved, so that TVPaint doesn't block on its missing file dialog. When the [Stop timer on application exit](settings.md#general) setting is on, the TVPaint addon asks the timers manager to stop the running timer when TVPaint closes.

## Job Queue worker

With the Job Queue addon (`jobqueue`) in the bundle, the TVPaint addon has a worker that starts TVPaint and runs the TVPaint commands it receives as jobs from the Job Queue.

## Troubleshooting

- **The AYON Tools panel is missing**: show it with **Windows > Plugins > AYON**. When the plugin isn't listed there, it couldn't be installed, see [Plugin installation](#plugin-installation).
- **AYON doesn't start on macOS, or on Linux without write access to the installation**: TVPaint has no user profile yet. Start TVPaint once without AYON, then launch it from AYON again.
- **A render pass fails Validate Missing Layers Names**: one of its layers was renamed or deleted. Remove the pass and create it again.

## Related

- [TVPaint addon](index.md)
- [TVPaint addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Harmony addon](../harmony/index.md)
