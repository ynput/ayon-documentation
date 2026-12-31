---
title: Premiere Pro addon
icon: premiere-pro
sidebar_label: Overview
description: "The AYON integration for Adobe Premiere Pro: requirements, the AYON panel, publishing the project as a workfile, loading footage, image sequences and After Effects compositions, and where its settings are."
addon: premiere
addon_repo: ayon-premiere
addon_category: compositing-editorial-applications
addon_version: 0.2.4
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-premiere/tree/0.2.4
  - https://github.com/ynput/ayon-premiere/releases
---

# Premiere Pro addon

<AddonInfo />

The Premiere Pro addon connects Adobe Premiere Pro to AYON, for editors who work on AYON tasks in Premiere Pro projects (`.prproj`). It adds an **AYON** panel to Premiere Pro, publishes the project as a workfile, and loads published footage, image sequences and After Effects compositions into managed bins.

## Requirements

- <Icon name="premiere-pro" /> Premiere Pro, added in the [Applications addon](../applications/index.md). Premiere Pro 11.0 or newer is supported.
- The AYON extension in Premiere Pro on each machine, installed by the launcher or by hand, see [AYON panel](pipeline.md#ayon-panel).

## Features

- **AYON panel**: the pipeline tools in a panel inside Premiere Pro, see [AYON panel](pipeline.md#ayon-panel).
- **Workfile publishing**: the project file published as a `workfile` product, see [Publishing](pipeline.md#publishing).
- **Load into bins**: footage, image sequences and After Effects compositions in managed bins, updated without losing trims, see [Loading](pipeline.md#loading).

## Pipeline

How AYON works in Premiere Pro, from the AYON panel to publishing and loading, is described on [Premiere Pro pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://premiere" scope="studio project" />

The Premiere Pro settings decide whether the launcher installs the AYON extension. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [After Effects addon](../after-effects/index.md)
- [Resolve addon](../resolve/index.md)
