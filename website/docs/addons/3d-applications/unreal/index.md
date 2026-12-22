---
title: Unreal addon
icon: unreal
sidebar_label: Overview
description: "The AYON integration for Unreal Engine: requirements, setup, project preparation at launch, the AYON tools window, the products Unreal creates, publishes and loads, rendering with Movie Render Queue and Movie Render Graph, and where its settings are."
addon: unreal
addon_repo: ayon-unreal
addon_version: 0.4.1
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">1.10.0", core: ">=1.8.0"}
addon_compatible: {ayon_maya: ">=0.2.13", ayon_deadline: ">=0.7.6"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-unreal/tree/0.4.1
  - https://github.com/ynput/ayon-unreal/releases
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Unreal addon

<AddonInfo />

The Unreal addon connects [Unreal Engine](https://www.unrealengine.com/) to AYON, for layout, lighting and rendering artists who work on AYON tasks in Unreal. It prepares an Unreal project for each task at launch, and creates, publishes, loads and renders products from that project.

The editor side of the integration is the AYON Unreal plugin, which the addon builds or copies into the engine when needed. The addon holds the Python code.

## Requirements

- The <Icon name="unreal" /> Unreal Engine versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up). The integration supports Unreal 4.26 and newer.
- The AYON plugin for Unreal in each engine: the [AYON Pipeline Integration](https://www.unrealengine.com/marketplace/en-US/product/ayon-pipeline-integration) plugin from Fab, or the one that ships with the addon, which the first launch builds when the engine has none. Building it needs the C++ build tools of Unreal and write access to the engine folder, see [Launch and project preparation](pipeline.md#launch-and-project-preparation).
- Movie Render Graph presets need Unreal 5.4 or newer.
- Farm rendering needs the [Deadline addon](../../farm-managers/deadline/index.md) 0.7.6 or newer, and Deadline's own `UnrealEngine5` plug-in on the farm.

## Features

- **Project preparation**: an Unreal project per task, created, copied from a studio project or required to exist, with the AYON plugin built or installed, see [Launch and project preparation](pipeline.md#launch-and-project-preparation).
- **AYON tools window**: the pipeline tools, context switching, rendering and sequence building from the editor, see [AYON tools](pipeline.md#ayon-tools).
- **Supported products**: cameras, layouts, renders, static meshes, `.uasset` and `.umap` files, see [Products](pipeline.md#products).
- **Load and update assets**: meshes, animation, cameras, layouts, textures, Yeti caches and Unreal assets, updated in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](pipeline.md#loading).
- **Rendering**: level sequences rendered locally or on the farm with Movie Render Queue or Movie Render Graph presets, see [Rendering](pipeline.md#rendering).
- **Sequence hierarchy**: maps and level sequences built from the folder hierarchy of the project, see [AYON tools](pipeline.md#ayon-tools).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Unreal Engine versions are listed in `ayon+settings://applications/applications/unreal`, and add missing ones as variants named after the engine version, such as `5-4`, with their executables; any other name stops the launch with an error. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Make the AYON plugin available to the engines: install it from Fab, point `AYON_BUILT_UNREAL_PLUGIN` to a compiled plugin for a studio-wide setup, or let the first launch build it, see [Launch and project preparation](pipeline.md#launch-and-project-preparation).
4. Choose how task projects are made in the [Project setup](settings.md#project-setup) settings, for example from a studio template project, or not at all when Perforce provides them.
5. Check that the anatomy of each project has the `unrealuasset` publish template in **Anatomy > Templates > Publish**, which keeps the original names of published `.uasset` and `.umap` files so that they load back into Unreal. The default anatomy has it; for a project without it, add it with the directory `{root[work]}/{project[name]}/{hierarchy}/{folder[name]}/publish/{product[type]}/{product[name]}/{@version}` and the file `{originalBasename}.{ext}`. The Core [Template name profiles](../../essentials/core/settings.md#publish-tool) assign it to the `uasset` and `umap` products of Unreal by default.
6. For rendering, add render presets (Movie Render Queue configurations or Movie Render Graphs) to the Unreal project, and for the farm, set up the [Deadline addon](../../farm-managers/deadline/index.md).

### Installing the Qt binding by hand

1. Find Unreal's Python: `Engine/Binaries/ThirdParty/Python3` in the Unreal installation folder, then `Win64/python.exe` on Windows, `Linux/bin/python3` on Linux and `Mac/bin/python3` on macOS.
2. Choose the binding: PySide6 for Unreal 5.4 and newer (Python 3.11), PySide2 for older engines.
3. From a terminal that can write to the Unreal installation folder (on Windows, run it as administrator), change to the folder of that Python and install the binding:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Unreal folder>\Engine\Binaries\ThirdParty\Python3\Win64"
python.exe -m pip install --ignore-installed PySide6 --target Lib
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<Unreal folder>/Engine/Binaries/ThirdParty/Python3/Linux/bin"
./python3 -m pip install --ignore-installed PySide6
```

On macOS, the folder is `Python3/Mac/bin`.

</TabItem>
</Tabs>

## Pipeline

How AYON works in Unreal, from project preparation and the AYON tools to publishing, loading and rendering, is described on [Unreal pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://unreal" scope="studio project" />

The settings cover color management, the PySide install at launch, import options of the loaders, render setup, project creation and the creators. All are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Farm](../../../pipeline/farm.md)
- [Perforce addon](../../pipeline-features/perforce/index.md)
- [Product types](../../../pipeline/product-types.md)
