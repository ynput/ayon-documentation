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

# Blender addon

<AddonInfo />

The Blender addon connects [Blender](https://www.blender.org/) to AYON, for artists who model, rig, animate, light and render AYON tasks in Blender.

## Requirements

- Blender as the `blender` host of the [Applications addon](../../essentials/applications/index.md).
- Blender 4 or 5. A few options depend on the version: the Composite output of a render setup exists only up to Blender 4, and the blend file working space only from Blender 5.0.
- A Qt binding in Blender's Python. A launch hook installs PySide when it is missing, see [Launch hooks](pipeline.md#launch-hooks).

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
2. Set the Blender variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. For farm rendering, set up a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in Blender, from the AYON menu to publishing, loading, workfiles and color management, is described on [Blender pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://blender" scope="studio project" />

The Blender settings cover the scene setup at launch (unit scale, resolution, frame range, handles), the launch hooks, color management, the render setup, the creators, loaders and publish plugins, and workfile templates. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Deadline addon](../../farm-managers/deadline/index.md)
- [Product types](../../../pipeline/product-types.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
