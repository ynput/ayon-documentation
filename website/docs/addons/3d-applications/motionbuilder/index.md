---
title: Motionbuilder addon
icon: motionbuilder
sidebar_label: Overview
description: "The AYON integration for Autodesk MotionBuilder: requirements and setup, the AYON menu, FBX workfiles, the animation product it creates and publishes, the FBX loader, launch hooks, and where its settings are."
addon: motionbuilder
addon_repo: ayon-motionbuilder
addon_version: 0.2.2
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">0.3.2"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-motionbuilder/tree/0.2.2
  - https://github.com/ynput/ayon-motionbuilder/releases
---

# Motionbuilder addon

<AddonInfo />

The Motionbuilder addon connects [Autodesk MotionBuilder](https://www.autodesk.com/products/motionbuilder) to AYON, for animators who work on AYON tasks in MotionBuilder. It publishes animation as FBX and loads FBX models, rigs, animation and cameras.

## Requirements

- Applications: <Icon name="motionbuilder" /> MotionBuilder, as the `motionbuilder` host of the [Applications addon](../../essentials/applications/index.md). The addon was developed with MotionBuilder 2024 and 2025.

## Features

- **AYON menu**: the Loader, Publisher, Scene Inventory and Workfiles tool in MotionBuilder's menu bar, see [AYON menu](#ayon-menu).
- **FBX workfiles**: scenes opened and saved as `.fbx` in their task context, see [Workfiles](#workfiles).
- **Animation publishing**: animation published as FBX, optionally only the selected models, see [Products](#products) and [Publishing](#publishing).
- **Load and update**: FBX products appended under their own namespace and updated in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the MotionBuilder variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).

## Pipeline

### AYON menu

The addon adds an [AYON menu](../../../pipeline/ayon-menu.md) to the MotionBuilder menu bar, placed before **Help**. The menu label can be changed with the `AYON_MENU_LABEL` environment variable.

| Entry | What it does |
|---|---|
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the [Publisher](../../../pipeline/publisher.md), where products are also created. |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Work Files...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |

<!-- screenshot: the AYON menu in MotionBuilder -->

### Workfiles

The workfile host saves and opens scenes through MotionBuilder's own file functions, and its only workfile extension is `.fbx`. The scene stores the AYON context in a scene property named `AyonContext`.

### Products

| Creator | Product base type | What it publishes |
|---|---|---|
| Animation | `animation` | Animated data as an FBX file |
| Workfile | `workfile` | The workfile itself, created automatically |

The Animation creator has three options, available when creating and later on the instance:

| Option | What it controls |
|---|---|
| Embed Media | Embeds media into the exported FBX. |
| Save Selected Models Only | Exports only the models selected when the instance is created. Their names are stored on the instance and they are connected to the instance node. |
| Keep Transform Hierarchy | Keeps the transform hierarchy of the selected models. It applies only together with Save Selected Models Only. |

More product types for the Animation creator are set in the [Create plugins](settings.md#create-plugins) settings.

### Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); MotionBuilder adds:

- **Extract Animation** (`animation`): a `.fbx` file named after the instance, saved with the options of the instance. The previous selection is restored afterwards.
- **Validate Workfile is saved** (`workfile`): checks that the scene has a file name, meaning it has been saved.
- **Save current file** (`workfile`): saves the workfile as the next version during the publish.
- **Collect Current File** and **Collect Workfile**: gather the path of the open scene and the workfile instance. The workfile itself is published by the generic workfile plugins of the core addon.

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well. Core plugins with host filters, such as **Validate Version**, include MotionBuilder when `motionbuilder` is in their host names.

### Loading

| Loader | Loads | Formats |
|---|---|---|
| Point Cache Loader | `model`, `animation`, `rig`, `camera` | `.fbx` |

The loader appends the FBX into the scene under a unique namespace and creates a container node that tracks the loaded objects and their project. The Scene Inventory can update a loaded product to another version, which merges the new file into the same namespace. Removing a loaded product deletes the container, the objects in its namespace and the namespace itself.

### Launch hooks

| Hook | What it does |
|---|---|
| Inject Python Path | Copies the AYON `PYTHONPATH` into the variable `MOTIONBUILDER_PYTHON_STARTUP`, because MotionBuilder can drop `PYTHONPATH`. Local launches only. |
| Force Startup Script | Adds the addon's startup script to the launch arguments, with `-suspendMessages`. Local launches only. |

## Settings

<SettingLocation uri="ayon+settings://motionbuilder" scope="studio project" />

The settings are studio settings with project overrides, and only hold the product type items of the Animation creator; the publish behavior shared with other hosts is set in the core addon. See the [settings page](settings.md).

## Related

- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
