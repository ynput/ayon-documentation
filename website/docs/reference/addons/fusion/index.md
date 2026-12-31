---
title: Fusion addon
icon: fusion
sidebar_label: Overview
description: "The AYON integration for Blackmagic Fusion: requirements, the AYON menu window, Saver based render and image products, render targets and validators, loading, the Fusion profile, and where its settings are."
addon: fusion
addon_repo: ayon-fusion
addon_category: compositing-editorial-applications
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

- <Icon name="fusion" /> Fusion, added in the [Applications addon](../applications/index.md). The addon supports Fusion 9 or newer.
- A Python 3 install on each workstation, of a version the Fusion version supports, for Fusion's scripting and the AYON tools.
- Farm rendering needs a farm manager addon, such as [Deadline](../deadline/index.md).

## Features

- **AYON menu**: the pipeline tools and the task's frame range and resolution, in a window inside Fusion, see [AYON menu](pipeline.md#ayon-menu).
- **Render from Savers**: Saver tools published as image sequences or single images, rendered locally, from existing frames or on the farm, see [Creating products](pipeline.md#creating-products).
- **Validators**: checks of Savers, frame ranges and resolution, most with a repair action, see [Validators](pipeline.md#validators).
- **Load products**: image sequences, Alembic, FBX and USD files and published compositions, see [Loading](pipeline.md#loading).
- **Managed Fusion profile**: a local Fusion profile and AYON MasterPrefs for AYON launches, see [Fusion profile](pipeline.md#fusion-profile).

## Pipeline

How AYON works in Fusion, from the AYON menu to Saver products, publishing, loading and the launch hooks, is described on [Fusion pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://fusion" scope="studio project" />

The Fusion settings cover color management, the local Fusion profile, the launch hooks, the Saver creators and local rendering. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Resolve addon](../resolve/index.md)
- [Nuke addon](../nuke/index.md)
