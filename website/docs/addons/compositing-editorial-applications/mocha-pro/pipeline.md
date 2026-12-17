---
title: Mocha Pro pipeline
sidebar_label: Pipeline
description: "How AYON works with the Mocha Pro standalone application: where AYON stores its data in the project, the AYON menu, the track points, shape data and workfile products, publishing through Mocha's exporters, loading clips and troubleshooting."
addon: mocha
addon_repo: ayon-mocha
addon_version: 1.1.1
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-mocha/tree/1.1.1
---

# Mocha Pro pipeline

<AddonInfo />

How AYON works in the standalone Mocha Pro application: the menu the [Mocha Pro addon](index.md) adds, how tracking and shape data are published through Mocha's own exporters, how clips are loaded, and where AYON keeps its data in the project. The shared tools are described on their own pages; only the Mocha Pro-specific behavior is here.

## Menus

### AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) in the Mocha Pro main window has the context line, the AYON tools, the workfile action **Reset Frame Range and FPS**, which sets the project length, first frame offset and frame rate from the `frameStart`, `frameEnd` and `fps` of the current task, and **Experimental Tools...**. Its label can be changed with the `AYON_MENU_LABEL` environment variable.

The integration starts through the `MOCHA_INIT_SCRIPT` environment variable, which the launch sets to the AYON startup folder, replacing a value set by the studio. Only the standalone application is supported, not the Mocha Pro plugins for other applications.

## Products

The creators of the [Publisher](../../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `trackpoints` | **Track Points** | The tracking data of the chosen layers, written by one or more Mocha tracking exporters. |
| `matteshapes` | **Shape Data** | The shapes of the chosen layers, written by one or more Mocha shape exporters. |
| `workfile` | Created automatically | The `.mocha` project, with the variant `Main`. |

## Creating products

Products are created on the [create tab](../../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). **Track Points** and **Shape Data** have these attributes:

- **Layers**: the project layers to export.
- **Exporter format**: one or more exporters; their outputs are published in the same version. The preselected exporters come from the [settings](settings.md), per Mocha version.
- **Layer mode**: **Selected layers** or **All layers**.

**Track Points** adds the exporter options **Frame time** (default 0), **Invert** and **Remove lens distortion** (both off by default). Not all options apply to all exporters.

The Publisher lists the exporters of the running Mocha, and preselects the ones of the [settings](settings.md) for that Mocha version. Tracking formats include After Effects, Nuke, Flame, Fusion, Silhouette, Alembic and HitFilm outputs; shape formats include After Effects, Nuke, Flame, Fusion, Premiere and Silhouette outputs.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Mocha Pro adds.

### What a publish does

- **Collect**: the Mocha project, the paths of the Mocha executable, its Python and its `mochaexport.py` script (Windows, macOS and Linux layouts), and the instances.
- **Validate**: core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run, and:
  - **Validate Exporters and Layers** (`matteshapes`, `trackpoints`) fails when no layer is set or no exporter is selected.
  - **Validate Trackpoint Layers** (`trackpoints`) fails when no layer is set or the exporter list is empty.
- **Extract**: **Export Tracking Points** and **Export Shapes** run the selected exporters. Each exporter becomes one representation, named after the exporter. When an exporter writes several single files, they are added as resources and a manifest file is published as the representation. An exporter that writes both several sequences and single files is rejected. The current `.mocha` file is published as the workfile.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load Trackable Clip** | Image files of any product | Re-links the project's default trackable clip to the published files and sets its frame size. A Mocha project has one trackable clip, so each load replaces the source of that clip. |
| **Load Clip** | Image files of any product | A separate, detached clip. |

### Scene Inventory

The [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded clips, to update, switch or remove them.

## Workfiles

Mocha projects (`.mocha`) are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...** in the AYON menu).

### Where AYON stores its data

Mocha Pro has no place for custom metadata, so the addon stores the AYON context, the publish instances and the loaded containers as JSON in the project notes of the Mocha project, between the markers `AYON_CONTEXT::` and `::AYON_CONTEXT_END`. The notes field is therefore not available for other uses.

:::caution Don't edit the AYON data in the project notes
Changing the text between the markers breaks the publish instances and the loaded containers.
:::

## Troubleshooting

- **The project notes look like JSON**: they hold the AYON data, see [Where AYON stores its data](#where-ayon-stores-its-data).
- **Validate Exporters and Layers fails**: choose at least one layer and one exporter on the instance in the Publisher.
- **The AYON tools are slow to open**: Mocha runs Python in intervals, 300 ms by default. On Windows, a lower value, such as 30, can be set as an integer `Python.VentilateInterval_msec` under `HKEY_CURRENT_USER\Software\BorisFX\Mocha Pro <version>` in the registry, for the Mocha version in use, see the [Mocha Python guide](https://borisfx.com/documentation/mocha/12.0.0/python-guide/#_optimizing_threaded_python_in_mocha).
- **Mocha Pro inside another application**: only the standalone application is supported, not the Mocha Pro plugins.

## Related

- [Mocha Pro addon](index.md)
- [Mocha Pro addon settings](settings.md)
- [Silhouette addon](../silhouette/index.md)
