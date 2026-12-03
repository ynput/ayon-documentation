---
title: CelAction addon
icon: celaction
sidebar_label: Overview
description: "The AYON integration for CelAction2D: how the application is launched with a workfile and farm submission values, the publish plugins that collect a workfile and a farm render when a scene is submitted, and where its settings are."
addon: celaction
addon_repo: ayon-celaction
addon_version: 0.2.5
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.8.0"}
addon_compatible: {applications: ">=0.2.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-celaction/tree/0.2.5
  - https://github.com/ynput/ayon-celaction/releases
---

# CelAction addon

<AddonInfo />

The CelAction addon connects CelAction2D, a 2D animation application, to AYON, for animators who render CelAction scenes on the farm. It starts CelAction with the task's workfile and submit values, and publishes a workfile and a farm render when a scene is submitted from CelAction.

## Requirements

- AYON server 1.1.2 or newer.
- Applications: CelAction2D as the `celaction` host of the [Applications addon](../../essentials/applications/index.md), on Windows. The launch hook runs only on Windows and only for local launches.
- A farm manager for the render, the [Deadline addon](../../farm-managers/deadline/index.md) with the Deadline `CelAction` plug-in. The CelAction addon itself does not submit jobs.

## Features

- **Launch with a workfile**: CelAction starts with the task's workfile, created from a template when it is missing, see [Launching CelAction](#launching-celaction).
- **Submit from CelAction**: CelAction's own submit command publishes the scene and a farm render through AYON, see [Publishing](#publishing).
- **Submit overrides**: chunk size, frame range and resolution passed from the submit dialog, see [Workfile](settings.md#workfile).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the CelAction variants and their executables in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, and make them available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Set up the [Deadline addon](../../farm-managers/deadline/index.md) for the farm render.

## Pipeline

CelAction has no AYON menu or tools inside the application: the addon works through the launch hook and the submit command.

### Workfiles

| Item | Value |
|---|---|
| Host name | `celaction` |
| Workfile extension | `.scn` |
| Template | If the workfile of the task does not exist yet, a bundled template scene (`celaction_template_scene.scn`) is copied to the workfile path. The workfile is then registered on the AYON server (needs AYON core 1.5.0 or newer). |

The CelAction addon sets the environment variable `LOGLEVEL` to `DEBUG` for the application when it is not set already.

### Launching CelAction

The launch hook **CelactionPrelaunchHook** prepares CelAction for local launches, before the application starts:

| What it does | Detail |
|---|---|
| Opens the workfile | Adds the workfile path to the launch arguments. A `workfile_path` given in the launch context takes precedence over the last workfile of the task. |
| Output size | Writes the resolution of the folder (`resolutionWidth` and `resolutionHeight`) to the CelAction user settings in the Windows registry, as the custom size of the submit dialog. |
| Submit dialog | Sets CelAction's own submit command to the AYON launcher running the addon's `publish_cli.py` script, with the scene path and, depending on the [Workfile](settings.md#workfile) settings, the chunk size, frame range and resolution. The submit dialog is set to save the scene first. |
| Dialogs | Preselects the answers of the overwrite scene and scene saved message dialogs, so that they do not appear. |

### Publishing

Rendering is submitted from CelAction. CelAction's submit command starts the AYON launcher, which opens the [Publisher](../../../pipeline/publisher.md) for the scene with the host `celaction` and the `local` target. These plugins run:

| Plugin | Type | What it does |
|---|---|---|
| Collect Celaction Cli Kwargs | Collector | Reads `--chunk`, `--frameStart`, `--frameEnd`, `--resolutionWidth`, `--resolutionHeight` and `--currentFile` from the command line and stores them in the publish context. Missing arguments are logged. |
| Collect Celaction Instances | Collector | Creates two instances, a `workfile` and a `render`. Both take the frame range, handles, frame rate and resolution from the folder, overridden by the values passed from CelAction. The `workfile` instance has one `scn` representation. The `render` instance is marked for the farm (`render.farm`). Product names come from the product name settings of the project. |
| Collect Render Path | Collector | Resolves the output directory and file path of the rendered images from the `publish` anatomy template named in the [Collect Render Path](settings.md#collect-render-path) settings, with a frame-number placeholder, and creates the directory. It also resolves the folder for the metadata job file when that template exists. |
| Version Up Scene | Integrator, optional | Copies the workfile to the next version and registers it on the AYON server. Applies to the `workfile` product. Optional and active by default. |

The render instance is submitted to the farm by the **Submit CelAction to Deadline** plugin of the [Deadline addon](../../farm-managers/deadline/index.md), which uses the Deadline `CelAction` plug-in. Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

## Settings

<SettingLocation uri="ayon+settings://celaction" scope="studio project" />

The CelAction settings cover color management, the values passed from the submit dialog, and the render path template of the Collect Render Path plugin. See the [settings page](settings.md).

## Related

- [Deadline addon](../../farm-managers/deadline/index.md)
- [Publisher](../../../pipeline/publisher.md)
- [Color management on launch](../../../pipeline/color-management-on-launch.md)
