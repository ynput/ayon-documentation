---
title: DaVinci Resolve addon
icon: resolve
sidebar_label: Overview
description: "The AYON integration for DaVinci Resolve: requirements, the AYON menu window, editorial publishing of shots, plates and audio, editorial packages, workfiles in the project database, loading media and timelines, and where its settings are."
addon: resolve
addon_repo: ayon-resolve
addon_version: 0.7.0
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-resolve/tree/0.7.0
  - https://github.com/ynput/ayon-resolve/releases
---

# DaVinci Resolve addon

<AddonInfo />

The Resolve addon connects [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) to AYON, mainly for editors and conform artists. It publishes marked timeline clips as shots, plates and audio with an OpenTimelineIO (OTIO) description of the timeline, publishes whole timelines as editorial packages and the Resolve project as a workfile, and loads published media and timelines into Resolve.

## Requirements

- Applications: <Icon name="resolve" /> DaVinci Resolve, as the `resolve` host of the [Applications addon](../../essentials/applications/index.md).
- Resolve's **External scripting using** preference set to allow local scripting. The free edition of Resolve 21 and newer has no external scripting and can't be used; Resolve Studio can.
- A separate Python installation that `RESOLVE_PYTHON3_HOME` on the Resolve application points to, with PySide2 or PySide6 and OpenTimelineIO installed. Python 3.9 or 3.10 is recommended for Resolve 18 and 19, and OpenTimelineIO 0.17.0 is the tested version.

## Features

- **AYON menu**: the pipeline tools and a Python console in a window next to Resolve, see [AYON menu](pipeline.md#ayon-menu).
- **Editorial publishing**: timeline clips published as shots, plates and audio, with shot hierarchy, renaming and vertical sync, see [Create Publishable Clip](pipeline.md#create-publishable-clip).
- **Editorial packages**: a timeline published with an OTIO file and a reference render, and loaded back as a timeline, see [Editorial Package](pipeline.md#editorial-package).
- **Intermediate renders**: plates and packages rendered with Resolve's render queue from studio profiles, see [Publishing](pipeline.md#publishing).
- **Load media and timelines**: Media Pool items, clips on per-product tracks and published timelines, see [Loading](pipeline.md#loading).
- **Workfiles and project database**: `.drp` workfiles kept in sync with Resolve's project database, see [Workfiles and project database](pipeline.md#workfiles-and-project-database).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Install Python with PySide and OpenTimelineIO for Resolve, and set `RESOLVE_PYTHON3_HOME` to it on the Resolve variants in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. In Resolve's preferences, set **External scripting using** to **Local**.
4. For intermediate renders of plates and editorial packages, add profiles to the [Extract Product Resources](settings.md#extract-product-resources) settings.

## Pipeline

How AYON works in Resolve, from the AYON menu to editorial publishing, the project database, loading and color management, is described on [DaVinci Resolve pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://resolve" scope="studio project" />

The Resolve settings cover the launch behavior and the project database override, color management, the defaults of the editorial creators, the Load Media loader and the profiles of the intermediate renders. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Hiero addon](../hiero/index.md)
- [Flame addon](../flame/index.md)
- [Editorial publishing](../../../pipeline/editorial-publishing.md)
