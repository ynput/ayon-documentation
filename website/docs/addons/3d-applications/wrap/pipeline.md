---
title: Wrap pipeline
sidebar_label: Pipeline
description: "How AYON works with Faceform Wrap: the launch hooks, template workfiles, load placeholders filled at launch, AYON_ write nodes, the products created and published through the Tray Publisher, and the Scene Inventory. The addon has not been released yet."
addon: wrap
addon_repo: ayon-wrap
addon_version: 0.0.3
addon_flags: [unreleased]
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-wrap/tree/develop
---

# Wrap pipeline

<AddonInfo />

How AYON works with Wrap: how the [Wrap addon](index.md) prepares a workfile before Wrap starts, how placeholders load AYON products, and how saved workfiles are published. Wrap has no AYON menu: the work happens in launch hooks, in the Scene Inventory shown before Wrap opens, and in the Tray Publisher.

:::note Unreleased
The addon has not been released yet. This page describes the development version `0.0.3`.
:::

## Launching Wrap

Launching Wrap through the AYON launcher runs these hooks, in this order:

| Order | Hook | What it does |
|---|---|---|
| 10 | Multiple templates | When a profile of [Multiple templates per task](settings.md#multiple-templates-per-task) matches the task, opens a Workfiles dialog where the artist picks a template workfile. The launch fails when the chosen file does not exist. |
| 20 | Launch arguments | Starts Wrap through an AYON Python script, with the workfile path as argument. |
| 25 | Replace placeholders | Fills the load placeholders of the workfile, see [Load placeholders](#load-placeholders). |

Before Wrap opens, the [Scene Inventory](../../../pipeline/scene-inventory.md) shows the products that the placeholders loaded. Wrap starts when that window is closed.

The template of the first workfile of a task comes from the [Workfile builder](settings.md#workfile-builder) settings, which the core addon applies: only the first workfile version is created from a template. The workfile extension is `.wrap`.

## Load placeholders

A Read node is a placeholder when its **File name** parameter starts with `AYON.`. The value has the form `AYON.<folder>.<product>.<version>.<representation>`:

| Part | Meaning |
|---|---|
| `AYON` | The fixed prefix that marks a placeholder. |
| `<folder>` | `{currentFolder}`, the folder of the launch context. |
| `<product>` | The product name, for example `modelMain`. |
| `<version>` | `{latest}`, `{hero}`, or a version number. |
| `<representation>` | The name of the representation to load, for example `abc`. |

For example, `AYON.{currentFolder}.modelMain.{latest}.abc` loads the latest `abc` representation of `modelMain` of the current folder. Placeholders load products of the current folder only.

Each placeholder is replaced by the path of the representation when the workfile is opened, and the loaded items are recorded in an `AYON_NODE_METADATA` entry of the workfile, which must stay in the file. Items that were already resolved are updated on later launches. When a placeholder can't be resolved, for example because the product or representation is missing, a warning is logged and the node keeps its value.

Write nodes whose name starts with `AYON_` get the version in their output path updated to the version of the workfile: a `{version}` token, or an existing `v###` pattern.

## Products

Publishing is semi-manual: the artist saves the Wrap workfile, then creates instances from it in the [Tray Publisher](../../essentials/traypublisher/index.md) with the **Wrap** creator. The creator reads the workfile and makes one instance for each write node whose name starts with `AYON_`, plus one workfile instance.

A write node name has the form `AYON_<productName>_<extension>`, for example `AYON_modelMain_abc`. The name must have exactly three parts separated by `_`, and the product name must start with one of the product types below, which decides the product type of the instance:

| Product type | Creator | Used for |
|---|---|---|
| `model` | **Wrap model** | Product names starting with `model`. |
| `dataTransform` | **Wrap dataTransform** | Product names starting with `dataTransform`. |
| `dataPD` | **Wrap dataPD** | Product names starting with `dataPD`. |
| `render` | **Wrap render** | Product names starting with `render`. |
| `image` | **Wrap image** | Product names starting with `image`. |
| `workfile` | **Wrap workfile** | The workfile itself, created for each workfile. |

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md). The Wrap plugins run in the Tray Publisher:

| Plugin | What it does |
|---|---|
| **Collect Wrap Unique Products** | Merges instances that share a product name, for example write nodes with different output extensions, into the first one as extra representations. |
| **Collect Executable Path** | Finds the installed Wrap executable from the Applications settings. |
| **Collect Wrap Workfile** | Adds the workfile as the representation of the workfile instance. |
| **Extract Compute Nodes** | Sets the timeline of the workfile to the frame range of the folder and the output path of each `AYON_` node, computes the workfile with `WrapCmd compute`, and publishes the files each node writes as its representations. |
| **Increment Workfile** (optional) | Saves a copy of the workfile with the next version number after a successful publish. |

Wrap can't compute a single node, so all write nodes of the workfile are computed on every publish. A `{version}` token in the **File name** of a write node keeps the output of each run in its own folder. When the output path starts with `$PROJECT_DIR`, the files are written next to the workfile, otherwise to a temporary folder.

## Loading

The addon has one loader, **Load file**, for `image`, `plate`, `render`, `prerender`, `review` and `model` products. It does not load products by itself, since loading is done by the placeholders. It serves the Scene Inventory, where the artist changes the version of a loaded item before Wrap opens.

## Related

- [Wrap addon](index.md)
- [Wrap addon settings](settings.md)
- [Tray Publisher addon](../../essentials/traypublisher/index.md)
- [Scene Inventory](../../../pipeline/scene-inventory.md)
