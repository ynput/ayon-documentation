---
title: Maya addon
icon: maya
sidebar_label: Overview
description: "The AYON integration for Autodesk Maya: requirements and setup, the AYON menu, the products Maya creates, publishes and loads, rendering and the supported renderers, the third-party plugins Yeti, XGen, Ornatrix and Multiverse, workfiles and workfile building, and where its settings are."
addon: maya
addon_repo: ayon-maya
addon_version: 0.6.16
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.9.9"}
addon_compatible: {deadline: ">=0.7.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-maya/tree/0.6.16
  - https://github.com/ynput/ayon-maya/releases
---

# Maya addon

<AddonInfo />

The Maya addon connects [Autodesk Maya](https://www.autodesk.com/products/maya) to AYON, for artists who model, rig, animate, light and render on AYON tasks in Maya. It covers look development, rigs, animation caches, rendering, USD, and the hair, fur and renderer plugins that Maya studios use.

## Requirements

- The <Icon name="maya" /> Maya versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up). The workspace launch hook also applies to the `mayapy` application group.
- For farm rendering and farm caches, a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).
- The **Open without references** workfile action needs Core 1.10.7 or newer.

## Features

- **AYON menu**: the pipeline tools, the Look Assigner, workfile building and the workfile attributes of the task, one menu away, see [AYON menu](pipeline.md#ayon-menu).
- **Supported products**: models, rigs, animation and point caches, cameras, looks, layouts, USD, reviews, Unreal meshes and more, see [Products](pipeline.md#products).
- **Validated publishing**: extractors per product and validators for scenes, models, rigs, animation, cameras and looks, see [Publishing](pipeline.md#publishing).
- **Rendering**: render layers of Render Setup rendered locally or on the farm, with the render settings of the project, for Arnold, V-Ray, Redshift, Renderman and Maya Hardware 2.0, see [Maya rendering and renderers](rendering.md).
- **Third-party plugins**: Yeti, XGen, Ornatrix and Multiverse products created, published and loaded, see [Maya third-party plugins](third-party-plugins.md).
- **Load and manage**: references, imports, GPU caches, USD proxies and image planes, updated, locked or reloaded in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](pipeline.md#loading).
- **Workfiles**: open, save and version up scenes in their task context, also with all references unloaded, see [Workfiles](pipeline.md#workfiles).
- **Workfile building**: new scenes built from profiles or from templates with placeholders, see [Workfile build](pipeline.md#workfile-build).
- **Scene setup**: units, frame handles, dirmap, explicit plugin loading, the Maya workspace and color management from the project, see [Scene setup](pipeline.md#scene-setup).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Maya versions are listed in `ayon+settings://applications/applications/maya`, and add missing ones as variants with their executables. The definition comes with the environment variables the application needs: keep them in added variants, and change them for a custom setup. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Set the render settings of the renderers the studio uses in the [Render settings](settings.md#render-settings).
4. For farm rendering, set up a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in Maya, from the AYON menu to products, publishing, loading, workfiles and scene setup, is described on [Maya pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://maya" scope="studio project" />

The settings are studio settings with project overrides. They cover the `cbId` workflow, explicit plugin loading, color management, scene units, dirmap, frame handles, the scripts menu, render settings, creators, publish plugins, loaders, workfile actions and workfile building; see the [settings page](settings.md).

## Related

- [Maya pipeline](pipeline.md)
- [Maya rendering and renderers](rendering.md)
- [Maya third-party plugins](third-party-plugins.md)
- [AYON menu](../../../pipeline/ayon-menu.md)
- [Look Assigner](../../../pipeline/look-assigner.md)
- [OpenUSD](../../../pipeline/openusd.md)
