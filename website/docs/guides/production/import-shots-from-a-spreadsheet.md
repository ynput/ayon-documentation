---
title: Import shots from a spreadsheet
description: "How to create the shots and tasks of an AYON project from a CSV file, an Excel sheet or cells copied from a spreadsheet: upload, map the columns, review the values, preview and import."
---

# Import shots from a spreadsheet

This guide creates the folders and tasks of a project from a spreadsheet, such as a shot list or an export of another production tracker. The columns don't need AYON's names: they are matched during the import.

**Before starting:** the project exists, and the account importing is a manager or an admin, or may create entities in the project. The spreadsheet has one row per folder or task, with a column for its path and one that says whether it is a folder or a task.

| Path | Kind | Type | Status |
|---|---|---|---|
| `/shots/sh010` | folder | Shot | Not ready |
| `/shots/sh010/comp` | task | Compositing | Not ready |

## 1. Upload the file

1. Open the project on its **Overview** page and choose **Import / Export > Import**.
2. Drop the `.csv` or `.xlsx` file on the dialog, or copy the cells in the spreadsheet and paste them with `Ctrl+V`.
3. For an Excel file with several sheets, choose the sheet.
4. Click **Next**.

**Download template** gives a file with the expected columns to start from.

![The Upload file stage of the import dialog](../../reference/web-ui/assets/import-csv/upload.webp)

## 2. Map the columns

Columns with a name that AYON knows are matched already. For each one marked in red:

- choose **Map** and pick the AYON field under **Target**, or
- choose **Skip** if the column isn't needed.

**Path** and **Entity type** are required. Click **Continue** when all columns are resolved.

![The Map columns stage, with Shot mapped to Path and Vendor ID skipped](../../reference/web-ui/assets/import-csv/map-columns.webp)

## 3. Review the values

Check the values of each column in the **Columns** list. For a value that AYON doesn't know:

- **Map** it to an existing one, for example `Medium` to **Normal**, or
- **Create** it, for example a new status, or
- **Skip** it.

![The Review values stage, with priorities being mapped](../../reference/web-ui/assets/import-csv/review-values.webp)

## 4. Preview and import

1. Check the counters. Nothing is written yet. Hover **Errors** and **Skipping** to see the rows and the reasons.
2. If something is wrong, go **Back** and change the mapping.
3. Click **Import data**.

![The Preview result stage with its counters](../../reference/web-ui/assets/import-csv/preview.png)

## Import the same sheet again

A row with the path of an existing folder or task updates it, so an updated shot list can be imported again without making duplicates. To only change existing shots and never create new ones, set **Import** to **Update only** in the first step.

## Learn more

- [Import CSV](../../reference/web-ui/dialogs/import-csv.md): every option, the columns that can be imported, and importing lists and users.
- [Breaking down the work](build-the-shots-and-assets.md): the other ways to fill a project.
