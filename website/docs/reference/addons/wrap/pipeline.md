---
title: Wrap pipeline
sidebar_label: Pipeline
description: "How AYON works with Faceform Wrap: the launch, template workfiles, load placeholders filled at launch, AYON_ write nodes, the products created and published through the Tray Publisher, the Scene Inventory and troubleshooting. The addon has not been released yet."
addon: wrap
addon_repo: ayon-wrap
addon_version: 0.0.3
addon_flags: [unreleased]
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-wrap/tree/develop
---

# Wrap pipeline

<AddonInfo />

How AYON works with Wrap: how the [Wrap addon](index.md) prepares a workfile before Wrap starts, how placeholders load AYON products, and how saved workfiles are published. Wrap has no Python API, so it has no AYON menu: the work happens at launch, in the Scene Inventory shown before Wrap opens, and in the Tray Publisher.

:::note Unreleased
The addon has not been released yet. This page describes the development version `0.0.3`.
:::

## How the integration works

Wrap has no Python API, so AYON can't run inside it. The addon works on the `.wrap` workfile instead, before Wrap opens and after the artist saves it. Two kinds of nodes in the workfile connect it to AYON: Read nodes with load placeholders, and write nodes named `AYON_<productName>_<extension>`. Both are usually prepared in template workfiles, so the templates set what a task loads and publishes:

1. **Templates**: template workfiles are prepared by hand in Wrap. Their Read nodes hold [load placeholders](#load-placeholders) in their **File name**, and their `AYON_` write nodes set the products to publish and, in their **File name**, the export path of each output. The templates are set per task in the [Workfile builder](settings.md#workfile-builder) settings, or several per task in [Multiple templates per task](settings.md#multiple-templates-per-task). The addon reads them from their path, so that path must be reachable from every workstation.
2. **Launch**: the first workfile of a task is created from a template. The launch replaces each placeholder with the path of a published file, shows the Scene Inventory, and opens Wrap, see [Launching Wrap](#launching-wrap).
3. **Work**: the artist works in Wrap and saves the workfile.
4. **Publish**: in the Tray Publisher, the saved workfile is dropped on the **Wrap** creator, which makes an instance for each `AYON_` write node. The publish computes the workfile with `WrapCmd`, which writes each output to its export path, and publishes the files, see [Creating products](#creating-products) and [Publishing](#publishing).

## Launching Wrap

Wrap is started from the AYON launcher. Before it opens, the launch:

1. Offers a choice of templates: when a profile of [Multiple templates per task](settings.md#multiple-templates-per-task) matches the task, a Workfiles dialog opens where the artist picks a template workfile. The launch fails when the chosen file doesn't exist.
2. Fills the load placeholders of the workfile, see [Load placeholders](#load-placeholders).
3. Shows the [Scene Inventory](../../pipeline/scene-inventory.md) with the products that the placeholders loaded, see [Scene Inventory](#scene-inventory). Wrap starts when that window is closed.

Wrap itself is started through an AYON Python script, with the workfile path as argument.

## Products

The **Wrap** creator of the [Tray Publisher](../traypublisher/index.md) makes these products from a saved workfile:

| Product base type | Creator | What is published |
|---|---|---|
| `model` | **Wrap model** | The output of an `AYON_` write node whose product name starts with `model`. |
| `dataTransform` | **Wrap dataTransform** | The output of a write node whose product name starts with `dataTransform`. |
| `dataPD` | **Wrap dataPD** | The output of a write node whose product name starts with `dataPD`. |
| `render` | **Wrap render** | The output of a write node whose product name starts with `render`. |
| `image` | **Wrap image** | The output of a write node whose product name starts with `image`. |
| `workfile` | **Wrap workfile** | The workfile itself, created for each workfile. |

## Creating products

Publishing is semi-manual: the artist saves the Wrap workfile, then, in the Tray Publisher, selects the context, drops the workfile on the **Wrap** creator and creates the instances. The creator reads the workfile and makes one instance for each write node whose name starts with `AYON_`, plus one workfile instance. Write nodes without the prefix aren't published.

:::warning Not listed with Core 1.11.0
With Core 1.11.0, the Publisher doesn't list the creators of this version: they lack the product base type that Core now requires. Publish from Wrap with a bundle that has Core 1.10.
:::

A write node name has the form `AYON_<productName>_<extension>`, for example `AYON_modelMain_abc`. The name must have exactly three parts separated by `_`, and the product name must start with one of the product types in [Products](#products), which decides the product type of the instance.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); the Wrap plugins run in the Tray Publisher.

### What a publish does

- **Collect**: instances that share a product name, for example write nodes with different output extensions, are merged into the first one as extra representations (**Collect Wrap Unique Products**). The installed Wrap executable is found from the Applications settings, and the workfile is added as the representation of the workfile instance.
- **Extract**: **Extract Compute Nodes** sets the timeline of the workfile to the frame range of the folder and the output path of each `AYON_` node, computes the workfile with `WrapCmd compute`, and publishes the files each node writes as its representations.
- **Integrate**: after a successful publish, **Increment Workfile**, which is optional, saves a copy of the workfile with the next version number.

Wrap can't compute a single node, so all write nodes of the workfile are computed on every publish. A `{version}` token in the **File name** of a write node keeps the output of each run in its own folder, for example `$PROJECT_DIR/{version}/Frame######.obj`. When the output path starts with `$PROJECT_DIR`, the files are written next to the workfile, otherwise to a temporary folder.

## Loading

### Load placeholders

Products are loaded by placeholders in the workfile. A Read node is a placeholder when its **File name** parameter starts with `AYON.`. The value has the form `AYON.<folder>.<product>.<version>.<representation>`:

- `AYON`: the fixed prefix that marks a placeholder.
- `<folder>`: `{currentFolder}`, the folder of the launch context. Placeholders load products of the current folder only.
- `<product>`: the product name, for example `modelMain`.
- `<version>`: `{latest}`, `{hero}`, or a version number.
- `<representation>`: the name of the representation to load, for example `abc`.

For example, `AYON.{currentFolder}.modelMain.{latest}.abc` loads the latest `abc` representation of `modelMain` of the current folder. Any number of Read nodes can be placeholders.

Each placeholder is replaced by the path of the representation when the workfile is opened, and the loaded items are recorded in an `AYON_NODE_METADATA` entry of the workfile. Items that were already resolved are updated on later launches. When a placeholder can't be resolved, for example because the product or representation is missing, a warning is logged and the node keeps its value.

### Scene Inventory

The addon has one loader, **Load file**, for `image`, `plate`, `render`, `prerender`, `review` and `model` products. It doesn't load products by itself, since loading is done by the placeholders. It serves the [Scene Inventory](../../pipeline/scene-inventory.md) shown before Wrap opens, which lists the loaded items.

:::warning Changing the version fails
With the current Core addon, changing the version of a loaded item in the Scene Inventory stops with an error. To use another version, change the placeholder in the node.
:::

## Workfiles

### Template workfiles

The template of the first workfile of a task comes from the [Workfile builder](settings.md#workfile-builder) settings, which the core addon applies: only the first workfile version is created from a template. Templates are prepared by hand in Wrap, with load placeholders in their Read nodes. The workfile extension is `.wrap`.

### AYON-managed workfiles

Workfiles that AYON manages have `AYON` in their node names and output paths. Write nodes whose name starts with `AYON_` get the version in their output path updated to the version of the workfile: a `{version}` token, or an existing `v###` pattern.

:::caution Keep the `AYON_NODE_METADATA` node
It holds the loaded items of the workfile. Without it, AYON can't update the loaded products.
:::

## Troubleshooting

- **Wrap doesn't open after the launch**: the Scene Inventory is still open. Close it, and Wrap starts.
- **A placeholder keeps its `AYON.` value**: the product, version or representation it names is missing in the current folder. Check the placeholder against the published products.
- **A write node isn't published**: its name doesn't follow `AYON_<productName>_<extension>`, or the product name doesn't start with a supported product type.

## Related

- [Wrap addon](index.md)
- [Wrap addon settings](settings.md)
- [Tray Publisher addon](../traypublisher/index.md)
- [Scene Inventory](../../pipeline/scene-inventory.md)
