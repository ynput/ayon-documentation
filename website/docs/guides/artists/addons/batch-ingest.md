---
title: "Publish a folder of files"
sidebar_label: "Batch Ingest"
description: "How to publish a vendor delivery with Batch Ingest: drop a folder, check what AYON recognized, and fix what's marked."
icon: ayon
help_article: 8591610
guide_for: batch-ingest
---

# Publish a folder of files

A vendor sends a folder with three hundred files, and their names already say what they are. Batch Ingest reads those names and sorts them for you.

:::note

Batch Ingest needs a subscription that includes it. An admin also has to set up a **preset** first, which explains your vendor's file names to AYON.

:::

## Drop the folder

Open the **Tray Publisher** from the AYON icon in the tray, choose your project, and pick **Batch Ingest**. Choose the preset for this vendor, drop the folder, and click **Create**.

## Check what AYON made of it

You get a table with everything it recognized.

![The Batch Ingest window](../../../reference/addons/batch-ingest/assets/batch-ingest-window.webp)

Take a minute for this step. Turn on what you want to publish, and look at the **Folder**, **Task** and **Version** columns. Double-click a cell to change it. If a whole block is wrong, select the rows and edit one of them, and the others follow.

At the bottom, there's a number of files that **didn't fit** the preset. Hover over it to see which ones. It's often a typo in a file name.

**The marks mean:**

- **Green text:** this shot or task doesn't exist yet and will be created. That's fine for a new shot, but not for `sh0100` instead of `sh010`.
- **Red background:** the shot or task doesn't exist, and won't be created. Choose another one. On other columns, the value differs from the one the shot already has.
- **Red icon:** this can't be published. Hover over it to see why.
- **Yellow icon:** an expected file is missing. You can still publish the rest.

## Publish

Click **Add to Publisher**. If new shots will be created, you see them first. Then click **Publish** in the Tray Publisher.

## Learn more

- [Batch Ingest addon](../../../reference/addons/batch-ingest/index.md): how files become products, and every part of the window.
