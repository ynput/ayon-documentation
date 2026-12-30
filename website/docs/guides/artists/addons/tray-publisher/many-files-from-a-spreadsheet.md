---
title: "Many files from a spreadsheet"
sidebar_label: "Many files from a spreadsheet"
description: "How to publish many files at once with a CSV in the Tray Publisher: the columns, several formats in one version, and missing folders."
---

# Many files from a spreadsheet

For five files, you drag and drop. For two hundred, you write a list and let AYON work through it.

## Write the list

Make a spreadsheet with one row for each file, and save it as CSV. These columns have to be there:

| Column | What to write |
|---|---|
| File Path | The file, relative to the CSV |
| Folder Path | The shot or asset it belongs to |
| Task Name | The task |
| Frame Start, Frame End | The frames of the shot |
| Handle Start, Handle End | The handles |
| FPS | The frame rate |

You'll usually want these as well: **Product Type** and **Variant** to say what it is, and **Version**. Leave the version empty to get the next one.

**Two formats of the same thing?** Write two rows that only differ in the file and the representation. They become one version with both.

## Publish it

Open the Tray Publisher, choose **CSV Ingest**, and drop the file.

![CSV Ingest](../assets/tray-publisher/tray-publisher-08.webp)

Click **Create**. Every row becomes a product, and AYON tells you if a file is missing or a column is wrong. Look through the list, then click **Publish**.

Shots that don't exist yet can be created along the way, if your studio allows it.

:::tip

Does the same vendor send you something every week? Ask them to fill in the CSV. Your admin can also run this without a window, whenever a new delivery arrives.

:::
