---
title: SpeedTree addon
icon: speedtree
sidebar_label: Overview
description: "The AYON integration for SpeedTree: requirements (the SpeedTree Pipeline SDK v10) and setup, the floating AYON tools window, workfiles, the model product published as FBX and XML, workfile loading, and where its settings are."
addon: speedtree
addon_repo: ayon-speedtree
addon_version: 0.2.1
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-speedtree/tree/0.2.1
  - https://github.com/ynput/ayon-speedtree/releases
---

# SpeedTree addon

<AddonInfo />

The SpeedTree addon connects [SpeedTree](https://store.speedtree.com) to AYON, for artists who build vegetation on AYON tasks. SpeedTree has no menu API for AYON, so the addon starts SpeedTree through a launcher script that talks to it over the SpeedTree Pipeline SDK Python bindings, and shows the AYON tools in a separate floating window. It publishes models as FBX plus XML, and loads published workfiles.

:::caution SpeedTree Pipeline SDK v10
The current addon versions require the SpeedTree Pipeline SDK v10, which is no longer available from SpeedTree, so only studios that already have it can use them. Moving the addon to the SpeedTree command line, without the SDK, is on the roadmap.
:::

## Requirements

- The <Icon name="speedtree" /> SpeedTree versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- The SpeedTree Pipeline SDK version 10, with its Python bindings folder set in the [Pipeline SDK directory](settings.md#general) setting.

## Features

- **AYON menu**: the AYON tools in a floating window next to SpeedTree, see [AYON menu](pipeline.md#ayon-menu).
- **Workfiles**: `.spm` workfiles in their task context, started from a template when there is none, see [Workfiles](pipeline.md#workfiles).
- **Model publishing**: the scene published as FBX and XML, see [Products](pipeline.md#products) and [Publishing](pipeline.md#publishing).
- **Workfile loading**: a published workfile opened as the next version of the task's workfile, see [Loading](pipeline.md#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the SpeedTree versions are listed in `ayon+settings://applications/applications/speedtree`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Set the **Pipeline SDK directory** to the Python bindings folder of the SDK, and optionally a **Custom Template Path**, in the [General](settings.md#general) settings.

## Pipeline

How AYON works in SpeedTree, from the launch through the Pipeline SDK and the AYON tools window to publishing models, loading and workfiles, is described on [SpeedTree pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://speedtree" scope="studio project" />

The settings are studio settings with project overrides. They cover the Pipeline SDK directory, the custom workfile template and the product types of the Model creator; see the [settings page](settings.md).

## Related

- [SpeedTree pipeline](pipeline.md)
- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
