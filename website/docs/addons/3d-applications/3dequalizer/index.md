---
title: 3DEqualizer addon
icon: 3dequalizer
sidebar_label: Overview
description: "The AYON integration for 3DEqualizer: requirements and setup, the match move and lens distortion products it publishes for Maya and Nuke, loading plates and models, and where its settings are."
addon: equalizer
addon_repo: ayon-equalizer
addon_version: 0.2.3
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">1.3.0", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-equalizer/tree/0.2.3
  - https://github.com/ynput/ayon-equalizer/releases
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 3DEqualizer addon

<AddonInfo />

The 3DEqualizer addon (addon name `equalizer`) connects 3DEqualizer (3DE) to AYON, for matchmove artists who track AYON plates in 3DE and hand the cameras and lens distortion to Maya and Nuke.

## Requirements

- The <Icon name="3dequalizer" /> 3DEqualizer versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- PySide2 or PySide6 in 3DE's Python. A launch hook installs it when it is missing, see [AYON menu](pipeline.md#ayon-menu).

## Features

- **AYON menu**: the AYON tools in the 3DE main window, see [AYON menu](pipeline.md#ayon-menu).
- **Match move products**: tracked cameras and models exported as scripts for Maya and Nuke, see [Products](pipeline.md#products).
- **Lens distortion for Nuke**: the lens distortion of the current camera as a Nuke node, see [Publishing](pipeline.md#publishing).
- **Load plates and models**: image sequences as sequence cameras and OBJ models into point groups, with version updates in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfiles**: 3DE projects (`.3de`) opened and saved in their task context, see [Workfiles](pipeline.md#workfiles).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the 3DEqualizer versions are listed in `ayon+settings://applications/applications/equalizer`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. When 3DE is installed where its Python can't be written to, such as a network drive, install PySide2 or PySide6 into 3DE's Python by hand, see [Troubleshooting](pipeline.md#troubleshooting).

### Installing the Qt binding by hand

1. Find the Python of 3DE: the folder `sys_data/py3<N>_inst` in the 3DE installation folder, where `<N>` is the minor Python version, such as `py311_inst` for Python 3.11. It holds `python.exe` on Windows, and `python` or `python3.<N>m` on Linux and macOS.
2. Choose the binding: PySide2 for Python 3.10 and older, PySide6 for Python 3.11 and newer.
3. From a terminal that can write to the 3DE installation folder (on Windows, run it as administrator), change to the folder of that Python and install the binding. `--ignore-installed` puts the binding into the site-packages of 3DE, as the launch hook does:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<3DE folder>\sys_data\py3<N>_inst"
python.exe -m pip install --ignore-installed PySide6
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<3DE folder>/sys_data/py3<N>_inst"
./python -m pip install --ignore-installed PySide6
```

</TabItem>
</Tabs>

When the command fails with `No module named pip`, run the same Python with `-m ensurepip` first, then install again.

## Pipeline

How AYON works in 3DEqualizer, from the AYON menu to publishing, loading and workfiles, is described on [3DEqualizer pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://equalizer" scope="studio project" />

The 3DEqualizer settings set how often 3DE hands control to the AYON tools and configure the creators. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Maya addon](../maya/index.md)
- [Nuke addon](../../compositing-editorial-applications/nuke/index.md)
- [Product types](../../../pipeline/product-types.md)
