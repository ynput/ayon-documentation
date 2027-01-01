---
title: 3DEqualizer addon
icon: 3dequalizer
sidebar_label: Overview
description: "The AYON integration for 3DEqualizer: requirements, the match move and lens distortion products it publishes for Maya and Nuke, loading plates and models, and where its settings are."
addon: equalizer
addon_repo: ayon-equalizer
addon_category: 3d-applications
addon_version: 0.2.3
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">1.3.0", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-equalizer/tree/0.2.3
  - https://github.com/ynput/ayon-equalizer/releases
---

# 3DEqualizer addon

<AddonInfo />

The 3DEqualizer addon (addon name `equalizer`) connects 3DEqualizer (3DE) to AYON, for matchmove artists who track AYON plates in 3DE and hand the cameras and lens distortion to Maya and Nuke.

## Requirements

- <Icon name="3dequalizer" /> 3DEqualizer, added in the [Applications addon](../applications/index.md).
- PySide2 or PySide6 in 3DE's Python. A launch hook installs it when it is missing, see [AYON menu](pipeline.md#ayon-menu).

## Features

- **AYON menu**: the AYON tools in the 3DE main window, see [AYON menu](pipeline.md#ayon-menu).
- **Match move products**: tracked cameras and models exported as scripts for Maya and Nuke, see [Products](pipeline.md#products).
- **Lens distortion for Nuke**: the lens distortion of the current camera as a Nuke node, see [Publishing](pipeline.md#publishing).
- **Load plates and models**: image sequences as sequence cameras and OBJ models into point groups, with version updates in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfiles**: 3DE projects (`.3de`) opened and saved in their task context, see [Workfiles](pipeline.md#workfiles).

## Pipeline

How AYON works in 3DEqualizer, from the AYON menu to publishing, loading and workfiles, is described on [3DEqualizer pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://equalizer" scope="studio project" />

The 3DEqualizer settings set how often 3DE hands control to the AYON tools and configure the creators. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Maya addon](../maya/index.md)
- [Nuke addon](../nuke/index.md)
- [Product types](../../pipeline/product-types.md)
