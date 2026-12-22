---
title: Motionbuilder addon
icon: motionbuilder
sidebar_label: Overview
description: "The AYON integration for Autodesk MotionBuilder: requirements and setup, the AYON menu, FBX workfiles, the animation product it creates and publishes, the FBX loader, troubleshooting, and where its settings are."
addon: motionbuilder
addon_repo: ayon-motionbuilder
addon_version: 0.2.2
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">0.3.2"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-motionbuilder/tree/0.2.2
  - https://github.com/ynput/ayon-motionbuilder/releases
---

# Motionbuilder addon

<AddonInfo />

The Motionbuilder addon connects [Autodesk MotionBuilder](https://www.autodesk.com/products/motionbuilder) to AYON, for animators who work on AYON tasks in MotionBuilder. It publishes animation as FBX and loads FBX models, rigs, animation and cameras.

## Requirements

- The <Icon name="motionbuilder" /> MotionBuilder versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up). The addon was developed with MotionBuilder 2024 and 2025.

## Features

- **AYON menu**: the AYON tools in MotionBuilder's menu bar, see [AYON menu](pipeline.md#ayon-menu).
- **FBX workfiles**: scenes opened and saved as `.fbx` in their task context, see [Workfiles](pipeline.md#workfiles).
- **Animation publishing**: animation published as FBX, optionally only the selected models, see [Products](pipeline.md#products) and [Publishing](pipeline.md#publishing).
- **Load and update**: FBX products appended under their own namespace and updated in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](pipeline.md#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the MotionBuilder versions are listed in `ayon+settings://applications/applications/motionbuilder`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).

## Pipeline

How AYON works in MotionBuilder, from the AYON menu to publishing animation, loading FBX products and workfiles, is described on [Motionbuilder pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://motionbuilder" scope="studio project" />

The settings are studio settings with project overrides, and only hold the product type items of the Animation creator; the publish behavior shared with other hosts is set in the core addon. See the [settings page](settings.md).

## Related

- [Motionbuilder pipeline](pipeline.md)
- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
