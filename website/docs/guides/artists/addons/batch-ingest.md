---
title: "Publishing files with Batch Ingest"
sidebar_label: "Batch Ingest"
description: "How to publish many files at once with Batch Ingest in the AYON Tray Publisher, such as a vendor delivery: drop the folder, check the products found, fix problems and publish."
icon: ayon
help_article: 8591610
---

# Publishing files with Batch Ingest

This guide publishes a folder of files, such as a vendor delivery, plates or one clip per shot, in one go.

**Before starting:** an admin has added the Batch Ingest and Tray Publisher addons and set up a preset, which says how files become products, see the [settings](../../../addons/batch-ingest/settings.md#presets).

:::note

The Batch Ingest addon needs a subscription that includes it.

:::

## 1. Drop the files

1. Open the **Tray Publisher** from the AYON tray menu and choose the project.
2. On the **Create** tab, choose **Batch Ingest**.
3. Choose the **Preset**. **No presets configured** means that an admin has to set one up first.
4. Drop folders or single files into **Media source folders or files**. One frame of an image sequence brings the whole sequence.
5. Click **Create**. The Batch Ingest window opens with the products it found.

## 2. Check the products

![The Batch Ingest window with the products found in a delivery folder: their product base type, folder, task, version and representations](../../../addons/batch-ingest/assets/batch-ingest-window.webp)

1. Turn on the products to publish. They start turned off, unless the preset turns them on.
2. Check the **Folder**, **Task** and **Version** of each product. Double-click a folder or task to change it.
3. To change several rows at once, select them and edit one of them, or copy and paste cells.
4. Look at the summary for files that no rule matched. Hover it to see the list.

## 3. Publish

1. Click **Add to Publisher**. If folders or tasks will be created, they are listed first.
2. In the Tray Publisher, click **Publish**.

## If something is marked

| Mark | Meaning | What to do |
|---|---|---|
| Red text and frame | The folder or task doesn't exist yet and is created on publish. | Check that the name is right. |
| Red background | The folder or task doesn't exist, and the preset doesn't create it. | Double-click the cell and choose an existing one. |
| Red icon | The product can't be added. | Hover the icon for the reason, and fix it. |
| Yellow icon | A file that the preset requires is missing. | Check the delivery. The product can still be added. |

## Learn more

- [Batch Ingest addon](../../../addons/batch-ingest/index.md): how files become products, folders and tasks, and every part of the window.
- [Publishing with the Tray Publisher](tray-publisher.md): publishing other files without an application.
