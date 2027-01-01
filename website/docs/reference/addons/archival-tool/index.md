---
title: ArchivalTool addon
icon: archival-tool
sidebar_label: Overview
description: "The AYON ArchivalTool addon: what it needs, the ArchivalTool project tab and the Analyse in Archival Tool web action, how the analysis and the delete run work on a workstation, its launcher commands, the reports it stores on the server with its endpoints, and its settings."
addon: archival_tool
addon_repo: ayon-archival-tool
addon_category: pipeline-features
addon_version: 0.1.3
addon_surfaces: [frontend, pipeline, server, settings]
addon_requires: {server: ">=1.15.4", core: ">0.3.2"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-archival-tool/tree/0.1.3
---

# ArchivalTool addon

<AddonInfo />

The ArchivalTool addon frees storage by removing old published versions and work files of a project. Administrators run it on demand, in two steps: an analysis of selected folders that produces a report of what would be deleted and what would be kept, and a delete run that applies the report.

## Requirements

- The AYON launcher on the machine of the admin who starts the analysis or the delete run, with access to the project storage: both run on that machine.
- The **Archive in ftrack** setting requires the [ftrack addon](../ftrack/index.md).

## Features

- **Analysis**: a report of the published versions and work files of selected folders that can be removed, by rules from the settings, see [Analysis](#analysis).
- **Protection**: hero versions, versions used by kept versions, protected tags and product types, and recent versions are kept, see [Protection](#protection).
- **Reports**: the analyses of a project, what each would delete and keep and why, and the delete run, on a project tab for administrators, see [ArchivalTool tab](archival-tool-tab.md).
- **Delete run**: deletes files, reviewables and database entries, archives versions in ftrack and copies kept files, see [Delete run](#delete-run).
- **Launcher commands**: `analyse` and `delete`, see [Command line](#command-line).

## Frontend

- [ArchivalTool tab](archival-tool-tab.md), in the project tab row, for administrators: the analyses of the project, what they would delete, and the **Delete…** button.
- **Analyse in Archival Tool**: a web action on one folder, in the category `server`, for administrators. It starts the `analyse` command on the workstation of the user through the AYON launcher, see [Web app actions run on the workstation](../../pipeline/launcher.md#web-app-actions-run-on-the-workstation).

## Pipeline

### Analysis

The analysis covers the selected folders and their descendants. It copies the profiles of the [settings](settings.md) into a new report, evaluates them and stores the result, with the user and the analysed paths, on the server. Each profile produces its own section in the report, with the paths to delete and to keep, and their counts and sizes.

- **Published area**: versions of the products in the selected folders. A product is considered when its product type and its name each match one of the profile's patterns (an empty list matches all). The newest **Keep versions** versions are kept; older ones are marked for deletion with their files. Set in [Publish area configs](settings.md#publish-area-configs).
- **Work area**: the work directories of the tasks of the selected folders whose name matches the **Directory regex**. Known files (AYON naming), unknown files and folders are marked according to the profile. Folders without products are skipped. Set in [Work area configs](settings.md#work-area-configs).

#### Protection

Older versions that a profile would delete are kept when:

- they are hero versions, or the version a hero was made from, unless [Protect hero versions](settings.md#publish-protection) is off;
- a kept version uses them, directly or through other versions, by `reference` or `generative` links;
- they have a protected tag, are of a protected product type, or are newer than the minimum age, see [Publish protection](settings.md#publish-protection);
- the paths of their files can't be determined.

When the links can't be read, all published versions are kept. Inactive versions are left alone.

A report goes through these statuses:

- `analyse_started`: the report was created and the analysis is running.
- `analyse_finished`: the analysis is complete. Only a report in this state can be changed or run.
- `starting_delete`: a delete run is in progress.
- `delete_finished`: the delete run is complete.

### Delete run

The delete run applies a report in the `analyse_finished` state. **Delete…** on the [ArchivalTool tab](archival-tool-tab.md#analysis) starts it, through the launcher of the user. It deletes nothing and has to be preceded by a new analysis when a version to delete was used by another version or got a protected tag since the analysis, or when the report was made by a version of the addon older than 0.1.3. For each profile of the report, in this order:

1. Delete the collected files, when **Delete files** is on (published and work area).
2. Delete the reviewable files of the versions, when **Delete reviewables** is on (published area).
3. Delete the representations and versions from the database, when **Delete in DB** is on (published area).
4. Archive the versions in ftrack, when **Archive in ftrack** is on and the ftrack addon is enabled; otherwise the versions are reported as failed (published area).
5. Copy the kept files to a directory, keeping their path under the project root, when **Copy kept files** is on and a directory is set (published area).

The result of the delete run is stored in the report.

:::caution
Deleting is not reversible. The defaults delete: review the analysis before **Delete…**.
:::

### Command line

The addon adds the command group `addon archival_tool` to the [launcher command line](../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `analyse` | Analyses folders and saves a report of the files that can be deleted. Options: `--project`, `--input` (folder ids, separated by commas). The **Analyse in Archival Tool** web action starts it. |
| `delete` | Applies a report. Options: `--project`, `--report_id`. **Delete…** on the ArchivalTool tab starts it. |

## Server

### Reports

The reports are stored per project in the table `archival_tool_reports`, which the addon creates when it is first needed. A report holds its id, the user, the analysed paths, the status, the result of the analysis and the result of the delete run. The addon has no scheduler: nothing runs until an administrator starts it.

### Endpoints

Under `/api/addons/archival_tool/<version>`:

| Endpoint | What it does |
|---|---|
| `POST /{project_name}/save_report` | Creates a report, or updates its status and results. Called by the launcher commands and the ArchivalTool tab. |
| `GET /{project_name}/reports` | Lists the reports of the project, or one report with `report_id`. |
| `DELETE /{project_name}/reports/{report_id}` | Removes a report. For administrators. |
| `POST /{project_name}/delete/reviewables` | Deletes the reviewable files of the given versions. Called by the delete run. |

The endpoints need a signed-in user; deleting reviewables also needs access to the project.

## Settings

<SettingLocation uri="ayon+settings://archival_tool" scope="studio project" />

The settings are the protection rules for published versions, and profiles for the published area and the work area: which products and tasks a profile matches, how many versions it keeps, and what the delete run deletes, archives or copies. An analysis copies them into its report, so later changes don't alter existing reports. See the [settings page](settings.md).

## Related

- [ArchivalTool tab](archival-tool-tab.md)
- [Storage](../../server/storage.md)
- [Launcher command line](../../pipeline/launcher-command-line.md)
