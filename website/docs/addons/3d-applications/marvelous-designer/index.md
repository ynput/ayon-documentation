---
title: Marvelous Designer addon
icon: marvelous-designer
sidebar_label: Overview
description: "The AYON integration for Marvelous Designer: requirements and setup, the ayon_plugins tools dialog, the garment and fabric products it creates, publishes and loads, its launch hooks, and where its settings are."
addon: marvelous_designer
addon_repo: ayon-marvelous-designer
addon_version: 1.1.4
addon_surfaces: [pipeline, settings]
addon_compatible: {core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-marvelous-designer/tree/1.1.4
  - https://github.com/ynput/ayon-marvelous-designer/releases
---

# Marvelous Designer addon

<AddonInfo />

The Marvelous Designer addon (addon name `marvelous_designer`) connects [Marvelous Designer](https://www.marvelousdesigner.com) to AYON, for artists who make garments and fabrics on AYON tasks. It publishes garments as geometry and fabrics as `.zfab` presets, and loads avatars, animated caches and fabrics.

## Requirements

- Applications: <Icon name="marvelous-designer" /> Marvelous Designer and <Icon name="clo" /> CLO 3D, both as the `marvelousdesigner` host of the [Applications addon](../../essentials/applications/index.md).
- PySide6 in the Python of Marvelous Designer. The launch hook installs it from PyPI into the folder of the [Qt Binding Directory](settings.md#prelaunch-settings) setting, so the workstation needs internet access at the first launch.

## Features

- **AYON tools dialog**: the Workfiles tool, Loader, Scene Inventory and Publisher from the **ayon_plugins** plugin of Marvelous Designer, see [AYON plugin](#ayon-plugin).
- **Supported products**: garments as static or animated geometry, fabric presets and the workfile, see [Products](#products).
- **Publishing**: garments as Alembic, OBJ and FBX, fabrics as `.zfab`, see [Publishing](#publishing).
- **Loading**: avatars, animated caches and fabrics, tracked in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](#loading).
- **Prepared launch**: PySide6, the AYON plugin entry and the starting `.zprj` file set up by launch hooks, see [Launch hooks](#launch-hooks).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the Marvelous Designer variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Set the **Qt Binding Directory** and **Plugins Directory** of the Marvelous Designer installation in the [Prelaunch settings](settings.md#prelaunch-settings).

## Pipeline

### AYON plugin

Marvelous Designer has no AYON menu. The addon ships a script, `ayon_plugins.py` (in `ayon_marvelousdesigner/deploy` of the addon), that Marvelous Designer lists in its plugin system as **ayon_plugins** (under **Plugins / Plug-in**). The **Install AYON plugins** launch hook registers it at every launch. Running it opens the **Ayon tools** dialog:

| Button | What it does |
|---|---|
| **Workfile...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). Workfiles use the `.zprj` extension. |
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Publish...** | Opens the [Publisher](../../../pipeline/publisher.md), where products are also created. |

<!-- screenshot: the Ayon tools dialog in Marvelous Designer -->

### Products

| Creator | Product base type | What it publishes |
|---|---|---|
| Model | `model` | The garment as static geometry |
| Point Cache | `pointcache` | The garment as animated geometry |
| Zfab | `zfab` | One fabric preset, with its physical properties and embedded textures |
| Workfile | `workfile` | The workfile itself, created automatically |

The Zfab creator has the option **Use selection**. When it is on, the fabric currently selected in the fabric list is stored in the instance. When it is off, the first fabric in the list is used.

Model and point cache instances have these export options in the Publisher:

| Option | Default | Description |
|---|---|---|
| **Export Garment** | On | Exports the garment (the 2D pattern group). |
| **Export Avatar** | Off | Includes the avatar group in the export. |
| **Single Object** | On | Exports the garment as a single object. |
| **Thin** | Off | The thin option of the export. |
| **XML MetaData** | On | Writes the metadata file of the export. |

:::note One garment product per workfile
The Marvelous Designer API has no "export selected": every pattern of the scene is exported as one object, so each garment that is published as its own product needs its own workfile.
:::

### Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md). Model and point cache instances run through all three geometry extractors; the switches of the optional ones are in the [Publishers](settings.md#publishers) settings.

| Extractor | Product base types | Published as | Optional |
|---|---|---|---|
| Extract PointCache (Alembic) | `model`, `pointcache` | Alembic (`.abc`) | Yes |
| Extract OBJ | `model`, `pointcache` | OBJ (`.obj`), plus the XML metadata file (`xml`) when one was written | Yes |
| Extract FBX | `model`, `pointcache` | FBX (`.fbx`) | Yes |
| Extract Zfab | `zfab` | Fabric preset (`.zfab`) | No |

The geometry representations carry the up axis of the export and a scale derived from the export option as trait data.

- **Validate No Fabric** (`zfab`): checks that the fabric stored in the instance (by index and name) still exists in the scene. The repair action stores the currently selected fabric instead. Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.
- **Save current workfile** saves the workfile before extraction.
- **Increment Workfile Version** saves the workfile as the next version after a publish. It is optional, and fails with an error, leaving the version as it is, when the publish was not successful.

### Loading

Products are loaded with the [Loader](../../../pipeline/loader.md):

| Loader | Loads | Formats | What it does |
|---|---|---|---|
| Load Pointcache | Any product | `.abc`, `.fbx`, `.obj` | Imports the file, for example an avatar or an animated cache. The import scale comes from the [Load Point Cache](settings.md#loaders) setting **Scale**. |
| Load ZFab | `zfab` | `.zfab` | Adds the fabric to the fabric list. |

Loaded products are tracked, so they can be updated or removed from the Scene Inventory. The fabric loader can also switch versions and removes the fabric when the container is removed.

### Launch hooks

| Hook | Order | What it does |
|---|---|---|
| Install Qt binding | 11 | Downloads the PySide6 6.10.1 wheels from PyPI and extracts them into the Qt binding directory from the [Prelaunch settings](settings.md#prelaunch-settings), unless they are already there, and exports `QtDir` and `QT_PLUGIN_PATH`. Skipped, with a warning, when the directory does not exist. |
| Install AYON plugins | 12 | Adds the **ayon_plugins** script to `pluginSettings.json` in the plugins directory from the prelaunch settings. Skipped, with a warning, when the directory does not exist. |
| Create temp zprj file | 12 | Chooses the file to start with: an explicit workfile path, the last workfile when the launcher is set to start it, or else a copy of an empty default `.zprj` in a temporary folder. |

The hooks run for local launches. The addon also removes `QT_AUTO_SCREEN_SCALE_FACTOR` from the application environment.

## Settings

<SettingLocation uri="ayon+settings://marvelous_designer" scope="studio project" />

The settings are studio settings with project overrides. They cover the folders the launch hooks use, the product types of the creators, the switches of the extractors and the scale of the point cache loader; see the [settings page](settings.md).

## Related

- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
