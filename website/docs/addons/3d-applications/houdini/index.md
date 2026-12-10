---
title: Houdini addon
icon: houdini
sidebar_label: Overview
description: "The AYON integration for SideFX Houdini: requirements and setup, the ROP-based products Houdini can create, publish and load, renders and AOV products, USD and the loader HDAs, workfiles and their license extension, and where its settings are."
addon: houdini
addon_repo: ayon-houdini
addon_version: 0.10.12
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.9.9"}
addon_compatible: {deadline: ">=0.7.6"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-houdini/tree/0.10.12
  - https://github.com/ynput/ayon-houdini/releases
---

# Houdini addon

<AddonInfo />

The Houdini addon connects [Houdini](https://www.sidefx.com/products/houdini/) to AYON, for FX, lighting, layout and lookdev artists who work on AYON tasks in Houdini, from SOP caches to USD in Solaris and renders on the farm.

## Requirements

- The <Icon name="houdini" /> Houdini versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- Houdini 19.5 or newer. The Copernicus creator and loader, and the Flipbook node type of the Review creator, need Houdini 20.5 or newer.
- The Arnold, Redshift and V-Ray creators need their renderer, and the PRT point cloud creator needs the `PRT_ROPDriver` node.
- An Apprentice license can't export Alembic and scrambles USD files, so publishing those products needs another license, see [Validators](pipeline.md#validators).
- Farm rendering and caching need the [Deadline addon](../../farm-managers/deadline/index.md), version 0.7.6 or newer.

## Features

- **AYON menu and integration points**: the pipeline tools, the TAB menu creators, node and parameter context menus, shelves and USD output processors, see [Menus and integration points](pipeline.md#menus).
- **ROP-based products**: caches, models, cameras, digital assets, reviews, renders and USD layers, each made from a ROP node, see [Products](pipeline.md#products).
- **Renders and AOVs**: Arnold, Karma, Mantra, Redshift, V-Ray and USD Render ROPs, rendered locally or on the farm and published as one product per AOV, see [Render products and AOV names](pipeline.md#render-products-and-aov-names).
- **USD in Solaris**: USD assets, looks, assemblies, Component Builder output and value clips, see [Products](pipeline.md#products) and [Loading](pipeline.md#loading).
- **Loader HDAs**: nodes that pick an AYON product, version and representation inside a network, see [Loader HDAs](pipeline.md#loader-hdas).
- **Workfiles**: scenes opened and saved in their task context with the extension of the Houdini license, see [Workfiles](pipeline.md#workfiles).
- **Workfile templates**: new scenes built from templates, see [Templated workfile build](pipeline.md#templated-workfile-build).
- **Houdini variables and color management**: `$JOB` and other variables per task, and OCIO displays and views from the project, see [Scene setup](pipeline.md#scene-setup) and [Color management](pipeline.md#color-management).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Houdini versions are listed in `ayon+settings://applications/applications/houdini`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. For farm rendering and caching, set up the [Deadline addon](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in Houdini, from the AYON menu to publishing, renders, USD, loading, workfiles and color management, is described on [Houdini pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://houdini" scope="studio project" />

The Houdini settings cover the Houdini variables and general options, color management, shelves, the creators and the defaults of their ROPs, the publish plugins, the loaders and workfile templates. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Deadline addon](../../farm-managers/deadline/index.md)
- [Product types](../../../pipeline/product-types.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
