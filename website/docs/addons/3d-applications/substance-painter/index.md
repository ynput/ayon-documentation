---
title: Substance Painter addon
icon: substance-painter
sidebar_label: Overview
description: "The AYON integration for Substance Painter: requirements, setup, the AYON menu, loading the project mesh, publishing texture sets, shelves, color management, and where its settings are."
addon: substancepainter
addon_repo: ayon-substance-painter
addon_version: 0.3.6
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-substance-painter/tree/0.3.6
  - https://github.com/ynput/ayon-substance-painter/releases
---

# Substance Painter addon

<AddonInfo />

The Substance Painter addon connects [Substance 3D Painter](https://www.adobe.com/products/substance3d/apps/painter.html) to AYON, for texture artists who work on AYON tasks in Substance Painter. It loads published meshes as the project mesh and publishes texture sets as image products.

## Requirements

- The <Icon name="substance-painter" /> Substance Painter versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- The [3rd party binaries addon](../../essentials/3rd-party-binaries/index.md): OpenImageIO's `maketx`, for the optional **Extract TX** plugin.

## Features

- **AYON menu**: the pipeline tools from Substance Painter's menu bar, see [AYON menu](pipeline.md#ayon-menu).
- **Project mesh**: a published mesh loaded as the mesh of a new or open project, with project templates, see [Loading](pipeline.md#loading).
- **Texture publishing**: the texture sets of a project exported with an output template, each map published as an image product, with UDIM support, see [Publishing](pipeline.md#publishing).
- **TX textures**: an extra `tx` representation for renderers, see [Extract TX](pipeline.md#extract-tx).
- **Shelves**: studio resource folders added as shelves at startup, see [Shelves](pipeline.md#shelves).
- **Workfiles tool**: open, save and version up projects in their task context, see [Workfiles](pipeline.md#workfiles).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Substance Painter versions are listed in `ayon+settings://applications/applications/substancepainter`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Optionally, set the project templates of the [Load Mesh](settings.md#load-mesh) settings and the studio [Shelves](settings.md#shelves).

## Pipeline

How AYON works in Substance Painter, from the AYON menu and the project mesh to publishing texture sets, is described on [Substance Painter pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://substancepainter" scope="studio project" />

The settings cover color management, shelves, the Workfile and Textures creators, the project templates of the mesh loader and the Extract TX plugin. All are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Substance Designer addon](../substance-designer/index.md)
- [Publisher](../../../pipeline/publisher.md)
- [Loader](../../../pipeline/loader.md)
