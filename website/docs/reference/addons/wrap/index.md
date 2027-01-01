---
title: Wrap addon
icon: wrap
sidebar_label: Overview
description: "The AYON integration for Faceform Wrap: requirements, setup, template workfiles with placeholders that load AYON products at launch, publishing Wrap workfiles through the Tray Publisher, and where its settings are. The addon has not been released yet."
addon: wrap
addon_repo: ayon-wrap
addon_category: 3d-applications
addon_version: 0.0.3
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=0.3.0", applications: ">=0.2.0"}
addon_flags: [unreleased]
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-wrap/tree/develop
---

# Wrap addon

<AddonInfo />

The Wrap addon connects [Faceform Wrap](https://faceform.com/), a topology transfer tool, to AYON, for artists who wrap scans and models on AYON tasks. Wrap has no Python API, so the integration works outside the application: it fills template workfiles with AYON products before Wrap starts, and publishes saved Wrap workfiles through the Tray Publisher.

:::note Unreleased
The addon has not been released yet. This page describes the development version `0.0.3`.
:::

## Requirements

- <Icon name="wrap" /> Wrap, added in the [Applications addon](../applications/index.md).
- The [Tray Publisher addon](../traypublisher/index.md), which shows the Wrap creator and runs the Wrap publish plugins.
- The command line executable `WrapCmd` next to the Wrap executable, which computes the workfile during publishing.

## Features

- **Template workfiles**: the first workfile of a task copied from a template, or picked from several templates at launch, see [Launching Wrap](pipeline.md#launching-wrap).
- **Load placeholders**: Read nodes whose file name points to an AYON product, filled with the path of the product at launch, see [Load placeholders](pipeline.md#load-placeholders).
- **Publishing from the Tray Publisher**: one product per `AYON_` write node of a saved workfile, plus the workfile, see [Products](pipeline.md#products).
- **Version updates**: loaded items listed in the Scene Inventory before Wrap opens, where their versions can be changed, see [Loading](pipeline.md#loading).

## Pipeline

How AYON works with Wrap, from template workfiles and load placeholders to publishing through the Tray Publisher, is described on [Wrap pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://wrap" scope="studio project" />

The settings point to the template `.wrap` files of the workfile builder and to the templates offered per task at launch. All are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Tray Publisher addon](../traypublisher/index.md)
- [Workfiles](../../pipeline/workfiles.md)
