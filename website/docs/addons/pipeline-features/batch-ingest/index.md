---
title: BatchIngest addon
sidebar_label: Overview
description: "The AYON BatchIngest addon: the Batch Ingest creator of the Tray Publisher, how dropped files become products, folders and tasks found from file paths and created on publish, attributes calculated from the source files, the Batch Ingest window, publishing, and its settings."
addon: batchingest
addon_repo: ayon-batch-ingest
addon_version: 0.3.1
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">0.3.2", traypublisher: ">=0.4.8"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-batch-ingest/tree/0.3.1
---

# BatchIngest addon

<AddonInfo />

The BatchIngest addon adds a **Batch Ingest** creator to the AYON [Tray Publisher](../../essentials/traypublisher/index.md), for coordinators and artists who publish many files from folders at once, such as vendor deliveries or plates. The files of dropped folders are grouped into products by a preset from the settings, checked and edited in the Batch Ingest window, and published with the regular **Publish** button of the Tray Publisher.

## Requirements

- AYON server 1.1.2 or newer.

## Features

- **Products from folders**: files of dropped folders grouped into products and representations by named presets, see [How files become products](#how-files-become-products).
- **Folders and tasks from file paths**: the folder and task of each product found from its path, and created on publish when they are missing, see [Folders and tasks](#folders-and-tasks).
- **Attributes from the source files**: frame ranges and other values set as static values or calculated from the files, see [Attributes](#attributes).
- **Batch Ingest window**: a tree of the products found, with editing, copy and paste, and checks before they are added, see [Batch Ingest window](#batch-ingest-window).
- **Publishing with the Tray Publisher**: the products become Tray Publisher instances, see [Publishing](#publishing).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production). The [Tray Publisher addon](../../essentials/traypublisher/index.md) must be in the bundle too.
2. Set up the presets in the [settings](settings.md#presets): the product definitions and their representations, and, when wanted, the folder hierarchy and the attributes control.

## Pipeline

### Creator

**Batch Ingest** (`ayon.batchingest.global`) is a creator of the Tray Publisher. It doesn't create an instance of its own; it offers two attributes and then opens the Batch Ingest window:

- **Preset**: one of the presets of the settings. Without presets, it shows **No presets configured**.
- **Media source folders**: one or more folders, dropped into the field. Files and CSV or JSON lists are refused.

Each enabled product of the window becomes one instance. Its product base type comes from the matched product definition, and its name from the Product Name profiles of the project, from the variant and the folder and task, also when they are created on publish. A name typed in the window is kept when the folder or task changes.

### How files become products

The rules come from the selected preset (see [Presets](settings.md#presets)):

1. Files and folders whose path relative to the dropped folder matches an **Ignored path patterns** regex are skipped.
2. Files of one dropped folder that share a base name and a version (for example `beauty_v003.1001.exr` and `preview/beauty_v003.mov`) are grouped, also across subfolders. A frame sequence is one representation.
3. For each group, the product definitions are checked from the top. The first product whose file pattern matches and whose representations accept all files of the group is used. A product without representations accepts any file, named by its extension.
4. Inside the product, each file takes the first representation, top to bottom, whose extensions and file pattern match. Text that a representation file pattern matches in the file name is not part of the product name, so `shot_v001.mp4` and `shot_v001_h264burnin.mp4` land in the same product. Files that match no rule are counted as unmatched.
5. The variant and the version follow the definition: parsed from the file name (a version such as `_v003`, or the next free version without one), always the next free version, or a locked value.

A product without an enabled file of a representation marked **Required** gets a warning in the window and can still be added.

### Folders and tasks

Without a folder hierarchy in the preset, folders must exist, and the folder and task of each product are picked in the context selector of the window. A product gets the **Default task** of its definition when the picked folder has that task.

With a [folder hierarchy](settings.md#folder-hierarchy), the folder path of each product is built from the path of its first file: tokens capture values from the path, a template names the folder and a parent path template places it under its parent folders. For example, with the tokens `sequence` (`(sq\d+)`) and `shot` (`(sh\d+)`), the folder name `{shot}` and the parent path `shots/{sequence}`, the file `sq010/sh020/plate_v001.exr` is published to the folder `/shots/sq010/sh020`.

A folder or task that doesn't exist is created on publish when **Folder creation** or **Task creation** is on (a new folder with a task needs both). Otherwise the cell is marked and the context has to be picked by hand.

For a folder created on publish, the Tray Publisher can't take the frame range, handles and fps from the folder, so Batch Ingest writes them to the instance: handles and fps from the project attributes (unless the attributes control sets them), the frame range of a sequence from its files, and for a video the project start frame and the length of the video. A video whose length can't be read gets an error. Existing folders keep their own attributes.

### Attributes

With the [attributes control](settings.md#attributes-control) of the preset, products get values in their published data: static values, or values calculated from variables, tokens and the source values of their files (first frame, last frame, frame count and frame rate). A value is published to the instance data, an attribute of the folder, the representation or the representation data. For example, with `frameStart` set to 1001, `{frameStart} + {_source-duration_}` gives 1151 for a video of 150 frames.

A folder attribute that differs from the attribute of an existing folder turns its cell red; **Add to Publisher** then lists the changes and asks to accept that they override the folder attributes. Attributes can be shown as editable columns in the window.

### Batch Ingest window

The window opens in front of the Tray Publisher, which can't be used until the window is closed. It lists the products found, each with its representations below. All products start disabled, unless their definition is **Default enabled**; with more than 20 products the tree starts collapsed.

<!-- screenshot: Batch Ingest window with products and representations -->

- **Summary**: counts of products, representations, enabled products and files that no rule matched (hover shows the list), and the number of products with problems.
- **Product rows**: **Product Base Type**, **Folder**, **Task**, **Version** and **Comment**, an editable name, and a column per editable attribute. Double-clicking **Folder** or **Task** opens the context selector, or lets the path or task name be typed for a cell that is created on publish.
- **Representation rows**: **Name** (editable), **File** (relative to the dropped folder, hover for the full path), **Frames** and **Reviewable**, a toggle for representations with the `review` tag.
- **Expand all**, **Collapse all**: expand or collapse every product.
- **Add to Publisher**: adds the enabled products to the Tray Publisher as instances, after listing the folders and tasks that will be created.

Another folder dropped on the tree replaces its content. An edit to one selected row applies to all selected rows of the same level and column; products and representations are never mixed. Cells can be copied and pasted with the keyboard shortcuts or the right-click menu, and the checkbox or `Space` toggles all selected rows of a level.

Folder and Task cells show their state:

- **Red text and frame**: the folder or task doesn't exist yet and is created on publish.
- **Red background**: the folder or task doesn't exist and the preset doesn't allow creating it; an existing context has to be picked.

A red icon marks an enabled product or representation that can't be added, with the reason on hover: a missing folder or task (a task is not required for `plate` products), a typed folder path that is not valid, a video whose length can't be read for a new folder, whitespace in a name, no enabled representation, a duplicate representation name, or two products with the same folder, name and version. These must be fixed before **Add to Publisher**. A yellow warning icon marks a product that lacks a required representation.

### Publishing

The collector **Collect Batch Ingest Representations** builds the representations of the instances from the files that the rows point to: the name from the row, the extension from the file, and the tags of the representation definition. A star in the file path stands for the frame number; the collector fails when no file matches. When **Reviewable** is on, the representation gets the `review` tag and the instance the `review` family, and `mp4` and `mov` files also get the `webreview` and `passing` tags. The first file becomes the source of the product, and the folder attributes of the attributes control are written to the folder.

Publishing through Deadline is not available.

## Settings

<SettingLocation uri="ayon+settings://batchingest" scope="studio project" />

The settings are the presets offered by the creator: product definitions with their representations, ignored paths, the folder hierarchy with folder and task creation, and the attributes control. They can be overridden per project. See the [settings page](settings.md).

## Related

- [Tray Publisher addon](../../essentials/traypublisher/index.md)
- [Publisher](../../../pipeline/publisher.md)
- [Product types](../../../pipeline/product-types.md)
