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

How AYON works in the standalone Mocha Pro application: the menu the [Mocha Pro addon](index.md) adds, how tracking and shape data are published through Mocha's own exporters, and how clips are loaded. The shared tools are described on their own pages; only the Mocha Pro-specific behavior is here.

## Where AYON stores its data

Mocha Pro has no place for custom metadata, so the addon stores the AYON context, the publish instances and the loaded containers as JSON in the project notes of the Mocha project, between the markers `AYON_CONTEXT::` and `::AYON_CONTEXT_END`. The notes field is therefore not available for other uses.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) in the Mocha Pro main window has these entries. Its label can be changed with the `AYON_MENU_LABEL` environment variable.

- **Current Context**: a disabled entry with the folder path and task name.
- **Create...**, **Load...**, **Publish...**, **Manage...** and **Work Files...**: the [Publisher](../../../pipeline/publisher.md) on its create or publish tab, the [Loader](../../../pipeline/loader.md), the [Scene Inventory](../../../pipeline/scene-inventory.md) and the [Workfiles tool](../../../pipeline/workfiles.md).
- **Reset Frame Range and FPS**: sets the project length, first frame offset and frame rate from the `frameStart`, `frameEnd` and `fps` of the current task.
- **Experimental Tools...**: the [Experimental tools](../../../pipeline/experimental-tools.md) window.

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `trackpoints` | **Track Points** | The tracking data of the chosen layers, written by one or more Mocha tracking exporters. |
| `matteshapes` | **Shape Data** | The shapes of the chosen layers, written by one or more Mocha shape exporters. |
| `workfile` | Created automatically | The `.mocha` project, with the variant `Main`. |

**Track Points** and **Shape Data** have these attributes in the Publisher:

- **Layers**: the project layers to export.
- **Exporter format**: one or more exporters; their outputs are published in the same version. The preselected exporters come from the [settings](settings.md), per Mocha version.
- **Layer mode**: **Selected layers** or **All layers**.

**Track Points** adds the exporter options **Frame time** (default 0), **Invert** and **Remove lens distortion** (both off by default). Not all options apply to all exporters.

The exporters are mapped per Mocha version (2024.5 and 2025) from a display name to the Mocha exporter ID. Tracking formats include After Effects, Nuke, Flame, Fusion, Silhouette, Alembic and HitFilm outputs; shape formats include After Effects, Nuke, Flame, Fusion, Premiere and Silhouette outputs.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Mocha Pro adds.

- **Collect**: the Mocha project, the paths of the Mocha executable, its Python and its `mochaexport.py` script (Windows, macOS and Linux layouts), and the instances.
- **Validate**: **Validate Exporters and Layers** (`matteshapes`, `trackpoints`) fails when no layer is set or no exporter is selected; **Validate Trackpoint Layers** (`trackpoints`) fails when no layer is set or the exporter list is empty. Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.
- **Extract**: **Export Tracking Points** and **Export Shapes** run the selected exporters. Each exporter becomes one representation, named after the exporter. When an exporter writes several single files, they are added as resources and a manifest file is published as the representation. An exporter that writes both several sequences and single files is rejected.
- **Workfile**: the current `.mocha` file is published.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu). Both loaders accept image files of any product:

| Loader | Creates |
|---|---|
| **Load Trackable Clip** | Re-links the project's default trackable clip to the published files and sets its frame size. A Mocha project has one trackable clip, so each load replaces the source of that clip. |
| **Load Clip** | A separate, detached clip. |

Loaded clips are listed in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**), where they can be updated, switched and removed.

## Troubleshooting

- **The project notes look like JSON**: they hold the AYON data, see [Where AYON stores its data](#where-ayon-stores-its-data). Editing the text between the markers breaks the instances and containers.
- **Validate Exporters and Layers fails**: choose at least one layer and one exporter on the instance in the Publisher.
- **Mocha Pro inside another application**: only the standalone application is supported, not the Mocha Pro plugins.

## Related

- [Mocha Pro addon](index.md)
- [Mocha Pro addon settings](settings.md)
- [Silhouette addon](../silhouette/index.md)
