---
title: Marvelous Designer addon
icon: marvelous-designer
sidebar_label: Overview
description: "The AYON integration for Marvelous Designer: requirements and setup, what it adds to Marvelous Designer, and where its pipeline and settings pages are."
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

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Marvelous Designer addon

<AddonInfo />

The Marvelous Designer addon (addon name `marvelous_designer`) connects [Marvelous Designer](https://www.marvelousdesigner.com) to AYON, for artists who make garments and fabrics on AYON tasks. It publishes garments as geometry and fabrics as `.zfab` presets, and loads avatars, animated caches and fabrics.

## Requirements

- The <Icon name="marvelous-designer" /> Marvelous Designer and <Icon name="clo" /> CLO 3D versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- PySide6 for the Python of Marvelous Designer. The launch installs it, see [Installing the Qt binding by hand](#installing-the-qt-binding-by-hand).

## Features

- **AYON menu**: the AYON tools in a dialog opened from the **ayon_plugins** plugin of Marvelous Designer, see [AYON menu](pipeline.md#ayon-menu).
- **Supported products**: garments as static or animated geometry, fabric presets and the workfile, see [Products](pipeline.md#products).
- **Publishing**: garments as Alembic, OBJ and FBX, fabrics as `.zfab`, see [Publishing](pipeline.md#publishing).
- **Loading**: avatars, animated caches and fabrics, tracked in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](pipeline.md#loading).
- **Prepared launch**: the launch installs PySide6, registers the **ayon_plugins** plugin and opens a workfile, see [Workfiles](pipeline.md#workfiles).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Marvelous Designer and CLO 3D versions are listed in `ayon+settings://applications/applications/marvelousdesigner` and `ayon+settings://applications/applications/clo`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Set the **Qt Binding Directory** and **Plugins Directory** of the Marvelous Designer installation in the [Prelaunch settings](settings.md#prelaunch-settings).

### Installing the Qt binding by hand

The launch downloads PySide6 6.10.1 from PyPI into the [Qt Binding Directory](settings.md#prelaunch-settings) when it is not there yet, so the first launch needs internet access.

1. Find the `site-packages` folder of the Python of Marvelous Designer, the folder set as **Qt Binding Directory**, such as `C:\Users\Public\Documents\MarvelousDesigner\Configuration\python311\Lib\site-packages` on Windows.
2. Choose the binding: PySide6 6.10.1, the version the launch installs. The packages work with any Python 3.9 or newer, so the command runs with a Python installed on the workstation, not the one of Marvelous Designer.
3. From a terminal that can write to that folder, change to it and install the binding into it:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Qt Binding Directory>"
python -m pip install --ignore-installed PySide6==6.10.1 --target .
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<Qt Binding Directory>"
python3 -m pip install --ignore-installed PySide6==6.10.1 --target .
```

</TabItem>
</Tabs>

On a workstation without internet access, copy the binding from a machine where it is installed into the Qt Binding Directory instead. The launch skips the packages that are already there.

## Pipeline

How AYON works in Marvelous Designer, from the ayon_plugins tools dialog to publishing garments and fabrics, loading and workfiles, is described on [Marvelous Designer pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://marvelous_designer" scope="studio project" />

The settings are studio settings with project overrides. They cover the folders the launch uses, the product types of the creators, the switches of the extractors and the scale of the point cache loader; see the [settings page](settings.md).

## Related

- [Marvelous Designer pipeline](pipeline.md)
- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
