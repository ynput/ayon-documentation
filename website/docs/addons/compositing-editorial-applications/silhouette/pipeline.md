---
title: Silhouette pipeline
sidebar_label: Pipeline
description: "How AYON works with Boris FX Silhouette: the startup and where AYON stores its data, the AYON menu, matte shapes, track points, render and workfile products with their export formats, loading sources, shapes and trackers, templated workfile build, color management and troubleshooting."
addon: silhouette
addon_repo: ayon-silhouette
addon_version: 0.2.3
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-silhouette/tree/0.2.3
---

# Silhouette pipeline

<AddonInfo />

How AYON works in Boris FX Silhouette: how the [Silhouette addon](index.md) starts with Silhouette, the menu it adds, how shapes, trackers and renders are published in interchange formats, and how sources, shapes and trackers are loaded. The shared tools are described on their own pages; only the Silhouette-specific behavior is here.

## How the integration works

The addon adds its startup folder to `SFX_SCRIPT_IMPORTS`, so Silhouette runs the AYON startup code on launch, and the AYON tools run inside Silhouette. Silhouette 2026 and later no longer add `PYTHONPATH` to Python's path, so the addon passes it through `SFX_SCRIPT_PATH`. On startup, when no project with sessions is open, the addon creates a default project with a session labeled `Main` and applies the settings of the current task to it.

Silhouette workfiles use the `.sfx` extension, which is a folder, not a file; `.zip` is accepted too. Publishing a workfile zips the folder.

AYON stores its data in properties of the objects it describes: the workfile instance on the project (property `AYON_workfile`), publish instances on the published node, and loaded sources on the source item.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) in Silhouette's top menu bar has these entries. Several can be hidden or given keyboard shortcuts in the [AYON menu](settings.md#ayon-menu) settings.

- **Current Context**: the folder and task of the session.
- **Version Up Workfile**: saves the next workfile version; shown when [Version Up Workfile](../../essentials/core/settings.md#tools-version-up-workfile) is on in the core settings.
- **Work Files...**, **Create...**, **Load...**, **Publish...** and **Manage...**: the [Workfiles tool](../../../pipeline/workfiles.md), the [Publisher](../../../pipeline/publisher.md) on its create or publish tab, the [Loader](../../../pipeline/loader.md) and the [Scene Inventory](../../../pipeline/scene-inventory.md).
- **Set Frame Range**: sets the frame range and frame rate of the active session from the current task.
- **Set Resolution**: sets the resolution of the active session from the current task.
- **Template Builder**: a submenu with **Build Workfile from template**, **Open template**, **Create Place Holder** and **Update Place Holder**, see [Templated workfile build](#templated-workfile-build).
- **Experimental Tools...**: the [Experimental tools](../../../pipeline/experimental-tools.md) window.

<!-- screenshot: the AYON menu in Silhouette -->

## Products

| Product base type | Creator | Node | What is published |
|---|---|---|---|
| `matteshapes` | **Matte Shapes** | Roto node | The shapes of a Roto node. **Export shapes** limits the export to chosen shapes; with no selection, all shapes and layers are exported. |
| `trackpoints` | **Track Points** | Tracker or Roto node | The trackers of a node. **Export trackers** limits the export to chosen trackers; with no selection, all trackers are exported. |
| `render` | **Render** | Output node | The rendered output of an Output node, whose path is preset to `$(AYON_WORKDIR)/renders/silhouette/<product name>/<product name>`. The instance has frame range attributes. |
| `workfile` | Created automatically | The project | The Silhouette project. |

With **Use selection**, a Matte Shapes or Track Points instance is added to the selected node when it is of a supported type, instead of a new node. A node can hold more than one instance, for example matte shapes and track points from one Roto node. The default variants of each creator and whether it is available are set in the [Creator plugins](settings.md#creator-plugins) settings.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Silhouette adds.

- **Collect**: the active project and session, the current file, the instance node and its frame range, and the frame range of the workfile instance.
- **Validate**: **Missing Shapes** (`matteshapes`) checks that the node has at least one shape, **Missing Trackers** (`trackpoints`) that it has at least one tracker. Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.
- **Save**: the project is saved before extraction when it has unsaved changes; the publish fails when the file name changed since collection.
- **Extract**: see the table below.
- **Integrate**: the optional **Increment current file** saves the next workfile version after the publish.

| Extractor | Product base type | Output | Default |
|---|---|---|---|
| **Extract Nuke 9+ Shapes** | `matteshapes` | `nk` (Silhouette's **Nuke 9+ Shapes** export) | On |
| **Extract Nuke 6.2+ Shapes** | `matteshapes` | `nk62` (**Nuke 6.2+ Shapes**) | Off |
| **Extract Silhouette Shapes** | `matteshapes` | `fxs` (**Silhouette Shapes**) | On |
| **Extract Shake Shapes** | `matteshapes` | `ssf` (**Shake 4.x SSF**) | Off |
| **Extract Fusion Shapes** | `matteshapes` | `setting` (**Fusion Shapes**) | Off |
| **Extract After Effects .txt** | `trackpoints` | `txt` (**After Effects** export) | On |
| **Extract Nuke 5 Trackers** | `trackpoints` | `nk` (**Nuke 5** export); up to four trackers are merged into one Nuke Tracker node. | On |
| **Render Output** | `render` | The files rendered by Silhouette's renderer for the instance's frame range including handles. The publish fails when the render is canceled, makes no output or leaves files missing. | Always |
| **Extract Workfile** | `workfile` | `sfx_zip`, the zipped project folder, and optionally the `project.sfx` file as `sfx_project`. | Always |

The shape and tracker extractors are optional, with their defaults in the [Publish plugins](settings.md#publish-plugins) settings. They run Silhouette's own export modules on the selected shapes or trackers and close the confirmation dialogs these modules show.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load Source** | Image and video files of any product | A source in the project, not placed in the node graph. Image sequences are loaded as a frame range. For `.exr` and `.sxr` files, **Load All Parts** loads every subimage as its own source, for example stereo views. **Set Session Frame Range on Load** sets the session's start frame and duration from the version. Removing the source also removes its nodes. |
| **Load Shapes** | `matteshapes` as `fxs` | The shapes in a Roto node. |
| **Load Trackers** | `trackpoints` as `txt` (the **After Effects Corner-Pin** import) | The trackers in a node that supports trackers. |
| **Set frame range**, **Set frame range (with handles)** | `animation`, `camera`, `pointcache`, `vdbcache`, `usd`, `render`, `plate`, `mayaScene`, `review` | No node: sets the session's start frame, duration and frame rate from the version, without or with handles. |

**Load Shapes** and **Load Trackers** have **Use selection**: with a selected node that supports the imported type, the data goes into it; otherwise a new node is created. The defaults of the loaders are in the [Load](settings.md#load) settings.

### Scene Inventory

The loaded items are listed in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**), where they can be updated or removed. Updating a loaded shape or tracker recreates its child objects, so changes made to them by hand are lost.

## Templated workfile build

The [template builder](../../../pipeline/template-builder.md) builds a project from a template chosen by task type and task name in the [Templated workfile build](settings.md#templated-workfile-build) settings. Silhouette has a load placeholder (**Silhouette load**) and a create placeholder (**Silhouette create**). A load placeholder can load several products, but only the last loaded one stays connected in the node graph. A real publish instance in the template can be used instead of a create placeholder.

## Color management

When enabled in the [Color management](settings.md#color-management-imageio) settings, Silhouette follows the color management of the core addon, with optional file rules of its own; see [Color management on launch](../../../pipeline/color-management-on-launch.md).

## Troubleshooting

- **Silhouette 2024.5.0 to 2024.5.3 crash at startup**: a Qt bug in these versions crashes on loading custom fonts. Use 2024.5.4 or newer.
- **Missing Shapes or Missing Trackers fails**: the node of the instance has no shapes or trackers, or the **Export shapes** or **Export trackers** selection is empty of valid items.
- **Changes to loaded shapes are gone after an update**: updating recreates the loaded objects and drops changes made to them by hand.

## Related

- [Silhouette addon](index.md)
- [Silhouette addon settings](settings.md)
- [Mocha Pro addon](../mocha-pro/index.md)
- [Nuke pipeline](../nuke/pipeline.md)
