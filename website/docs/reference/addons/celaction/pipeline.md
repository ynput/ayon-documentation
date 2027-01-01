---
title: CelAction pipeline
sidebar_label: Pipeline
description: "How AYON works with CelAction2D: how the integration works at launch and at submit, the workfile and render products, how CelAction is launched, what a publish does, farm rendering and workfiles."
addon: celaction
addon_repo: ayon-celaction
addon_version: 0.2.5
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-celaction/tree/0.2.5
---

# CelAction pipeline

<AddonInfo />

## How the integration works

CelAction has no AYON menu or tools inside the application. The addon works at two moments: when CelAction is launched, and when a scene is submitted with CelAction's own submit command.

1. **Launch**: the launch opens the task's workfile and prepares CelAction's submit dialog, see [Launching CelAction](#launching-celaction).
2. **Submit**: CelAction's submit command starts the AYON launcher, which publishes the workfile and a farm render of the scene, see [Publishing](#publishing).

## Menus

### AYON menu

CelAction has no [AYON menu](../../pipeline/ayon-menu.md). Workfiles are opened at launch, and products are published from CelAction's submit dialog.

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `workfile` | Created at submit | The scene file (`.scn`) |
| `render` | Created at submit | The images rendered on the farm |

## Creating products

There is no creator to run: each submit creates both instances. They take the frame range, handles, frame rate and resolution from the folder, overridden by the values passed from the submit dialog. Their product names come from the product name settings of the project.

## Launching CelAction

The launch prepares CelAction before it starts, for local launches only:

- **Workfile**: the workfile path is added to the launch arguments. A `workfile_path` given in the launch context takes precedence over the last workfile of the task. When the task has no workfile yet, see [Workfiles](#workfiles).
- **Output size**: the resolution of the folder (`resolutionWidth` and `resolutionHeight`) is written to the CelAction user settings in the Windows registry, as the custom size of the submit dialog.
- **Submit dialog**: CelAction's submit command is set to the AYON launcher running the addon's `publish_cli.py` script, with the scene path and, depending on the [Workfile](settings.md#workfile) settings, the chunk size, frame range and resolution. The submit dialog is set to save the scene first.
- **Dialogs**: the answers of the overwrite scene and scene saved message dialogs are preselected, so that they don't appear.

The addon also sets `LOGLEVEL` to `DEBUG` for the application when it is not set already.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md). The submit command starts the AYON launcher, which shows a Pyblish GUI for the scene, with the host `celaction` and the `local` target. It doesn't use the AYON [Publisher](../../pipeline/publisher.md).

:::warning Submitting needs a Pyblish GUI
The Pyblish GUI that the submit command opens is no longer part of the core addon, so by default the submit stops with the error **No Pyblish GUI found** and nothing is published. It works only when the environment variable `PYBLISH_GUI` names a Pyblish GUI module that the studio makes available to the AYON launcher.
:::

### What a publish does

- **Collect**: **Collect Celaction Cli Kwargs** reads `--chunk`, `--frameStart`, `--frameEnd`, `--resolutionWidth`, `--resolutionHeight` and `--currentFile` from the command line, and logs missing ones. **Collect Celaction Instances** creates the `workfile` instance, with one `scn` representation, and the `render` instance, marked for the farm. **Collect Render Path** resolves the output folder and file path of the rendered images from the `publish` anatomy template named in the [Collect Render Path](settings.md#collect-render-path) settings, with a frame-number placeholder, creates the folder, and resolves the folder of the metadata job file when that template exists.
- **Validate**: the addon has no validators of its own; core's [shared validators](../core/pipeline.md#shared-validators) run as usual.
- **Integrate**: core integrates the workfile. **Version Up Scene**, optional and active by default, copies the workfile to the next version and registers it on the AYON server.

### Farm rendering

The `render` instance is submitted by the **Submit CelAction to Deadline** plugin of the [Deadline addon](../deadline/index.md), which uses the Deadline `CelAction` plug-in. The CelAction addon itself doesn't submit jobs.

## Workfiles

CelAction scenes use the `.scn` extension. When the task has no workfile yet, the launch copies a template scene that ships with the addon (`celaction_template_scene.scn`) to the workfile path and registers the workfile on the AYON server.

## Related

- [CelAction addon](index.md)
- [CelAction addon settings](settings.md)
- [Deadline addon](../deadline/index.md)
- [Publishing](../../pipeline/publishing.md)
