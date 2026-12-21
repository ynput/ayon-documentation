---
title: Blender addon
icon: blender
sidebar_label: Overview
description: "The AYON integration for Blender: requirements and setup, the products Blender can create, publish and load, render setup, workfile color management and templates, and where its settings are."
addon: blender
addon_repo: ayon-blender
addon_version: 1.1.13
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.9.9"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-blender/tree/1.1.13
  - https://github.com/ynput/ayon-blender/releases
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Blender addon

<AddonInfo />

The Blender addon connects [Blender](https://www.blender.org/) to AYON, for artists who model, rig, animate, light and render AYON tasks in Blender.

## Requirements

- The <Icon name="blender" /> Blender versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- Blender 4 or 5. A few options depend on the version: the Composite output of a render setup exists only up to Blender 4, and the blend file working space only from Blender 5.0.
- A Qt binding in Blender's Python. A launch hook installs PySide when it is missing, see [AYON menu](pipeline.md#ayon-menu).

## Features

- **AYON menu**: the pipeline tools and the task's frame range, resolution and unit scale, one menu away, see [AYON menu](pipeline.md#ayon-menu).
- **Supported products**: models, rigs, actions, animation, cameras, layouts, looks, point caches, Blender scenes, USD, reviews and renders, see [Products](pipeline.md#products).
- **Render setup**: compositor File Output nodes and AOVs from the project settings, rendered locally or on the farm, see [Render setup](pipeline.md#render-setup).
- **Load, link and lock versions**: `.blend` data appended or linked, and Alembic, FBX, USD, images and audio loaded, updated, switched or locked in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfiles**: scenes opened and saved in their task context, with a prompt to update the scene when saved into another task, see [Workfiles](pipeline.md#workfiles).
- **Workfile templates**: new scenes built from templates, see [Templated workfile build](pipeline.md#templated-workfile-build).
- **Color management**: OCIO from the core addon, and the scene's display, view and working space from the project, see [Color management](pipeline.md#color-management).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Blender versions are listed in `ayon+settings://applications/applications/blender`, and add missing ones as variants with their executables. The definition comes with the environment variables the application needs: keep them in added variants, and change them for a custom setup. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. For farm rendering, set up a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).

:::tip Adding a Blender version
Blender versions are variants of the Blender definition in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, at `ayon+settings://applications/applications/blender/variants`. A variant added by hand misses what the default variants have, so copy an existing variant instead of starting from an empty one, set its name, label and executables, and check:

- **Arguments**: `--python-use-system-env`. The [Hooks](settings.md#hooks) setting adds it at launch when it is missing; with the hook off, put it in the arguments of each platform.
- **Environment**: for Blender 4.4 and newer, `"AYON_BLENDER_USE_SYSTEM_PATH": "1"`, as in the default 4.4 and 5.0 variants. The addon then registers its startup scripts through `BLENDER_SYSTEM_SCRIPTS`, which works from Blender 4.4, instead of replacing `BLENDER_USER_SCRIPTS`.
- **Redirect output to Process Monitor**: when on, the output goes to the [Process Monitor](../../../pipeline/pipeline-tools.md#process-monitor) and not to Blender's system console. Turn it off on the variant to keep the logs in Blender.
:::

### Installing the Qt binding by hand

1. Find Blender's Python: `<version>/python/bin` in the Blender installation folder, where `<version>` is the Blender version, such as `4.5`. It holds `python.exe` on Windows, and `python3.<N>` on Linux and macOS. In Blender, `import sys; print(sys.executable)` in the Python console shows the path too.
2. Choose the binding: PySide6 for Blender 4 and newer (the launch hook installs version 6.10.2), PySide2 for Blender 3.
3. From a terminal that can write to the Blender installation folder (on Windows, run it as administrator), change to the folder of that Python and install the binding:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Blender folder>\<version>\python\bin"
python.exe -m pip install --ignore-installed PySide6==6.10.2 --target "..\lib\site-packages"
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<Blender folder>/<version>/python/bin"
./python3.<N> -m pip install --ignore-installed PySide6==6.10.2
```

</TabItem>
</Tabs>

When the command fails with `No module named pip`, run the same Python with `-m ensurepip` first, then install again. Some Linux builds of Blender use the system Python; then install the binding into that Python.

## Pipeline

How AYON works in Blender, from the AYON menu to publishing, loading, workfiles and color management, is described on [Blender pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://blender" scope="studio project" />

The Blender settings cover the scene setup at launch (unit scale, resolution, frame range, handles), the launch hooks, color management, the render setup, the creators, loaders and publish plugins, and workfile templates. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Deadline addon](../../farm-managers/deadline/index.md)
- [Product types](../../../pipeline/product-types.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
