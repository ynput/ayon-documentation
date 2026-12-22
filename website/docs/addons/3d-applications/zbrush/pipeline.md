---
title: Zbrush pipeline
sidebar_label: Pipeline
description: "How AYON works with Zbrush: how the integration works through ZScript, the AYON palette, the model product, creating products, what a publish does, loading meshes, workfiles with their AYON metadata, and the command line."
addon: zbrush
addon_repo: ayon-zbrush
addon_version: 0.4.2
addon_flags: []
verified: 2026-12-04
sources:
  - https://github.com/ynput/ayon-zbrush/tree/0.4.2
---

# Zbrush pipeline

<AddonInfo />

## How the integration works

Zbrush is controlled through ZScript. At launch the addon starts Zbrush with a startup script and writes the ZScript of the AYON palette. The palette buttons start the AYON tools in a separate process, and the addon runs ZScript in Zbrush for operations such as importing and exporting meshes. The addon sets the environment variable `ZBRUSH_EXE`. On Windows the AYON tools open in their own console window.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../../pipeline/ayon-menu.md) of Zbrush is an **AYON** palette in the Zbrush interface, which can be moved like other palettes. The AYON tools are in its **Tools** sub-palette, and the Workfiles tool in its **Project** sub-palette.

</Column>
<Column>

![The AYON palette in Zbrush, before the Brush palette: Load..., Publish..., Manage..., and Work Files... in its own group](assets/ayon-palette.webp)

</Column>
</Columns>

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `model` | Model | The active tool, exported as a mesh |
| `workfile` | Workfile | The workfile itself, created automatically |

The **Product type items** of the Model creator in the [Create plugins](settings.md#create-plugins) settings can list product types to create instead of `model`, see [Product types](../../../pipeline/product-types.md).

## Creating products

Products are created in the **Create** tab of the [Publisher](../../../pipeline/publisher.md). The **Model** creator has these attributes:

- **Subdivision Level** (0): a value of 1 or more exports at that level. 0 uses the current subdivision level of the tool. A negative value counts down from the highest level, so -1 is the highest.
- **Export Format Options** (`obj`): one of `abc`, `fbx` and `obj`.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md).

### What a publish does

- **Collect**: the current workfile, as the representation of the workfile instance.
- **Validate**: the edit mode, see [Validators](#validators), plus core's [shared validators](../../essentials/core/pipeline.md#shared-validators).
- **Extract**: **Extract Model** exports the active tool in the chosen format at the chosen subdivision level, as a representation named after the format. **Save current file** saves the workfile as the next version.
- **Integrate**: core integrates the representations.

### Validators

- **Validate Edit Mode** (optional): fails when the **Transform > Edit** mode of Zbrush is off, because models can't be exported then. The repair action turns it on.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON palette):

| Loader | Loads | What it does |
|---|---|---|
| **Mesh Loader** | `model` (`.abc`, `.fbx`, `.obj`, `.ma`) | Imports the file with Zbrush's **Tool > Import**, so the mesh becomes a subtool. |

### Scene Inventory

Loaded meshes are listed in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...** in the AYON palette). Updating or switching a version imports the new file and updates the container data. Removing a loaded item removes its container data and tries to remove the subtool.

## Workfiles

Workfiles are opened and saved as `.zpr` with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...** in the AYON palette). With [Stop timer on application exit](settings.md#general) on, the running timer of the [Timers Manager](../../integrations/timers-manager/index.md) stops when Zbrush closes.

### Workfile metadata

A `.zpr` file has no place for AYON data, so the addon keeps it as JSON files in a `.zbrushmetadata` folder in the work directory:

- `containers`: the products loaded into the workfile.
- `create-context`: the creator context data.
- `instances`: the publish instances.
- `context`: the project, folder path and task of the workfile.

Before the first save, the data is temporary. When the workfile is saved or versioned up with the Workfiles tool, the data is kept in a subfolder named after the workfile, and copied to the new name when the version increases.

:::caution Use the Workfiles tool and keep `.zbrushmetadata`
Opening and saving workfiles with Zbrush's own file functions does not update the AYON data of the workfile, and removing the `.zbrushmetadata` folder loses it.
:::

## Command line

The addon adds the command group `addon zbrush` to the [launcher command line](../../../pipeline/launcher-command-line.md#addon-commands):

| Command | What it does |
|---|---|
| `run-with-zscript` | Opens an AYON tool in the running Zbrush session. Option: `--launcher` (`workfiles_tool`, `loader_tool`, `publish_tool` or `scene_inventory_tool`). The entries of the [AYON menu](#ayon-menu) call it; it is not meant for direct use. |

## Related

- [Zbrush addon](index.md)
- [Zbrush addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Product types](../../../pipeline/product-types.md)
