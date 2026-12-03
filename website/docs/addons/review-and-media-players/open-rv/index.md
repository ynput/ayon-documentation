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
- Applications: Open RV as the `openrv` host of the [Applications addon](../../essentials/applications/index.md). Any executable set for the `openrv` group is started, OpenUTV included: the launch hook looks for the RV package manager as `utvpkg` or `rvpkg` next to the executable, and prefers `utvpkg`.

## Features

- **AYON menu**: the Loader, Publisher, Scene Inventory and Workfiles tool in Open RV, see [AYON menu](#ayon-menu).
- **Load and switch versions**: image sequences and movies loaded as switchable sources, see [Loading in Open RV](#loading-in-open-rv).
- **Open in RV from other applications**: Loader actions that open published media in a new or a running Open RV, see [Open in RV from other applications](#open-in-rv-from-other-applications).
- **Open in RV from the web app**: a web action on a version, see [Open in RV web action](#open-in-rv-web-action).
- **RV workfiles**: RV sessions saved, published and opened as `.rv` workfiles, see [Publishing](#publishing).
- **Command line**: `openrv` commands of the AYON launcher, see [Command line](#command-line).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the Open RV variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. When Open RV runs on a port other than 45124, set it in the [Network Settings](settings.md#network-settings).

## Frontend

- **Open in RV**, in the category **Desktop tools**, on a single version in the web app: opens the version in Open RV through the AYON launcher, see [Open in RV web action](#open-in-rv-web-action).

## Pipeline

### Launching Open RV from AYON

When Open RV is launched through the AYON launcher, the Open RV addon:

- creates a temporary RV support folder, writes the two packages `ayon_menus` and `ayon_scripteditor` into it, installs and opts them in with the package manager, and appends the folder to `RV_SUPPORT_PATH`;
- sets `AYON_LOG_NO_COLORS` to `True` unless it is already set;
- passes the representations to load on startup to Open RV, when the launch was started to open a representation;
- uses the workfile extension `.rv`.

### AYON menu

The `ayon_menus` package adds an [AYON menu](../../../pipeline/ayon-menu.md) to Open RV:

| Entry | What it does |
|---|---|
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the [Publisher](../../../pipeline/publisher.md). |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the session. |
| **Work Files...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |

When the [Review Desktop addon](../../production-tracking/review-desktop/index.md) is enabled in the project settings, its panels are added to the menu as further entries with the shortcuts Ctrl+Shift+1, 2 and so on. The panels that were visible in the last session are reopened on startup when they are still available.

The `ayon_scripteditor` package adds **Tools > Script Editor**, a Python console window for the session.

<!-- screenshot: the AYON menu in Open RV -->

### Publishing

Open RV has one creator: **Workfile**, an automatic creator with the `workfile` product base type. It publishes the RV session as a versioned `.rv` file.

| Plugin | Type | What it does |
|---|---|---|
| Collect Current File | Collector | Adds the current session file to the publish context. |
| OpenRV Session Workfile | Collector | Adds the current file as the representation of the `workfile` instance. |
| Extract Save Scene | Extractor | Saves the session before extraction. |
| Validate Workfile | Validator | Fails when there is no current file to publish. |
| Increment Workfile | Integrator, optional | Saves the workfile as the next version after publishing. |

### Loading in Open RV

| Loader | Loads | Formats |
|---|---|---|
| **Load Frames** | Any product, as an image sequence or still image | Image extensions known to the core addon |
| **Load MOV** | Any product, as a video | `mov`, `mp4` |
| **Open RV session** (loader action) | An RV session, from a representation named `rv` | `.rv` |

- **Sources**: the media loaders add the files as sources under a switch group labeled `<folder path> > <product name>`, and bring the loaded source into the view.
- **Sequences**: **Load Frames** builds the sequence from the files of the representation, so sequences of fewer than five frames load as a sequence too.
- **Updating and switching**: a new version is added as another media representation of the same switch group and becomes the active one in the view. Loaded products are tracked and can be updated, switched or removed in the Scene Inventory.
- **Colorspace**: when the representation has colorspace data and an OCIO config is set, the colorspace is applied to the source through the OpenColorIO package that ships with Open RV. When the package is not loaded yet, it is loaded on demand, which also adds Open RV's OCIO menu. When the colorspace can't be set, the media is loaded without it and the error is logged.
- **Open RV session** opens the published `.rv` file as the current session and clears the session file name, so that the published file is not overwritten by accident.

### Open in RV from other applications

The Open RV addon adds loader actions to the Loader of other applications and of the tray, with a play icon. They are listed with one entry per representation name, for representations with an image or video extension.

| Action | What it does |
|---|---|
| **Open in RV** | Starts a new Open RV, the latest available `openrv` variant, and sends the representations to it. The new Open RV uses the port of the [Network Settings](settings.md#network-settings) when no other session uses it, otherwise a free port. |
| **Open in Existing RV** | Sends the representations to the running Open RV on the port of the [Network Settings](settings.md#network-settings), and loads them there with **Load Frames** or **Load MOV**. Fails when no network-connected Open RV is found. |

The actions talk to Open RV over its network port, with the connection name and timeout from the [Network Settings](settings.md#network-settings). Open RV must run with its network mode enabled: a new Open RV started by AYON gets the `-network` and `-networkPort` arguments. The variant arguments and pre-launch hooks must not override that port.

The representations can come from another project than the one the running Open RV session is in. Open RV doesn't show its network error dialog when an AYON connection closes.

### Command line

The Open RV addon adds an `openrv` group to the `addon` command of the [AYON launcher](../../../pipeline/launcher-command-line.md):

| Command | What it does |
|---|---|
| `openrv open-workfile` | Opens a published RV workfile representation. Options: `--project`, `--representation`, `--app` (optional variant, for example `openrv/2025`). |
| `openrv open-representation` | Opens an RV workfile or a media representation in a new Open RV. Same options, and `--use-existing-rv-instance` to send a media representation to the running Open RV instead; when none runs on the configured port, a new one is started. |

Without `--app`, the latest available `openrv` variant is used. A published workfile opened this way has its session file name cleared after start.

## Server

### Open in RV web action

**Open in RV** is offered for a single selected version in the AYON web app. It opens a form with:

- **OpenRV variant**: the variants of the `openrv` group in the Applications settings of the bundle. The action fails when none is set.
- **Use existing OpenRV Session**: **Yes** (the default) sends the media to the running Open RV; when none runs, a new one is started.
- **Media representation**: shown when the version has representations with an image or video extension.

When the version has media, the selected media representation is opened. A version without media opens its RV workfile, a representation named `rv` of a `workfile` product, in a new Open RV; an RV workfile can't be sent to a running Open RV. The action then starts the AYON launcher with `openrv open-representation`, see [Command line](#command-line), which opens Open RV in the context of the version.

<!-- screenshot: the Choose OpenRV options form of the Open in RV web action -->

## Settings

<SettingLocation uri="ayon+settings://openrv" scope="studio project" />

The Open RV settings hold the network connection that the Open in RV actions use and the color management switch. The client reads the network connection from the studio settings only. The executables of Open RV and their arguments are set in the [Applications addon](../../essentials/applications/settings.md). See the [settings page](settings.md).

## Related

- [Review Desktop addon](../../production-tracking/review-desktop/index.md)
- [Launcher command line](../../../pipeline/launcher-command-line.md)
- [Color management on launch](../../../pipeline/color-management-on-launch.md)
- [DJV player addon](../djv/index.md)
