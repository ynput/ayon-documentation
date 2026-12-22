---
title: Open RV pipeline
sidebar_label: Pipeline
description: "How AYON works with Open RV: how the integration works at launch, the AYON menu, the workfile product, what a publish does, the loaders and the Scene Inventory, the Open in RV actions of other applications, workfiles and the command line."
addon: openrv
addon_repo: ayon-openrv
addon_version: 1.2.7
addon_flags: []
verified: 2026-12-04
sources:
  - https://github.com/ynput/ayon-openrv/tree/1.2.7
---

# Open RV pipeline

<AddonInfo />

## How the integration works

When Open RV is launched through the AYON launcher, the addon creates a temporary RV support folder, writes the two packages `ayon_menus` and `ayon_scripteditor` into it, installs and opts them in with the package manager, and appends the folder to `RV_SUPPORT_PATH`. When the launch was started to open a representation, the representations are passed to Open RV to load on startup. The addon also sets `AYON_LOG_NO_COLORS` to `True` unless it is already set.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../../pipeline/ayon-menu.md) in Open RV, before the **Window** menu, comes from the `ayon_menus` package and has the AYON tools. Open RV adds:

- **Review Desktop panels**: when the [Review Desktop addon](../../production-tracking/review-desktop/index.md) is enabled in the project settings, its panels are added as further entries with the shortcuts Ctrl+Shift+1, 2 and so on. The panels that were visible in the last session are reopened on startup when they are still available.

The `ayon_scripteditor` package adds **Tools > Script Editor**, a Python console window for the session.

</Column>
<Column>

![The AYON menu in Open RV, before the Window menu: Load..., Publish..., Manage..., Library..., Work Files... and Review](assets/ayon-menu.webp)

</Column>
</Columns>

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `workfile` | Workfile | The RV session as a versioned `.rv` file, created automatically |

## Creating products

Open RV has no creator to run: the **Workfile** instance is created automatically when the [Publisher](../../../pipeline/publisher.md) opens. Publishing needs a saved workfile, see [Workfiles](#workfiles).

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md).

### What a publish does

- **Collect**: the current session file, as the representation of the `workfile` instance.
- **Validate**: that there is a current file, see [Validators](#validators).
- **Extract**: **Extract Save Scene** saves the session.
- **Integrate**: core integrates the workfile. **Increment Workfile**, optional, then saves the workfile as the next version.

### Validators

- **Validate Workfile** (`workfile`): fails when there is no current file to publish.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Loads | What it does |
|---|---|---|
| **Load Frames** | Any product, as an image sequence or a still image (the image extensions known to the core addon) | Builds the sequence from the files of the representation, so sequences of fewer than five frames load as a sequence too. |
| **Load MOV** | Any product, as a video (`mov`, `mp4`) | Loads the video. |
| **Open RV session** (loader action) | An RV session, from a representation named `rv` (`.rv`) | Opens the published file as the current session and clears the session file name, so that the published file is not overwritten by accident. |

The media loaders add the files as sources under a switch group labeled `<folder path> > <product name>`, and bring the loaded source into the view. The order of the loaded sources can be checked in **Tools > Session Manager**.

When the representation has colorspace data and an OCIO config is set, the colorspace is applied to the source through the OpenColorIO package that ships with Open RV. When the package is not loaded yet, it is loaded on demand, which also adds Open RV's OCIO menu. When the colorspace can't be set, the media is loaded without it and the error is logged.

### Scene Inventory

Loaded products are listed in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu), where they can be updated, switched or removed. A new version is added as another media representation of the same switch group and becomes the active one in the view.

## Open in RV from other applications

The Open RV addon adds loader actions to the Loader of other applications and of the tray, with a play icon. They are listed with one entry per representation name, for representations with an image or video extension.

| Action | What it does |
|---|---|
| **Open in RV** | Starts a new Open RV, the latest available `openrv` variant, and sends the representations to it. The new Open RV uses the port of the [Network Settings](settings.md#network-settings) when no other session uses it, otherwise a free port. |
| **Open in Existing RV** | Sends the representations to the running Open RV on the port of the [Network Settings](settings.md#network-settings), and loads them there with **Load Frames** or **Load MOV**. Fails when no network-connected Open RV is found. |

The actions talk to Open RV over its network port, with the connection name and timeout from the [Network Settings](settings.md#network-settings). Open RV must run with its network mode enabled: a new Open RV started by AYON gets the `-network` and `-networkPort` arguments. The variant arguments and pre-launch hooks must not override that port.

The representations can come from another project than the one the running Open RV session is in. Open RV doesn't show its network error dialog when an AYON connection closes.

## Workfiles

RV sessions are opened and saved as `.rv` workfiles with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...** in the AYON menu).

## Command line

The Open RV addon adds an `openrv` group to the `addon` command of the [AYON launcher](../../../pipeline/launcher-command-line.md):

| Command | What it does |
|---|---|
| `openrv open-workfile` | Opens a published RV workfile representation. Options: `--project`, `--representation`, `--app` (optional variant, for example `openrv/2025`). |
| `openrv open-representation` | Opens an RV workfile or a media representation in a new Open RV. Same options, and `--use-existing-rv-instance` to send a media representation to the running Open RV instead; when none runs on the configured port, a new one is started. |

Without `--app`, the latest available `openrv` variant is used. A published workfile opened this way has its session file name cleared after start.

## Related

- [Open RV addon](index.md)
- [Open RV addon settings](settings.md)
- [Review Desktop addon](../../production-tracking/review-desktop/index.md)
- [Loader](../../../pipeline/loader.md)
