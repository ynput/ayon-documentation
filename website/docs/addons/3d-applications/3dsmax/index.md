---
title: 3ds Max addon
icon: 3dsmax
sidebar_label: Overview
description: "The AYON integration for Autodesk 3ds Max: requirements and setup, the products 3ds Max can create, publish and load, including tyFlow caches, Redshift proxies and renders, workfile templates, and where its settings are."
addon: max
addon_repo: ayon-3dsmax
addon_version: 0.5.4
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.9.9"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-3dsmax/tree/0.5.4
  - https://github.com/ynput/ayon-3dsmax/releases
---

# 3ds Max addon

<AddonInfo />

The 3ds Max addon (addon name `max`) connects Autodesk 3ds Max to AYON, for artists who model, animate, simulate and render AYON tasks in 3ds Max. It adds an AYON menu to 3ds Max and the plugins that create, publish and load products, including tyFlow caches, Redshift proxies and renders.

## Requirements

- 3ds Max as the `adsk_3dsmax` application group of the [Applications addon](../../essentials/applications/index.md); the host name is `max`.
- tyFlow, Redshift and Ornatrix for the products and loaders that use them; they are third-party plugins of 3ds Max.
- Farm rendering needs a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md), which submits the render.

## Features

- **AYON menu**: the pipeline tools and the task's resolution, frame range, colorspace and unit scale, one menu away, see [AYON menu](pipeline.md#ayon-menu).
- **Supported products**: cameras, models, point caches, Max scenes, material libraries, tyFlow caches and point clouds, Redshift proxies, render presets, reviews and renders, see [Products](pipeline.md#products).
- **Renders**: local or farm renders with the passes of V-Ray, Redshift and the 3ds Max standard renderers, see [Publishing](pipeline.md#publishing).
- **Load and lock versions**: Alembic, FBX, OBJ, USD, VDB and native products, updated, switched or locked in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfiles**: scenes opened and saved in their task context, with a prompt to update the scene when saved into another task, see [Workfiles](pipeline.md#workfiles).
- **Workfile templates**: new scenes built from templates, see [Templated workfile build](pipeline.md#templated-workfile-build).
- **Scene setup and color management**: unit scale, auto key frame, the 3ds Max project folder and OCIO, see [Scene setup](pipeline.md#scene-setup) and [Color management](pipeline.md#color-management).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the 3ds Max variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. For farm rendering, set up a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in 3ds Max, from the AYON menu to publishing, loading, workfiles and color management, is described on [3ds Max pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://max" scope="studio project" />

The 3ds Max settings cover the scene setup (unit scale, auto key, the 3ds Max project folder), color management, workfile templates, render and review defaults, the creators and the publish plugins. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Deadline addon](../../farm-managers/deadline/index.md)
- [Product types](../../../pipeline/product-types.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
