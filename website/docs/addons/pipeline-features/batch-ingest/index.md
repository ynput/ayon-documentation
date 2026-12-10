---
title: BatchIngest addon
sidebar_label: Overview
description: "The AYON BatchIngest addon: the Batch Ingest creator of the Tray Publisher, how dropped folders and files become products, folders and tasks found from file paths and created on publish, attributes calculated from the source files, the Batch Ingest window, publishing, and its settings."
addon: batchingest
addon_repo: ayon-batch-ingest
addon_version: 0.3.2
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">0.3.2", traypublisher: ">=0.4.8"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-03
sources:
  - https://github.com/ynput/ayon-batch-ingest/tree/0.3.2
---

# BatchIngest addon

<AddonInfo />

The BatchIngest addon adds a **Batch Ingest** creator to the AYON [Tray Publisher](../../essentials/traypublisher/index.md), for coordinators and artists who publish many files at once, such as vendor deliveries, plates or one exported clip per shot. Dropped folders and files are grouped into products by a preset from the settings, checked and edited in the Batch Ingest window, and published with the regular **Publish** button of the Tray Publisher.

## Requirements

- AYON server 1.1.2 or newer.

## Features

- **Products from folders and files**: dropped folders and single files grouped into products and representations by named presets, see [How files become products](#how-files-become-products).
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
- **Media source folders or files**: folders and single files, several at a time, dropped into the field. A dropped file is used on its own, as a media file: a CSV or JSON file is not read as a list. A dropped frame of an image sequence brings the whole sequence.

Each enabled product of the window becomes one instance. Its product base type comes from the matched product definition, and its name from the Product Name profiles of the project, from the variant and the folder and task, also when they are created on publish. A name typed in the window is kept when the folder or task changes.

### How files become products

The rules come from the selected preset (see [Presets](settings.md#presets)):

1. Files and folders whose path relative to the dropped folder matches an **Ignored path patterns** regex are skipped. For a dropped file, that path is the name of its folder and its file name, so a folder above the dropped items, such as a hidden one, can't hide them.
2. Files of one dropped folder, or files dropped together from one folder, that share a base name and a version (for example `beauty_v003.1001.exr` and `preview/beauty_v003.mov`) are grouped, also across subfolders. A frame sequence is one representation.
3. For each group, the product definitions are checked from the top. File patterns search the full path of the file, then its path relative to the dropped folder, so a rule can tell files apart by any folder above them, such as `edit/` or `review/`. The first product whose file pattern matches and whose representations accept all files of the group is used. A product without representations accepts any file, named by its extension.
4. Inside the product, each file takes the first representation, top to bottom, whose extensions and file pattern match. Text that a representation file pattern matches in the file name is not part of the product name, so `shot_v001.mp4` and `shot_v001_h264burnin.mp4` land in the same product. Files that match no rule are counted as unmatched.
5. The variant and the version follow the definition: parsed from the file name (a version such as `_v003`, or the next free version without one), always the next free version, or a locked value.

A product without an enabled file of a representation marked **Required** gets a warning in the window and can still be added.

### Folders and tasks

Without a folder hierarchy in the preset, folders must exist, and the folder and task of each product are picked in the context selector of the window. A product gets the **Default task** of its definition when the picked folder has that task.

With a [folder hierarchy](settings.md#folder-hierarchy), the folder path of each product is built from the path of its first file: tokens capture values from the path, a template names the folder and a parent path template places it under its parent folders. Each token searches the full path from the file up: the file name first, then the path from each folder above it, and the first part that matches gives the value. The value closest to the file wins, and the result is the same whether the file, its folder or a folder higher up is dropped. Frame numbers of a sequence never become token values. For example, with the tokens `sequence` (`(sq\d+)`) and `shot` (`(sh\d+)`), the folder name `{shot}` and the parent path `shots/{sequence}`, the file `sq010/sh020/plate_v001.exr` is published to the folder `/shots/sq010/sh020`.

:::tip Tie a token to its folder
The search goes above the dropped folder too, so a loose regex such as `(sh\d+)` can take its value from a server or delivery folder high up when the file and the folders below it have none. A regex tied to its folder, such as `sq010/([^/]+)/`, avoids it.
:::

A folder or task that doesn't exist is created on publish when **Folder creation** or **Task creation** is on (a new folder with a task needs both). Otherwise the cell is marked and the context has to be picked by hand.

For a folder created on publish, the Tray Publisher can't take the frame range, handles and fps from the folder, so Batch Ingest writes them to the instance: handles and fps from the project attributes (unless the attributes control sets them), the frame range of a sequence from its files, and for a video the project start frame and the length of the video. A video whose length can't be read gets an error. Existing folders keep their own attributes.

### Attributes

With the [attributes control](settings.md#attributes-control) of the preset, products get values in their published data: static values, or values calculated from variables, tokens and the source values of their files (first frame, last frame, frame count and frame rate). A value is published to the instance data, an attribute of the folder, the representation or the representation data. For example, with `frameStart` set to 1001, `{frameStart} + {_source-duration_}` gives 1151 for a video of 150 frames.

A folder attribute that differs from the attribute of an existing folder turns its cell red; **Add to Publisher** then lists the changes and asks to accept that they override the folder attributes. Attributes can be shown as editable columns in the window.

### Batch Ingest window

The window opens in front of the Tray Publisher, which can't be used until the window is closed. It lists the products found, each with its representations below. All products start disabled, unless their definition is **Default enabled**; with more than 20 products the tree starts collapsed.

![The Batch Ingest window after a delivery folder and a single edit clip were dropped: four enabled products, three render products of the shots sq010/sh010, sh020 and sh030, each with its exr sequence (frames 1001-1024) and a review mp4, sh010 and sh020 also with a review_mov with Reviewable on, and a reference product of sq020/sh050 from the dropped clip; the folders /shots/sq010/sh030 and /shots/sq020/sh050 and their tasks are in red text and frame, as they are created on publish](assets/batch-ingest-window.webp)

- **Summary**: counts of products, representations, enabled products and files that no rule matched (hover shows the list), and the number of products with problems.
- **Product rows**: **Product Base Type**, **Folder**, **Task**, **Version** and **Comment**, an editable name, and a column per editable attribute. Double-clicking **Folder** or **Task** opens the context selector, or lets the path or task name be typed for a cell that is created on publish.
- **Representation rows**: **Name** (editable), **File** (relative to the dropped folder, or the folder name and file name of a dropped file, hover for the full path), **Frames** and **Reviewable**, a toggle for representations with the `review` tag.
- **Expand all**, **Collapse all**: expand or collapse every product.
- **Add to Publisher**: adds the enabled products to the Tray Publisher as instances, after listing the folders and tasks that will be created.

Folders and files dropped on the tree replace its content. An edit to one selected row applies to all selected rows of the same level and column; products and representations are never mixed. Cells can be copied and pasted with the keyboard shortcuts or the right-click menu, and the checkbox or `Space` toggles all selected rows of a level.

Folder and Task cells show their state:

- **Red text and frame**: the folder or task doesn't exist yet and is created on publish.
- **Red background**: the folder or task doesn't exist and the preset doesn't allow creating it; an existing context has to be picked.

A red icon marks an enabled product or representation that can't be added, with the reason on hover: a missing folder or task (a task is not required for `plate` products), a typed folder path that is not valid, a video whose length can't be read for a new folder, whitespace in a name, no enabled representation, a duplicate representation name, or two products with the same folder, name and version. These must be fixed before **Add to Publisher**. A yellow warning icon marks a product that lacks a required representation.

### Publishing

The collector **Collect Batch Ingest Representations** builds the representations of the instances from the files that the rows point to: the name from the row, the extension from the file, and the tags of the representation definition. A star in the file path stands for the frame number; the collector fails when no file matches. When **Reviewable** is on, the representation gets the `review` tag and the instance the `review` family. Other tags, such as `webreview` and `passing`, come only from the representation definition. The first file becomes the source of the product, and the folder attributes of the attributes control are written to the folder.

Publishing through Deadline is not available.

## Settings

<SettingLocation uri="ayon+settings://batchingest" scope="studio project" />

The settings are the presets offered by the creator: product definitions with their representations, ignored paths, the folder hierarchy with folder and task creation, and the attributes control. They can be overridden per project. See the [settings page](settings.md).

## Related

- [Tray Publisher addon](../../essentials/traypublisher/index.md)
- [Publisher](../../../pipeline/publisher.md)
- [Product types](../../../pipeline/product-types.md)
