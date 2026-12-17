---
title: Substance Designer addon
icon: substance-designer
sidebar_label: Overview
description: "The AYON integration for Substance Designer: requirements, setup, the AYON menu, project templates, texture set and SBSAR publishing, texture loading, and where its settings are."
addon: substancedesigner
addon_repo: ayon-substance-designer
addon_version: 0.2.1
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-substance-designer/tree/0.2.1
  - https://github.com/ynput/ayon-substance-designer/releases
---

# Substance Designer addon

<AddonInfo />

The Substance Designer addon connects [Substance 3D Designer](https://www.adobe.com/products/substance3d/apps/designer.html) to AYON, for texture and material artists who work on AYON tasks in Substance Designer. It publishes the output maps of graphs as textures and packages as SBSAR files, and loads published textures as bitmap resources.

## Requirements

- The <Icon name="substance-designer" /> Substance Designer versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).

## Features

- **AYON menu**: the pipeline tools from Substance Designer's menu bar, see [AYON menu](pipeline.md#ayon-menu).
- **Project templates**: graphs built from Substance templates or studio `.sbs` files when Substance Designer starts without a workfile, see [Project templates](pipeline.md#project-templates).
- **Texture publishing**: the output maps of one or more graphs, each published as an image product, see [Publishing](pipeline.md#publishing).
- **SBSAR publishing**: the package exported as an `.sbsar` file, see [Products](pipeline.md#products).
- **Texture loading**: published textures imported as bitmap resources of the package, see [Loading](pipeline.md#loading).
- **Workfiles tool**: open, save and version up packages in their task context, see [Workfiles](pipeline.md#workfiles).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Substance Designer versions are listed in `ayon+settings://applications/applications/substancedesigner`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Optionally, set the graphs of new packages in the [Project creation](settings.md#project-creation) settings.

## Pipeline

How AYON works in Substance Designer, from the AYON menu and project templates to publishing and loading textures, is described on [Substance Designer pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://substancedesigner" scope="studio project" />

The settings cover color management, the graphs created from templates at startup and the defaults of the Textures and SBSAR creators. All are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Substance Painter addon](../substance-painter/index.md)
- [Publisher](../../../pipeline/publisher.md)
- [Loader](../../../pipeline/loader.md)
