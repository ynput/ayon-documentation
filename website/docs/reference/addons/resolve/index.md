---
title: DaVinci Resolve addon
icon: resolve
sidebar_label: Overview
description: "The AYON integration for DaVinci Resolve: requirements, the AYON menu window, editorial publishing of shots, plates and audio, editorial packages, workfiles in the project database, loading media and timelines, and where its settings are."
addon: resolve
addon_repo: ayon-resolve
addon_category: compositing-editorial-applications
addon_version: 0.8.0
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.10.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-resolve/tree/0.8.0
  - https://github.com/ynput/ayon-resolve/releases
---

# DaVinci Resolve addon

<AddonInfo />

The Resolve addon connects [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) to AYON, mainly for editors and conform artists. It publishes marked timeline clips as shots, plates and audio with an OpenTimelineIO (OTIO) description of the timeline, publishes whole timelines as editorial packages and the Resolve project as a workfile, and loads published media and timelines into Resolve.

## Requirements

- <Icon name="resolve" /> DaVinci Resolve, added in the [Applications addon](../applications/index.md).
- Resolve's **External scripting using** preference set to allow local scripting. The free edition of Resolve 21 and newer has no external scripting and can't be used; Resolve Studio can.
- A Python installation on each workstation, with PySide2 or PySide6 and OpenTimelineIO, see [Installing the Python dependencies](../../../guides/admin/applications/resolve.md#install-python-for-davinci-resolve).

## Features

- **AYON menu**: the pipeline tools and a Python console in a window next to Resolve, see [AYON menu](pipeline.md#ayon-menu).
- **Editorial publishing**: timeline clips published as shots, plates and audio, with shot hierarchy, renaming and vertical sync, see [Create Publishable Clip](pipeline.md#create-publishable-clip).
- **Editorial packages**: a timeline published with an OTIO file and a reference render, and loaded back as a timeline, see [Editorial Package](pipeline.md#editorial-package).
- **Intermediate renders**: plates and packages rendered with Resolve's render queue from studio profiles, see [Publishing](pipeline.md#publishing).
- **Load media and timelines**: Media Pool items, clips on per-product tracks and published timelines, see [Loading](pipeline.md#loading).
- **Workfiles and project database**: `.drp` workfiles kept in sync with Resolve's project database, see [Workfiles and project database](pipeline.md#workfiles-and-project-database).

## Pipeline

How AYON works in Resolve, from the AYON menu to editorial publishing, the project database, loading and color management, is described on [DaVinci Resolve pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://resolve" scope="studio project" />

The Resolve settings cover the launch behavior and the project database override, color management, the defaults of the editorial creators, the Load Media loader and the profiles of the intermediate renders. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Hiero addon](../hiero/index.md)
- [Flame addon](../flame/index.md)
- [Editorial publishing](../../pipeline/editorial-publishing.md)
