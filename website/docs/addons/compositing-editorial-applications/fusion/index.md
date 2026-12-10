---
title: Fusion addon
icon: fusion
sidebar_label: Overview
description: "The AYON integration for Blackmagic Fusion: requirements, the AYON menu window, Saver based render and image products, render targets and validators, loading, the Fusion profile, and where its settings are."
addon: fusion
addon_repo: ayon-fusion
addon_version: 0.4.4
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-fusion/tree/0.4.4
  - https://github.com/ynput/ayon-fusion/releases
---

# Fusion addon

<AddonInfo />

The Fusion addon connects Blackmagic Fusion to AYON, for compositors who work on AYON tasks in Fusion compositions (`.comp`). It adds an AYON menu window to Fusion, turns Saver tools into `render` and `image` products, and loads images, meshes, USD files and compositions.

## Requirements

- The <Icon name="fusion" /> Fusion versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up). The addon supports Fusion 9 or newer.
- A Python 3 install on each workstation, of a version the Fusion version supports, for Fusion's scripting and the AYON tools, see [Setting up](#setting-up).
- Farm rendering needs a farm manager addon, such as [Deadline](../../farm-managers/deadline/index.md).

## Features

- **AYON menu**: the pipeline tools and the task's frame range and resolution, in a window inside Fusion, see [AYON menu](pipeline.md#ayon-menu).
- **Render from Savers**: Saver tools published as image sequences or single images, rendered locally, from existing frames or on the farm, see [Creating products](pipeline.md#creating-products).
- **Validators**: checks of Savers, frame ranges and resolution, most with a repair action, see [Validators](pipeline.md#validators).
- **Load products**: image sequences, Alembic, FBX and USD files and published compositions, see [Loading](pipeline.md#loading).
- **Managed Fusion profile**: a local Fusion profile and AYON MasterPrefs for AYON launches, see [Fusion profile](pipeline.md#fusion-profile).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Fusion versions are listed in `ayon+settings://applications/applications/fusion`, and add missing ones as variants with their executables. The defaults list Fusion 17 to 20, each variant named after its version number, such as `19`: the addon reads the Fusion version from that number, not from the installed Fusion, so name added variants the same way. A variant name without a number counts as Fusion 18 or newer. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Point the Python 3 home of each Fusion version to the Python 3 install, in the environment of the application or the variant. The launch reads a different variable by version:
   - Fusion 18 and newer: `FUSION_PYTHON3_HOME`. The application environment sets it by default to a Python 3.9 install, `{LOCALAPPDATA}/Programs/Python/Python39` on Windows, `~/Library/Python/3.9/bin` on macOS and `/opt/Python/3.9/bin` on Linux; change it when Python is installed elsewhere.
   - Fusion 16 and 17: `FUSION16_PYTHON36_HOME`, to a Python 3.6 install. The defaults don't set it, so add it to the environment of these variants.
   - Fusion 9: `FUSION_PYTHON36_HOME`, to a Python 3.6 install.
4. For farm rendering, set up a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in Fusion, from the AYON menu to Saver products, publishing, loading and the launch hooks, is described on [Fusion pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://fusion" scope="studio project" />

The Fusion settings cover color management, the local Fusion profile, the launch hooks, the Saver creators and local rendering. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Resolve addon](../resolve/index.md)
- [Nuke addon](../nuke/index.md)
