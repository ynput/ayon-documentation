---
title: Hiero addon
icon: hiero
sidebar_label: Overview
description: "The AYON integration for Hiero and Nuke Studio: requirements, the AYON menu, editorial publishing of shots, plates, audio, effects and editorial packages from a timeline, loading into the timeline, path mapping and color management, and where its settings are."
addon: hiero
addon_repo: ayon-hiero
addon_version: 0.6.7
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">1.0.10"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-hiero/tree/0.6.7
  - https://github.com/ynput/ayon-hiero/releases
---

# Hiero addon

<AddonInfo />

The Hiero addon connects [Hiero](https://www.foundry.com/products/nuke-family/hiero) and Nuke Studio to AYON, for editors and conform artists who turn a timeline into AYON shots and plates. It adds an AYON menu to Hiero, publishes timeline clips with their folder hierarchy, and loads published media and effects into the timeline.

## Requirements

- The <Icon name="hiero" /> Hiero and <Icon name="nuke-studio" /> Nuke Studio versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- Hiero or Nuke Studio 11.0 or newer; the **Editorial Package** creator needs 16.0 or newer.

## Features

- **AYON menu**: the pipeline tools, AYON tags and the project's color settings, in Hiero's menu bar, see [AYON menu](pipeline.md#ayon-menu).
- **Editorial publishing**: timeline clips published as shots, plates, audio and effects, with shot hierarchy, renaming and vertical sync, see [Create Publishable Clip](pipeline.md#create-publishable-clip).
- **Editorial packages**: a timeline published as an intermediate render with an OpenTimelineIO file, see [Editorial Package](pipeline.md#editorial-package).
- **Load into the timeline**: clips, timelines from editorial packages, and soft effects, see [Loading](pipeline.md#loading).
- **Path mapping**: cross-platform path mappings added to the Hiero project, see [Path mapping](pipeline.md#path-mapping).
- **Color management**: the project's and clips' colorspaces from the AYON settings, see [Color management](pipeline.md#color-management).
- **Custom tools menu**: studio actions in a menu of their own, see [Custom tools menu](pipeline.md#custom-tools-menu).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Hiero and Nuke Studio versions are listed in `ayon+settings://applications/applications/hiero` and `ayon+settings://applications/applications/nukestudio`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters). The environment of both applications sets `WORKFILES_STARTUP` to `0` by default; set it to `1` to open the [Workfiles tool](../../../pipeline/workfiles.md) when Hiero starts, see [Workfiles](pipeline.md#workfiles).

## Pipeline

How AYON works in Hiero, from the AYON menu to editorial publishing, loading, path mapping and color management, is described on [Hiero pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://hiero" scope="studio project" />

The Hiero settings cover path mappings, color management, the defaults of the editorial creators, the loader and publish plugins, and the custom tools menu. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Nuke addon](../nuke/index.md)
- [Flame addon](../flame/index.md)
- [Editorial publishing](../../../pipeline/editorial-publishing.md)
