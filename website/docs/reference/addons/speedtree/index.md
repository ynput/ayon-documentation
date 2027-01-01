---
title: SpeedTree addon
icon: speedtree
sidebar_label: Overview
description: "The AYON integration for SpeedTree, not released yet: requirements (the SpeedTree Pipeline SDK v10) and setup, the floating AYON tools window, workfiles, the model product published as FBX and XML, workfile loading, and where its settings are."
addon: speedtree
addon_repo: ayon-speedtree
addon_category: 3d-applications
addon_version: 0.2.1
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: [unreleased]
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-speedtree/tree/0.2.1
  - https://github.com/ynput/ayon-speedtree/releases
---

# SpeedTree addon

<AddonInfo />

The SpeedTree addon connects [SpeedTree](https://store.speedtree.com) to AYON, for artists who build vegetation on AYON tasks. SpeedTree has no menu API for AYON, so the addon starts SpeedTree through a launcher script that talks to it over the SpeedTree Pipeline SDK Python bindings, and shows the AYON tools in a separate floating window. It publishes models as FBX plus XML, and loads published workfiles.

:::note Unreleased
The addon is not in the AYON Market yet. This page describes version `0.2.1`, released on GitHub only.
:::

:::caution SpeedTree Pipeline SDK v10
The current addon versions require the SpeedTree Pipeline SDK v10, which is no longer available from SpeedTree, so only studios that already have it can use them.
:::

## Requirements

- <Icon name="speedtree" /> SpeedTree, added in the [Applications addon](../applications/index.md).
- Windows.
- The SpeedTree Pipeline SDK version 10, with its Python bindings folder set in the [Pipeline SDK directory](settings.md#general) setting.

## Features

- **AYON menu**: the AYON tools in a floating window next to SpeedTree, see [AYON menu](pipeline.md#ayon-menu).
- **Workfiles**: `.spm` workfiles in their task context, started from a template when there is none, see [Workfiles](pipeline.md#workfiles).
- **Model publishing**: the scene published as FBX and XML, see [Products](pipeline.md#products) and [Publishing](pipeline.md#publishing).
- **Workfile loading**: a published workfile opened as the next version of the task's workfile, see [Loading](pipeline.md#loading).

## Pipeline

How AYON works in SpeedTree, from the launch through the Pipeline SDK and the AYON tools window to publishing models, loading and workfiles, is described on [SpeedTree pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://speedtree" scope="studio project" />

The settings are studio settings with project overrides. They cover the Pipeline SDK directory, the custom workfile template and the product types of the Model creator; see the [settings page](settings.md).

## Related

- [SpeedTree pipeline](pipeline.md)
- [AYON menu](../../pipeline/ayon-menu.md)
- [Product types](../../pipeline/product-types.md)
- [Publishing](../../pipeline/publishing.md)
