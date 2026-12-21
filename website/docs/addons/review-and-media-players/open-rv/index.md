---
title: Open RV addon
icon: open-rv
sidebar_label: Overview
description: "The AYON integration for Open RV: launching Open RV from AYON, the AYON menu, loaders, the Open in RV actions of the Loader and the web app, workfile publishing, command line commands, and where its settings are."
addon: openrv
addon_repo: ayon-openrv
addon_version: 1.2.7
addon_surfaces: [frontend, pipeline, server, settings]
addon_requires: {core: ">=1.8.0", applications: ">=0.2.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-openrv/tree/1.2.7
  - https://github.com/ynput/ayon-openrv/releases
---

# Open RV addon

<AddonInfo />

The Open RV addon connects [Open RV](https://github.com/AcademySoftwareFoundation/OpenRV), an open-source image and sequence viewer, to AYON. Open RV runs as an application integration, started by the AYON launcher with an AYON menu, the AYON tools and a `workfile` product, and as a media player that artists and supervisors open published media in from the Loader of other applications, the tray or the AYON web app.

## Requirements

- AYON server 1.1.2 or newer.
- The <Icon name="open-rv" /> Open RV versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up). Any executable set for Open RV is started, OpenUTV included: the launch hook looks for the RV package manager as `utvpkg` or `rvpkg` next to the executable, and prefers `utvpkg`.

## Features

- **AYON menu**: the AYON tools in Open RV, see [AYON menu](pipeline.md#ayon-menu).
- **Load and switch versions**: image sequences and movies loaded as switchable sources, see [Loading](pipeline.md#loading).
- **Open in RV from other applications**: Loader actions that open published media in a new or a running Open RV, see [Open in RV from other applications](pipeline.md#open-in-rv-from-other-applications).
- **Open in RV from the web app**: a web action on a version, see [Open in RV web action](#open-in-rv-web-action).
- **RV workfiles**: RV sessions saved, published and opened as `.rv` workfiles, see [Publishing](pipeline.md#publishing).
- **Command line**: `openrv` commands of the AYON launcher, see [Command line](pipeline.md#command-line).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Open RV versions are listed in `ayon+settings://applications/applications/openrv`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. When Open RV runs on a port other than 45124, set it in the [Network Settings](settings.md#network-settings).

## Frontend

- **Open in RV**, in the category **Desktop tools**, on a single version in the web app: opens the version in Open RV through the AYON launcher, see [Open in RV web action](#open-in-rv-web-action).

## Pipeline

How AYON works in Open RV, from the AYON menu to loading media, publishing workfiles, the Open in RV actions of other applications and the command line, is described on [Open RV pipeline](pipeline.md).

## Server

### Open in RV web action

**Open in RV** is offered for a single selected version in the AYON web app. It opens a form with:

- **OpenRV variant**: the variants of the `openrv` group in the Applications settings of the bundle. The action fails when none is set.
- **Use existing OpenRV Session**: **Yes** (the default) sends the media to the running Open RV; when none runs, a new one is started.
- **Media representation**: shown when the version has representations with an image or video extension.

When the version has media, the selected media representation is opened. A version without media opens its RV workfile, a representation named `rv` of a `workfile` product, in a new Open RV; an RV workfile can't be sent to a running Open RV. The action then starts the AYON launcher with `openrv open-representation`, see [Command line](pipeline.md#command-line), which opens Open RV in the context of the version.

<!-- screenshot: the Choose OpenRV options form of the Open in RV web action -->

## Settings

<SettingLocation uri="ayon+settings://openrv" scope="studio project" />

The Open RV settings hold the network connection that the Open in RV actions use and the color management switch. The client reads the network connection from the studio settings only. The executables of Open RV and their arguments are set in the [Applications addon](../../essentials/applications/settings.md). See the [settings page](settings.md).

## Related

- [Review Desktop addon](../../production-tracking/review-desktop/index.md)
- [Launcher command line](../../../pipeline/launcher-command-line.md)
- [Color management on launch](../../../pipeline/color-management-on-launch.md)
- [DJV player addon](../djv/index.md)
