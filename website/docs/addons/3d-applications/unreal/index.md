---
title: Unreal addon
icon: unreal
sidebar_label: Overview
description: "The AYON integration for Unreal Engine: requirements, setup, project preparation at launch, the AYON tools window, the products Unreal creates, publishes and loads, rendering with Movie Render Queue and Movie Render Graph, and where its settings are."
addon: unreal
addon_repo: ayon-unreal
addon_version: 0.4.1
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">1.10.0", core: ">=1.8.0"}
addon_compatible: {ayon_maya: ">=0.2.13", ayon_deadline: ">=0.7.6"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-unreal/tree/0.4.1
  - https://github.com/ynput/ayon-unreal/releases
---

# Unreal addon

<AddonInfo />

The Unreal addon connects [Unreal Engine](https://www.unrealengine.com/) to AYON, for layout, lighting and rendering artists who work on AYON tasks in Unreal. It prepares an Unreal project for each task at launch, and creates, publishes, loads and renders products from that project.

The editor side of the integration is the AYON Unreal plugin, which the addon builds or copies into the engine when needed. The addon holds the Python code.

## Requirements

- Applications: <Icon name="unreal" /> Unreal Engine, as the `unreal` host of the [Applications addon](../../essentials/applications/index.md). The variants must be named after the engine version, such as `5-3` or `5-4`; any other name stops the launch with an error. The integration supports Unreal 4.26 and newer.
- Movie Render Graph presets need Unreal 5.4 or newer.
- Farm rendering needs the [Deadline addon](../../farm-managers/deadline/index.md) 0.7.6 or newer, and the AYON Unreal plugin for Deadline on the farm.

## Features

- **Project preparation**: an Unreal project per task, created, copied from a studio project or required to exist, with the AYON plugin built or installed, see [Launch and project preparation](pipeline.md#launch-and-project-preparation).
- **AYON tools window**: the pipeline tools, context switching, rendering and sequence building from the editor, see [AYON tools](pipeline.md#ayon-tools).
- **Supported products**: cameras, layouts, renders, static meshes, `.uasset` and `.umap` files, see [Products](pipeline.md#products).
- **Load and update assets**: meshes, animation, cameras, layouts, textures, Yeti caches and Unreal assets, updated in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](pipeline.md#loading).
- **Rendering**: level sequences rendered locally or on the farm with Movie Render Queue or Movie Render Graph presets, see [Rendering](pipeline.md#rendering).
- **Sequence hierarchy**: maps and level sequences built from the folder hierarchy of the project, see [AYON tools](pipeline.md#ayon-tools).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the Unreal variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, with variant names such as `5-4`, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Choose how task projects are made in the [Project setup](settings.md#project-setup) settings, for example from a studio template project, or not at all when Perforce provides them.
4. For rendering, add render presets (Movie Render Queue configurations or Movie Render Graphs) to the Unreal project, and for the farm, set up the [Deadline addon](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in Unreal, from project preparation and the AYON tools to publishing, loading and rendering, is described on [Unreal pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://unreal" scope="studio project" />

The settings cover color management, the PySide install at launch, import options of the loaders, render setup, project creation and the creators. All are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Farm](../../../pipeline/farm.md)
- [Perforce addon](../../pipeline-features/perforce/index.md)
- [Product types](../../../pipeline/product-types.md)
