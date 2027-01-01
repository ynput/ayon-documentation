---
title: ArchivalTool tab
sidebar_label: ArchivalTool tab
description: "The ArchivalTool tab that the ArchivalTool addon adds to AYON projects: the list of analyses with their status, what an analysis would delete and keep and why, the switches for deleting, the delete run and its results."
addon: archival_tool
addon_repo: ayon-archival-tool
addon_version: 0.1.3
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-31
ui_purpose: "Analyses folders of a project for old versions and work files, shows what can be deleted, and deletes it."
ui_location: "Project tab row > ArchivalTool"
ui_access: "Administrators"
sources:
  - https://github.com/ynput/ayon-archival-tool/tree/0.1.3/frontend/src
---

# ArchivalTool tab

<PageInfo />

<!-- screenshot: ArchivalTool tab with an analysis selected -->

The ArchivalTool addon adds this tab to every project. It starts analyses, lists them, shows what each would delete and keep, and deletes. How the analysis and the delete run work is described on the [addon page](index.md#analysis). Users who are not administrators see **Only administrators can use Archival Tool**.

## List of analyses

The list on the left has the analyses of the project, newest first, each with its folders, its status, the user and the time of the last change. An analysis that can still be deleted also shows the space it would free. The page updates by itself while the launcher works.

## Analysis

The selected analysis shows its totals (**Space to free**, **Files to delete**, **Published versions to delete** and **Kept by protection**), then one card per profile, under **Published versions** and **Work files**:

- **To delete**, **To keep**: the number of versions and files and their size. **View files** lists the paths.
- **Kept by protection**: older versions that are kept, with the reasons. **See why** lists them, filtered by reason, see [Protection](index.md#protection).
- **When deleting**: the switches **Delete the files from disk**, **Remove the versions from AYON**, **Remove their reviewables** and **Copy the kept files to a backup folder** with its folder. Work files have only the first. They start with the values of the settings at the time of the analysis.

An analysis made by a version of the addon older than 0.1.3 can't be used to delete; it has to be made again.

## Results

After a delete run, the page shows the space freed, an estimate, and per profile how many files, versions, representations and reviewables were deleted, and what failed.

## Controls and interactions

| Control | What it does |
|---|---|
| **New analysis** | Asks for a folder and analyses it with its subfolders, on the workstation through the AYON launcher. |
| **Analyse again** | Analyses the same folders again, with the current settings. |
| **Remove this analysis from the list** | Removes the analysis for everyone. No files or versions are touched. |
| **Download the report (JSON)** | Downloads the analysis and the results. |
| **Save changes**, **Undo changes** | Save the changed switches into the report, or discard them. |
| **Delete…** | Shows what will be deleted, and after the confirmation starts the delete run on the workstation, through the AYON launcher, see [Delete run](index.md#delete-run). |

## Related

- [ArchivalTool addon](index.md)
- [ArchivalTool settings](settings.md)
