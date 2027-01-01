---
title: SpeedTree pipeline
sidebar_label: Pipeline
description: "How AYON works with SpeedTree, not released yet: how the integration works through the Pipeline SDK, the AYON tools window, the model product, what a publish does, loading workfiles, workfiles and troubleshooting."
addon: speedtree
addon_repo: ayon-speedtree
addon_version: 0.2.1
addon_flags: [unreleased]
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-speedtree/tree/0.2.1
---

# SpeedTree pipeline

<AddonInfo />

## How the integration works

SpeedTree has no menu API for AYON, so the addon runs SpeedTree from an AYON process and talks to it through the Python bindings of the SpeedTree Pipeline SDK:

1. The launch replaces the SpeedTree command with the addon's launch script, run by the AYON launcher, and keeps the SpeedTree executable in `SPTREE_EXE`. On Windows the process gets its own console, which makes the AYON tools start faster.
2. The launch copies the Python bindings from the [Pipeline SDK directory](settings.md#general) into the addon, unless it already has a copy of that SDK version, and adds them to `PYTHONPATH`. When the Perforce addon is in the bundle, it syncs the SDK folder from Perforce first.
3. The launch chooses the workfile to open, see [Workfiles](#workfiles), and stores it in `CURRENT_SPM`.

All of this applies to local launches only.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) of SpeedTree is a floating window next to SpeedTree, since SpeedTree has no menu API for AYON. It stays on top, can't be closed with the standard close icon, and has the AYON tools without the Scene Inventory.

</Column>
<Column>

![The AYON tools window of SpeedTree: Load..., Publish... and Workfile...](assets/ayon-tools.webp)

</Column>
</Columns>

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `model` | Model | The current scene as FBX, with an XML file of the foliage data |
| `workfile` | Workfile | The workfile itself, created automatically |

More product types for the Model creator are set in the [Create plugins](settings.md#create-plugins) settings.

## Creating products

Products are created in the **Create** tab of the [Publisher](../../pipeline/publisher.md). The **Model** creator has no options: it always publishes the whole scene.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md).

### What a publish does

- **Collect**: the path of the open scene and the workfile instance.
- **Validate**: the addon has no validators of its own; core's [shared validators](../core/pipeline.md#shared-validators) run as usual.
- **Extract**: **Extract Model** saves the scene, reloads the saved file through the SpeedTree SDK and exports `.fbx` and `.xml` files named after the instance, with fixed options: FBX cache compatible, MCX cache format, Maya Y-up axis, smooth bones, with 3D geometry and bones, and wind animation at 30 fps. These options are not in the settings. **Save current file** saves the workfile as the next version.
- **Integrate**: core integrates the representations.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the tools window):

| Loader | Loads | What it does |
|---|---|---|
| **Load Workfile** | `workfile` (`.spm`) | Saves the published file as a new version of the current task's workfile and makes it the open scene. |

Other product types can't be loaded, because of limits of the SpeedTree API. A SpeedTree file from outside AYON can be brought into the project as a `workfile` product with the [Tray Publisher](../traypublisher/index.md), and then loaded.

## Workfiles

Scenes are opened and saved as `.spm` with the [Workfiles tool](../../pipeline/workfiles.md) (**Workfile...** in the tools window). When the launch asks for the last workfile and it exists, or a specific workfile is given, that file is opened. Otherwise the addon copies a template `.spm` file to a temporary folder and opens it: the [Custom Template Path](settings.md#general) when the file exists, or else `tree_templates/Games/Blank.spm` next to the SpeedTree installation.

:::caution Save the temporary copy
Work that stays in the temporary copy of the template is lost when SpeedTree closes, unless it is saved with the Workfiles tool.
:::

## Troubleshooting

- **SpeedTree doesn't start from the launcher**: the launch fails when the [Pipeline SDK directory](settings.md#general) is empty or the SpeedTree bindings in it can't be imported. Point it to the Python bindings folder of the SDK version 10.

## Related

- [SpeedTree addon](index.md)
- [SpeedTree addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Product types](../../pipeline/product-types.md)
