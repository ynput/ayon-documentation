---
title: After Effects addon
icon: after-effects
sidebar_label: Overview
description: "The AYON integration for Adobe After Effects: requirements, the AYON panel, render products from compositions, publishing locally or on the farm, loading, workfile templates and scripts, and where its settings are."
addon: aftereffects
addon_repo: ayon-aftereffects
addon_category: compositing-editorial-applications
addon_version: 0.3.12
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.10.0"}
addon_compatible: {deadline: ">=0.7.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-aftereffects/tree/0.3.12
  - https://github.com/ynput/ayon-aftereffects/releases
---

# After Effects addon

<AddonInfo />

The After Effects addon connects [Adobe After Effects](https://www.adobe.com/products/aftereffects.html) to AYON, for compositors and motion designers who work on AYON tasks in After Effects projects (`.aep`). It adds an **AYON** panel to After Effects and the plugins that create, publish and load products.

## Requirements

- <Icon name="after-effects" /> After Effects, added in the [Applications addon](../applications/index.md).
- One running After Effects instance at a time: the AYON panel connects to the launcher through a local WebSocket server.
- Farm rendering needs a farm manager addon, such as [Deadline](../deadline/index.md).

## Features

- **AYON panel**: the pipeline tools, the task's resolution and frame range, workfile templates and scripts, in a panel inside After Effects, see [AYON panel](pipeline.md#ayon-panel).
- **Render products from compositions**: one render instance per composition, rendered through the Render Queue locally, on the farm or from existing frames, see [Creating render products](pipeline.md#creating-products) and [Render targets](pipeline.md#render-targets).
- **Render Queue sync**: compositions queued in After Effects become render instances, see [Creating render products](pipeline.md#creating-products).
- **Load and lock versions**: footage, renders, audio and backgrounds, updated, switched or locked in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfile templates**: new projects from a template per task type or from placeholders, see [Workfile templates](pipeline.md#workfile-templates).
- **Scripts**: studio `.js` and `.jsx` scripts run on open or by hand, see [Scripts](pipeline.md#scripts).

## Pipeline

How AYON works in After Effects, from the AYON panel to publishing, loading, workfile templates and scripts, is described on [After Effects pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://aftereffects" scope="studio project" />

The After Effects settings cover the installation of the AYON panel, color management, the render creator, the publish validators, workfile templates and scripts. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Premiere Pro addon](../premiere-pro/index.md)
- [Photoshop addon](../photoshop/index.md)
