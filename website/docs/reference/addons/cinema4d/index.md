---
title: Cinema4D addon
icon: cinema4d
sidebar_label: Overview
description: "The AYON integration for Cinema 4D: requirements, the products Cinema 4D can create, publish and load, render takes for the farm, color management, and where its settings are."
addon: cinema4d
addon_repo: ayon-cinema4d
addon_category: 3d-applications
addon_version: 0.2.2
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.8.2"}
addon_compatible: {deadline: ">=0.7.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-cinema4d/tree/0.2.2
  - https://github.com/ynput/ayon-cinema4d/releases
---

# Cinema4D addon

<AddonInfo />

The Cinema4D addon connects Maxon Cinema 4D to AYON, for artists who animate, light and render AYON tasks in Cinema 4D.

## Requirements

- <Icon name="cinema4d" /> Cinema 4D, added in the [Applications addon](../applications/index.md).
- A `PySide6` or `PySide2` package that matches the Python version of the Cinema 4D release, available to Cinema 4D. The addon does not install it: its PySide launch hook is turned off in the code.
- The Redshift renderer for Redshift proxies, loading VDB files to Redshift, the default render settings and the colorspace values applied to Redshift.
- Render instances are always rendered on the farm, through the [Deadline addon](../deadline/index.md).

## Features

- **AYON menu**: the pipeline tools and the task's frame range, resolution, colorspace and default render settings, one menu away, see [AYON menu](pipeline.md#ayon-menu).
- **Supported products**: cameras, point caches, Redshift proxies, reviews and renders, see [Products](pipeline.md#products).
- **Render takes**: one render instance per take, submitted to the farm, see [Render takes](pipeline.md#render-takes).
- **Load and update versions**: Alembic, Redshift proxies, VDB volumes and XRefs, updated in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfiles**: `.c4d` scenes opened, saved and versioned up in their task context, see [Workfiles](pipeline.md#workfiles).
- **Color management**: OCIO from the core addon and the render space, display and view of the project, see [Color management](pipeline.md#color-management).

## Pipeline

How AYON works in Cinema 4D, from the AYON menu to render takes, publishing, loading and color management, is described on [Cinema4D pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://cinema4d" scope="studio project" />

The Cinema4D settings cover color management, including the render space, display and view that **Reset Colorspace** applies, the creators and the publish plugins. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Deadline addon](../deadline/index.md)
- [Product types](../../pipeline/product-types.md)
