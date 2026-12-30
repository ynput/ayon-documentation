---
title: xStudio addon
icon: xstudio
sidebar_label: Overview
description: "The AYON integration for the xStudio media player: the Open in xStudio action of the Loader, how the xStudio executable is found, and where its settings are. The addon has not been released yet."
addon: xstudio
addon_repo: ayon-xstudio
addon_category: review-and-media-players
addon_version: 0.0.1
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.6.10"}
addon_flags: [unreleased]
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-xstudio/tree/develop
---

# xStudio addon

<AddonInfo />

The xStudio addon opens published images, image sequences and videos in [xStudio](https://github.com/AcademySoftwareFoundation/xstudio), an open-source media player, from the AYON Loader. Artists and supervisors use it to view published media without loading it into an application.

:::note Unreleased
The xStudio addon has not been released yet: it has no release tag and is not on the Market. This page describes version 0.0.1 on its default branch, and details may change before the first release.
:::

## Requirements

- xStudio installed on each workstation, at a path listed in the [xStudio paths](settings.md#xstudio-paths) setting. The addon does not ship xStudio.

## Features

- **Open in xStudio**: a Loader action that opens a published image, sequence or video in xStudio, see [Open in xStudio](#open-in-xstudio).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Install xStudio on the workstations and list its executable path for each platform in the [xStudio paths](settings.md#xstudio-paths) setting.

## Pipeline

The xStudio addon has no AYON menu, creators, publish plugins or loaders that load into a scene. It adds one action.

### Open in xStudio

**Open in xStudio** is a loader action, offered in the [Loader](../../pipeline/loader.md#actions) on a selected version or on selected representations. It is listed under the group **Open in xStudio**, with one entry per representation name.

- The action is offered only when an xStudio executable from the settings exists on the machine.
- Only representations with an image or video extension known to the core addon are listed. A name is left out when more than one selected representation has it.
- The path of the representation is resolved with the project anatomy. When the file does not exist, the action fails with the message "File to open was not found...".
- For an image sequence, xStudio is started with the sequence path, written with `#` padding characters and the frame range (`<name>.####.<ext>=<first>-<last>`). A single file is opened by its path.
- xStudio runs as a separate process and keeps running after the Loader closes.

### Executable lookup

The xStudio addon reads the xStudio paths of the current platform from its settings and uses the first path that exists on the machine. The result is cached for 10 seconds.

## Settings

<SettingLocation uri="ayon+settings://xstudio" scope="studio project" />

The xStudio settings hold the enable switch and the xStudio executable paths for each platform. The executable paths can't be overridden per project. See the [settings page](settings.md).

## Related

- [Loader](../../pipeline/loader.md)
- [DJV player addon](../djv/index.md)
- [Open RV addon](../open-rv/index.md)
