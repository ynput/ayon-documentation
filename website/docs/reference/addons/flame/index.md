---
title: Flame addon
icon: flame
sidebar_label: Overview
description: "The AYON integration for Autodesk Flame: requirements, the Flame project made from the AYON project, bookmarks and export presets, editorial publishing of timeline clips as shots and plates, batch and batch render publishing, loading clips, and where its settings are."
addon: flame
addon_repo: ayon-flame
addon_category: compositing-editorial-applications
addon_version: 1.5.0
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-flame/tree/1.5.0
  - https://github.com/ynput/ayon-flame/releases
---

# Flame addon

<AddonInfo />

The Flame addon connects Autodesk Flame to AYON, for editors and finishing artists who conform timelines into AYON shots and plates and publish batch work. It sets up the Flame project from the AYON project, adds AYON menus to Flame, and loads published media into the Media Panel.

## Requirements

- The <Icon name="flame" /> Flame, <Icon name="flame-assist" /> Flame Assist and <Icon name="flare" /> Flare versions and executables in the [Applications addon](../applications/index.md), see [Setting up](#setting-up). Flame Assist and Flare need the Applications addon 1.4.10 or newer.
- Flame runs on Linux and macOS; the addon launches it on the local machine only.
- Wiretap environment variables on the Flame application variant, for the project setup, see [Project setup](pipeline.md#project-setup).

## Features

- **Flame project from AYON**: the Flame project created with the AYON project's name, resolution, frame rate and color settings, see [Project setup](pipeline.md#project-setup).
- **Bookmarks and export presets**: AYON project folders in the Media Hub, and studio export presets synced into every project, see [Bookmarks and export presets](pipeline.md#bookmarks-and-export-presets).
- **Editorial publishing**: timeline clips published as shots, plates and audio, with their folder hierarchy, see [Editorial clips](pipeline.md#editorial-clips).
- **Batch publishing**: batch groups as workfiles, and Write File renders as `render` products, see [Batch and batch renders](pipeline.md#batch-and-batch-renders).
- **Load into reels and batches**: published media as OpenClips in reels or the current batch group, see [Loading](pipeline.md#loading).
- **Custom menu**: studio scripts in the AYON menus, see [Custom menu](settings.md#custom-menu).

## Setting up

[Set up Flame](../../../guides/admin/applications/flame.md) goes through it step by step. This is where each part is set:

| Part | Where |
|---|---|
| Versions, executables and environment | [Applications Definitions](../applications/settings.md#applications-definitions): `ayon+settings://applications/applications/flame`, `ayon+settings://applications/applications/flameassist`, `ayon+settings://applications/applications/flare` |
| Which tasks get it | [Applications Filters](../applications/settings.md#applications-filters) |
| Python and Wiretap variables | The environment of the application and its variants, see [Project setup](pipeline.md#project-setup) |
| Where the Flame projects are stored | [Flame project roots](settings.md#flame-project-roots) |

## Pipeline

How AYON works in Flame, from the project setup to editorial and batch publishing, loading and color management, is described on [Flame pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://flame" scope="studio project" />

The Flame settings cover the Flame project roots, bookmarks and export presets, color management of new Flame projects, the launch hooks, the creators, publish and loader plugins with their export presets, and the custom menu. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Hiero addon](../hiero/index.md)
- [Resolve addon](../resolve/index.md)
- [Editorial publishing](../../pipeline/editorial-publishing.md)
