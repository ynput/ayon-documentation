---
title: Silhouette pipeline
sidebar_label: Pipeline
description: "How AYON works with Boris FX Silhouette: the startup and where AYON stores its data, the AYON menu, matte shapes, track points, render and workfile products with their export formats, loading sources, shapes and trackers, templated workfile build, color management and troubleshooting."
addon: silhouette
addon_repo: ayon-silhouette
addon_version: 0.2.4
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-silhouette/tree/0.2.4
---

# Silhouette pipeline

<AddonInfo />

How AYON works in Boris FX Silhouette: the menu the [Silhouette addon](index.md) adds, how shapes, trackers and renders are published in interchange formats, how sources, shapes and trackers are loaded, and how projects are kept as workfiles and built from templates. The shared tools are described on their own pages; only the Silhouette-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in Silhouette's top menu bar has the context line, the AYON tools (with **Version Up Workfile** when its [core setting](../core/settings.md#tools-version-up-workfile) is on), the workfile actions **Set Frame Range** and **Set Resolution**, which set the frame range and frame rate, or the resolution, of the active session from the current task, the **Template Builder** submenu, see [Templated workfile build](#templated-workfile-build), and **Experimental Tools...**. The workfile actions can be hidden, and the main entries given keyboard shortcuts, in the [AYON menu](settings.md#ayon-menu) settings.

The addon adds its startup folder to the `SFX_SCRIPT_IMPORTS` environment variable, after the folders already set there, so Silhouette runs the AYON startup code on launch; Silhouette versions without this variable, older than 2023.5, aren't supported. Silhouette 2026 and later no longer add `PYTHONPATH` to Python's path, so the addon passes it through `SFX_SCRIPT_PATH`.

</Column>
<Column>

![The AYON menu in Silhouette: the context /asset/char_villain, modeling, then Work Files..., Create..., Load..., Publish..., Manage..., Library..., Set Frame Range, Set Resolution, the Template Builder submenu and Experimental Tools...](assets/ayon-menu.webp)

</Column>
</Columns>

:::caution Keep `SFX_SCRIPT_IMPORTS`
A studio setup that replaces `SFX_SCRIPT_IMPORTS` in the environment of the launch, instead of adding to it, removes the AYON menu.
:::

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `matteshapes` | **Matte Shapes** | The shapes of a Roto node. |
| `trackpoints` | **Track Points** | The trackers of a Tracker or Roto node. |
| `render` | **Render** | The rendered output of an Output node. |
| `workfile` | Created automatically | The Silhouette project. |

The default variants of each creator and whether it is available are set in the [Creator plugins](settings.md#creator-plugins) settings.

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). Unlike most integrations, a node can hold more than one instance, for example matte shapes and track points from one Roto node.

- **Matte Shapes**, **Track Points**: with **Use selection**, the instance is added to the selected node when it is of a supported type, instead of a new node. **Export shapes** or **Export trackers** limits the export to chosen shapes or trackers; with no selection, all shapes and layers, or all trackers, are exported.
- **Render**: adds an Output node, whose path is preset to `$(AYON_WORKDIR)/renders/silhouette/<product name>/<product name>`, to connect to the node graph. The instance has frame range attributes.

Creating an instance needs an active session; without one, the creator stops with an error.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Silhouette adds.

### What a publish does

- **Collect**: the active project and session, the current file, the instance node and its frame range, and the frame range of the workfile instance.
- **Validate**: core's [shared validators](../core/pipeline.md#shared-validators) run, and:
  - **Missing Shapes** (`matteshapes`) fails when the node has no shape.
  - **Missing Trackers** (`trackpoints`) fails when the node has no tracker.
- **Extract**: the project is saved first when it has unsaved changes; the publish fails when the file name changed since collection. Then each product is written:
  - `matteshapes`: **Extract Nuke 9+ Shapes** (`nk`, Silhouette's **Nuke 9+ Shapes** export, on by default), **Extract Nuke 6.2+ Shapes** (`nk62`, **Nuke 6.2+ Shapes**, off), **Extract Silhouette Shapes** (`fxs`, **Silhouette Shapes**, on), **Extract Shake Shapes** (`ssf`, **Shake 4.x SSF**, off) and **Extract Fusion Shapes** (`setting`, **Fusion Shapes**, off).
  - `trackpoints`: **Extract After Effects .txt** (`txt`, the **After Effects** export, on) and **Extract Nuke 5 Trackers** (`nk`, the **Nuke 5** export, on); up to four trackers are merged into one Nuke Tracker node.
  - `render`: **Render Output** renders the files with Silhouette's renderer for the instance's frame range including handles. The publish fails when the render is canceled, makes no output or leaves files missing.
  - `workfile`: **Extract Workfile** publishes `sfx_zip`, the zipped project folder, and optionally the `project.sfx` file as `sfx_project`.

  The shape and tracker extractors are optional, with their defaults in the [Publish plugins](settings.md#publish-plugins) settings. They run Silhouette's own export modules on the selected shapes or trackers and close the confirmation dialogs these modules show.
- **Integrate**: the optional **Increment current file** saves the next workfile version after the publish.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load Source** | Image and video files of any product | A source in the project, not placed in the node graph. Image sequences are loaded as a frame range. For `.exr` and `.sxr` files, **Load All Parts** loads every subimage as its own source, for example stereo views. **Set Session Frame Range on Load** sets the session's start frame and duration from the version. Removing the source also removes its nodes. |
| **Load Shapes** | `matteshapes` as `fxs` | The shapes in a Roto node. |
| **Load Trackers** | `trackpoints` as `txt` (the **After Effects Corner-Pin** import) | The trackers in a node that supports trackers. |
| **Set frame range**, **Set frame range (with handles)** | `animation`, `camera`, `pointcache`, `vdbcache`, `usd`, `render`, `plate`, `mayaScene`, `review` | No node: sets the session's start frame, duration and frame rate from the version, without or with handles. |

**Load Shapes** and **Load Trackers** have **Use selection**: with a selected node that supports the imported type, the data goes into it, unless the node already holds a loaded product; otherwise a new node is created. The defaults of the loaders are in the [Load](settings.md#load) settings.

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded items, to update or remove them.

:::caution Updates recreate loaded shapes and trackers
Updating a loaded shape or tracker recreates its child objects, so changes made to them by hand are lost.
:::

## Workfiles

Projects are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...** in the AYON menu). Silhouette workfiles use the `.sfx` extension, which is a folder, not a file; `.zip` is accepted too. Publishing a workfile zips the folder.

On startup, when no project with sessions is open, the addon creates a default project with a session labeled `Main` and applies the settings of the current task to it.

When a project is opened or saved and the resolution, pixel aspect, frame rate or frame range of the active session differ from the task, a pop-up lists the differences, and its **Repair** button applies the values of the task.

AYON stores its data in properties of the objects it describes: the workfile instance on the project (property `AYON_workfile`), publish instances on the published node, and loaded sources on the source item.

### Templated workfile build

The [template builder](../../pipeline/template-builder.md) builds a project from a template chosen by task type and task name in the [Templated workfile build](settings.md#templated-workfile-build) settings. The **Template Builder** submenu has **Build Workfile from template**, **Open template**, **Create Place Holder** and **Update Place Holder**.

Silhouette has a load placeholder (**Silhouette load**) and a create placeholder (**Silhouette create**). A load placeholder can load several products, for example all published plates of the context, but only the last loaded one stays connected in the node graph. A real publish instance in the template can be used instead of a create placeholder; its folder and task are then changed in the Publisher after the build.

## Color management

When enabled in the [Color management](settings.md#color-management-imageio) settings, Silhouette follows the color management of the core addon, with optional file rules of its own; see [Color management on launch](../../pipeline/color-management-on-launch.md).

## Troubleshooting

- **Silhouette 2024.5.0 to 2024.5.3 crash at startup**: a Qt bug in these versions crashes on loading custom fonts. Use 2024.5.4 or newer.
- **The AYON menu is missing**: the Silhouette version is older than 2023.5, or a studio setup replaced `SFX_SCRIPT_IMPORTS`, see [AYON menu](#ayon-menu).
- **Missing Shapes or Missing Trackers fails**: the node of the instance has no shapes or trackers, or the **Export shapes** or **Export trackers** selection is empty of valid items.
- **Changes to loaded shapes are gone after an update**: updating recreates the loaded objects and drops changes made to them by hand.

## Related

- [Silhouette addon](index.md)
- [Silhouette addon settings](settings.md)
- [Mocha Pro addon](../mocha-pro/index.md)
- [Nuke pipeline](../nuke/pipeline.md)
