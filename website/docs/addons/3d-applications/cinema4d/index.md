---
title: Cinema4D addon
icon: cinema4d
sidebar_label: Overview
description: "The AYON integration for Cinema 4D: requirements and setup, the products Cinema 4D can create, publish and load, render takes for the farm, color management, and where its settings are."
addon: cinema4d
addon_repo: ayon-cinema4d
addon_version: 0.2.2
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.8.2"}
addon_compatible: {deadline: ">=0.7.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-cinema4d/tree/0.2.2
  - https://github.com/ynput/ayon-cinema4d/releases
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Cinema4D addon

<AddonInfo />

The Cinema4D addon connects Maxon Cinema 4D to AYON, for artists who animate, light and render AYON tasks in Cinema 4D.

## Requirements

- The <Icon name="cinema4d" /> Cinema 4D versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- A `PySide6` or `PySide2` package that matches the Python version of the Cinema 4D release, available to Cinema 4D. The addon does not install it: its PySide launch hook is turned off in the code.
- The Redshift renderer for Redshift proxies, loading VDB files to Redshift, the default render settings and the colorspace values applied to Redshift.
- Render instances are always rendered on the farm, through the [Deadline addon](../../farm-managers/deadline/index.md).

## Features

- **AYON menu**: the pipeline tools and the task's frame range, resolution, colorspace and default render settings, one menu away, see [AYON menu](pipeline.md#ayon-menu).
- **Supported products**: cameras, point caches, Redshift proxies, reviews and renders, see [Products](pipeline.md#products).
- **Render takes**: one render instance per take, submitted to the farm, see [Render takes](pipeline.md#render-takes).
- **Load and update versions**: Alembic, Redshift proxies, VDB volumes and XRefs, updated in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfiles**: `.c4d` scenes opened, saved and versioned up in their task context, see [Workfiles](pipeline.md#workfiles).
- **Color management**: OCIO from the core addon and the render space, display and view of the project, see [Color management](pipeline.md#color-management).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Cinema 4D versions are listed in `ayon+settings://applications/applications/cinema4d`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Make a Qt binding available to Cinema 4D's Python, see [Installing the Qt binding by hand](#installing-the-qt-binding-by-hand).
4. For renders, set up the [Deadline addon](../../farm-managers/deadline/index.md), version 0.7.0 or newer.

### Installing the Qt binding by hand

1. Find the Python of Cinema 4D: `c4dpy` in the Cinema 4D installation folder, `c4dpy.exe` on Windows and `c4dpy.app/Contents/MacOS/c4dpy` on macOS.
2. Choose the binding: `PySide6`, or `PySide2` for an older release whose Python has no `PySide6`.
3. When `c4dpy` has no pip, download [get-pip.py](https://bootstrap.pypa.io/get-pip.py).
4. From a terminal that can write to the Cinema 4D installation folder (on Windows, run it as administrator; on macOS, use `sudo`), change to that folder, run `get-pip.py` when pip is missing, then install the binding:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Cinema 4D folder>"
c4dpy.exe "<download folder>\get-pip.py"
c4dpy.exe -m pip install --ignore-installed PySide6
```

</TabItem>
<TabItem value="macos" label="macOS">

```bash
cd "<Cinema 4D folder>"
sudo c4dpy.app/Contents/MacOS/c4dpy "<download folder>/get-pip.py"
sudo c4dpy.app/Contents/MacOS/c4dpy -m pip install --ignore-installed PySide6
```

</TabItem>
</Tabs>

## Pipeline

How AYON works in Cinema 4D, from the AYON menu to render takes, publishing, loading and color management, is described on [Cinema4D pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://cinema4d" scope="studio project" />

The Cinema4D settings cover color management, including the render space, display and view that **Reset Colorspace** applies, the creators and the publish plugins. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Deadline addon](../../farm-managers/deadline/index.md)
- [Product types](../../../pipeline/product-types.md)
