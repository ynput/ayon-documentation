---
title: DJV player addon
icon: djv
sidebar_label: Overview
description: "The AYON integration for the DJV media player: the Open in DJV action of the Loader, the DJV View action in ftrack, how the DJV executable is found, and where its settings are."
addon: djv
addon_repo: ayon-djv
addon_version: 1.2.0
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.6.10"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-djv/tree/1.2.0
  - https://github.com/ynput/ayon-djv/releases
---

# DJV player addon

<AddonInfo />

The DJV player addon opens published images, image sequences and videos in [DJV](https://github.com/grizzlypeak3d/DJV), an open-source media player, from the AYON Loader and from ftrack. Artists and supervisors use it to view published media without loading it into an application.

## Requirements

- DJV installed on each workstation, at a path listed in the [DJV paths](settings.md#djv-paths) setting. The addon does not ship DJV.
- The [ftrack addon](../../third-party-trackers/ftrack/index.md), only for the **DJV View** action in ftrack.

## Features

- **Open in DJV**: a Loader action that opens a published image, sequence or video in DJV, see [Open in DJV](#open-in-djv).
- **DJV View in ftrack**: an ftrack action that opens a component of an asset version in DJV, see [DJV View (ftrack)](#djv-view-ftrack).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Install DJV on the workstations and list its executable path for each platform in the [DJV paths](settings.md#djv-paths) setting.

## Pipeline

The DJV player addon has no AYON menu, creators, publish plugins or loaders that load into a scene. It adds two actions.

### Open in DJV

**Open in DJV** is a loader action, offered in the [Loader](../../../pipeline/loader.md#actions) on a selected version or on selected representations. It is listed under the group **Open in DJV**, with one entry per representation name.

- The action is offered only when a DJV executable from the settings exists on the machine.
- Only representations with an image or video extension known to the core addon are listed. A name is left out when more than one selected representation has it.
- The path of the representation is resolved with the project anatomy. When the file does not exist, the action fails with the message "File to open was not found...".
- For an image sequence, DJV is started with the first frame of the sequence.
- DJV runs as a separate process and keeps running after the Loader closes.

### DJV View (ftrack)

**DJV View** is a user-level ftrack action of the [ftrack addon](../../third-party-trackers/ftrack/index.md), shown in ftrack in the Application group. It runs on the user's machine.

- The action is shown when exactly one asset version or task is selected and a DJV executable is found.
- For an asset version, the action offers the version when the file type of its first component is an image or video type. For a task, it offers every asset version of that task with such a component.
- A form lists the components as `v<version> - <asset type> - <component name>`, in descending order. Only components whose folder exists on disk are listed.
- The selected file is opened in DJV.

### Executable lookup

The DJV player addon reads the DJV paths of the current platform from its settings and uses the first path that exists on the machine. The result is cached for 10 seconds, so a change of the settings or a new installation is picked up shortly after.

## Settings

<SettingLocation uri="ayon+settings://djv" scope="studio project" />

The DJV player settings hold the enable switch and the DJV executable paths for each platform. The executable paths can't be overridden per project. See the [settings page](settings.md).

## Related

- [Loader](../../../pipeline/loader.md)
- [ftrack addon](../../third-party-trackers/ftrack/index.md)
- [Open RV addon](../open-rv/index.md)
