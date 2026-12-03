---
title: SpeedTree addon
icon: speedtree
sidebar_label: Overview
description: "The AYON integration for SpeedTree: requirements (the SpeedTree Pipeline SDK v10) and setup, the floating AYON tools window, workfiles, the model product published as FBX and XML, workfile loading, launch hooks, and where its settings are."
addon: speedtree
addon_repo: ayon-speedtree
addon_version: 0.2.1
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-speedtree/tree/0.2.1
  - https://github.com/ynput/ayon-speedtree/releases
---

# SpeedTree addon

<AddonInfo />

The SpeedTree addon connects [SpeedTree](https://store.speedtree.com) to AYON, for artists who build vegetation on AYON tasks. SpeedTree has no menu API for AYON, so the addon starts SpeedTree through a launcher script that talks to it over the SpeedTree Pipeline SDK Python bindings, and shows the AYON tools in a separate floating window. It publishes models as FBX plus XML, and loads published workfiles.

:::caution SpeedTree Pipeline SDK v10
The current addon versions require the SpeedTree Pipeline SDK v10, which is no longer available from SpeedTree, so only studios that already have it can use them. Moving the addon to the SpeedTree command line, without the SDK, is on the roadmap.
:::

## Requirements

- Applications: <Icon name="speedtree" /> SpeedTree, as the `speedtree` host of the [Applications addon](../../essentials/applications/index.md).
- The SpeedTree Pipeline SDK version 10, with its Python bindings folder set in the [Pipeline SDK directory](settings.md#general) setting.

## Features

- **AYON tools window**: the Loader, Publisher and Workfiles tool in a floating window next to SpeedTree, see [AYON tools window](#ayon-tools-window).
- **Workfiles**: `.spm` workfiles in their task context, started from a template when there is none, see [Workfiles](#workfiles).
- **Model publishing**: the scene published as FBX and XML, see [Products](#products) and [Publishing](#publishing).
- **Workfile loading**: a published workfile opened as the next version of the task's workfile, see [Loading](#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the SpeedTree variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Set the **Pipeline SDK directory** to the Python bindings folder of the SDK, and optionally a **Custom Template Path**, in the [General](settings.md#general) settings.

## Pipeline

### AYON tools window

The tools are shown in a floating window that stays on top, with three buttons. The window cannot be closed with the standard close icon.

| Button | What it opens |
|---|---|
| **Load...** | The [Loader](../../../pipeline/loader.md). |
| **Publish...** | The [Publisher](../../../pipeline/publisher.md), where products are also created. |
| **Workfile...** | The [Workfiles tool](../../../pipeline/workfiles.md). |

The window has no Scene Inventory button.

<!-- screenshot: the AYON tools window next to SpeedTree -->

### Workfiles

The workfile host uses `.spm` as its only workfile extension. When SpeedTree is launched without a workfile, the addon copies a template `.spm` file to a temporary directory and opens it. The template is the [Custom Template Path](settings.md#general) setting if the file exists, otherwise `tree_templates/Games/Blank.spm` next to the SpeedTree installation. When the launch asks for the last workfile and it exists, or a specific workfile path is given, that file is opened instead.

:::caution Save the temporary copy
Work that stays in the temporary copy of the template is lost unless it is saved through the Workfiles tool.
:::

### Products

| Creator | Product base type | What it publishes |
|---|---|---|
| Model | `model` | The current scene as FBX and XML |
| Workfile | `workfile` | The workfile itself, created automatically |

More product types for the Model creator are set in the [Create plugins](settings.md#create-plugins) settings.

### Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); SpeedTree adds:

- **Extract Model** (`model`): `.fbx` and `.xml` files named after the instance. The extractor saves the scene, reloads the saved file through the SpeedTree SDK and exports it with fixed options: FBX cache compatible, MCX cache format, Maya Y-up axis, smooth bones, with 3D geometry and bones, and wind animation at 30 fps. These options are not in the settings.
- **Save current file** (`workfile`): saves the workfile as the next version during the publish.
- **Collect Current File** and **Collect Workfile**: gather the path of the open scene and the workfile instance.

The addon has no validators of its own; Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as usual.

### Loading

| Loader | Loads | Formats |
|---|---|---|
| Load Workfile | `workfile` | `.spm` |

The loader saves the published file as a new version of the current task's workfile and makes it the open scene. Other product types cannot be loaded, because of limits of the SpeedTree API.

### Launch hooks

| Hook | What it does |
|---|---|
| Startup script (order 10) | Keeps the SpeedTree executable path in `SPTREE_EXE` and launches the addon's launch script through the AYON launcher, with the executable path as argument. |
| Copy SDK Python binding | Copies the SDK Python bindings folder from the **Pipeline SDK directory** setting into the addon and adds it to `PYTHONPATH`. It syncs the folder with the Perforce addon first, when that addon is available. |
| Create temp spm file (order 12) | Chooses the workfile to open, as described under [Workfiles](#workfiles), and stores it in `CURRENT_SPM`. |
| Launch server no window (order 1000) | On Windows, starts the process in a new console, which makes the AYON tools start faster. |

All hooks apply to local launches only.

## Settings

<SettingLocation uri="ayon+settings://speedtree" scope="studio project" />

The settings are studio settings with project overrides. They cover the Pipeline SDK directory, the custom workfile template and the product types of the Model creator; see the [settings page](settings.md).

## Related

- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
