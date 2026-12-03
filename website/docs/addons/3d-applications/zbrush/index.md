---
title: Zbrush addon
icon: zbrush
sidebar_label: Overview
description: "The AYON integration for Zbrush: requirements, setup, the AYON palette, the workfile metadata kept beside .zpr files, publishing models and workfiles, loading meshes, the command line, and where its settings are."
addon: zbrush
addon_repo: ayon-zbrush
addon_version: 0.4.2
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-zbrush/tree/0.4.2
  - https://github.com/ynput/ayon-zbrush/releases
---

# Zbrush addon

<AddonInfo />

The Zbrush addon connects [Zbrush](https://www.maxon.net/en/zbrush) to AYON, for modelers and sculptors who work on AYON tasks in Zbrush. It adds an AYON palette that opens the pipeline tools, publishes the active tool as a model, and loads published meshes as subtools.

## Requirements

- Applications: <Icon name="zbrush" /> Zbrush, as the `zbrush` host of the [Applications addon](../../essentials/applications/index.md).

## Features

- **AYON palette**: the pipeline tools from a palette in the Zbrush interface, see [AYON palette](#ayon-palette).
- **Model publishing**: the active tool exported as Alembic, FBX or OBJ at a chosen subdivision level, see [Products](#products).
- **Mesh loading**: published meshes imported as subtools, updated in the Scene Inventory, see [Loading](#loading).
- **Workfiles tool**: open, save and version up `.zpr` files with their AYON data, see [Workfile metadata](#workfile-metadata).
- **Timer stop on exit**: the running timer stopped when Zbrush closes, see [Timers](#timers).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the Zbrush variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).

## Pipeline

### How the integration works

Zbrush is controlled through ZScript. At launch the addon starts Zbrush with a startup script and writes the ZScript of the AYON palette. The palette buttons start the AYON tools in a separate process, and the addon runs ZScript in Zbrush for operations such as importing and exporting meshes. The addon sets the environment variable `ZBRUSH_EXE`. On Windows the AYON tools open in their own console window.

### AYON palette

The [AYON menu](../../../pipeline/ayon-menu.md) of Zbrush is an **AYON** palette in the Zbrush interface, with two sub-palettes:

| Entry | What it does |
|---|---|
| **AYON:Tools:Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **AYON:Tools:Publish...** | Opens the [Publisher](../../../pipeline/publisher.md), which also holds the creators. |
| **AYON:Tools:Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md). |
| **AYON:Project:Work Files...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |

<!-- screenshot: the AYON palette in Zbrush with its Tools and Project sub-palettes -->

### Workfile metadata

The workfile extension is `.zpr`. Zbrush has no place in its `.zpr` files for AYON data, so the addon stores it as JSON files in a `.zbrushmetadata` folder in the work directory:

| Data | Holds |
|---|---|
| `containers` | The products loaded into the workfile. |
| `create-context` | The creator context data. |
| `instances` | The publish instances. |
| `context` | The project, folder path and task of the workfile. |

Before the first save, the data is temporary. When the workfile is saved or versioned up with the Workfiles tool, the data is kept in a subfolder named after the workfile, and copied to the new name when the version increases.

:::caution Use the Workfiles tool
Opening and saving workfiles with Zbrush's own file functions does not update the AYON data of the workfile.
:::

### Products

The creators of the Publisher make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `model` | **Model** | The active tool, exported as a mesh. |
| `workfile` | Created automatically | The workfile itself. |

The **Product type items** of the Model creator in the [Create plugins](settings.md#create-plugins) settings can list product types to create instead of `model`, see [Product types](../../../pipeline/product-types.md). The **Model** creator has these attributes:

| Attribute | Default | What it controls |
|---|---|---|
| **Subdivision Level** | 0 | A value of 1 or more exports at that level. 0 uses the current subdivision level of the tool. A negative value counts down from the highest level, so -1 is the highest. |
| **Export Format Options** | `obj` | One of `abc`, `fbx` and `obj`. |

### Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); Zbrush adds:

- **Validate Edit Mode** (optional): checks that the **Transform > Edit** mode of Zbrush is on, because models can't be exported otherwise. The repair action turns it on.
- **Extract Model**: exports the active tool in the chosen format at the chosen subdivision level. The representation is named after the format.
- **Collect Current File** and **Collect Workfile**: add the current workfile as the representation of the workfile instance.
- **Save current file**: saves the workfile as the next version while publishing.

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Loading

| Loader | Products | Formats |
|---|---|---|
| **Mesh Loader** | `model` | `.abc`, `.fbx`, `.obj`, `.ma` |

The loader imports the file with Zbrush's **Tool > Import**, so the mesh becomes a subtool. Updating and switching a version import the new file and update the container data. Removing a loaded item removes its container data and tries to remove the subtool.

### Timers

With [Stop timer on application exit](settings.md#general) on, the running timer of the [Timers Manager](../../integrations/timers-manager/index.md) stops when Zbrush closes.

### Command line

The addon adds the command group `addon zbrush` to the [launcher command line](../../../pipeline/launcher-command-line.md#addon-commands):

| Command | What it does |
|---|---|
| `run-with-zscript` | Opens an AYON tool in the running Zbrush session. Option: `--launcher` (`workfiles_tool`, `loader_tool`, `publish_tool` or `scene_inventory_tool`). The entries of the [AYON palette](#ayon-palette) call it; it is not meant for direct use. |

## Settings

<SettingLocation uri="ayon+settings://zbrush" scope="studio project" />

The settings cover stopping the timer when Zbrush closes and the product types of the Model creator. Both are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
