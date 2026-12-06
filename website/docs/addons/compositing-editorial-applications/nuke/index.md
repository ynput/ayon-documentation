---
title: Nuke addon
icon: nuke
sidebar_label: Overview
description: "The AYON integration for Nuke: requirements, the AYON menu, the products Nuke can create and publish, render groups, loading, workfiles and color management, and where its settings are."
addon: nuke
addon_repo: ayon-nuke
addon_version: 0.4.24
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.9.9"}
addon_compatible: {deadline: ">=0.7.0"}
addon_flags: []
verified: 2026-11-28
sources:
  - https://github.com/ynput/ayon-nuke/tree/0.4.24
  - https://github.com/ynput/ayon-nuke/releases
---

# Nuke addon

<AddonInfo />

The Nuke addon connects [Nuke](https://www.foundry.com/products/nuke-family/nuke) to AYON, for compositors who work on AYON tasks in Nuke. Nuke Assist is supported too, with a reduced menu.

## Requirements

- The <Icon name="nuke" /> Nuke, <Icon name="nukex" /> NukeX and Nuke Assist versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- Nuke 14.0 or newer with a commercial Nuke license; the other licenses lack the full Python API.
- The slate generation option needs the [Slater addon](../../pipeline-features/slater/index.md).

## Features

- **AYON menu**: the pipeline tools and the project's resolution, frame range and colorspace, one menu away, see [AYON menu](pipeline.md#ayon-menu).
- **Render from managed nodes**: render groups around a Write or DeepWrite node that render locally or on the farm, see [Render groups](pipeline.md#render-groups).
- **Supported products**: renders, still images, nodes, gizmos, cameras, models and Silhouette shapes, see [Products](pipeline.md#products).
- **Load and switch versions**: plates, renders, effects, cameras, geometry and `.nk` products, updated or switched in the [Scene Inventory](../../../pipeline/scene-inventory.md), see [Loading](pipeline.md#loading).
- **Workfiles tool**: open, save and version up scripts in their task context, see [Workfiles](../../../pipeline/workfiles.md).
- **Workfile templates**: new scripts built from templates, see [Workfile templates](pipeline.md#workfile-templates).
- **Color management**: the script's color settings from the project, see [Color management](pipeline.md#color-management).
- **Directory mapping**: file paths in the script rewritten to the paths of the current site, see [Directory mapping](pipeline.md#directory-mapping).
- **Custom menus**: a studio menu of scripts and toolbar menus for gizmos, set in the [Scripts menu definition](settings.md#scripts-menu-definition) and [Gizmo menu](settings.md#gizmo-menu) settings, see [Studio scripts and gizmos](pipeline.md#studio-scripts-and-gizmos).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Nuke, NukeX and Nuke Assist versions are listed in `ayon+settings://applications/applications/nuke`, `ayon+settings://applications/applications/nukex` and `ayon+settings://applications/applications/nukeassist`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. For farm rendering, set up a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in Nuke, from the AYON menu to publishing, loading, workfiles and color management, is described on [Nuke pipeline](pipeline.md).

## Settings

The settings are studio settings with project overrides, and are described on the [settings page](settings.md).

<SettingLocation uri="ayon+settings://nuke" scope="studio project" />

## Related

- [Hiero addon](../hiero/index.md)
