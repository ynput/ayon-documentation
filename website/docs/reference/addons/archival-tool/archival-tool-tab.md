---
title: ArchivalTool tab
sidebar_label: ArchivalTool tab
description: "The ArchivalTool tab that the ArchivalTool addon adds to AYON projects: the list of reports with their status, and the report page with the configuration, the collected paths, the delete switches, Run and the delete results."
addon: archival_tool
addon_repo: ayon-archival-tool
addon_version: 0.1.2
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-01
ui_purpose: "Lists the archival reports of a project, and changes and runs a report."
ui_location: "Project tab row > ArchivalTool"
ui_access: "Administrators"
sources:
  - https://github.com/ynput/ayon-archival-tool/tree/0.1.2/frontend/src
---

# ArchivalTool tab

<PageInfo />

<!-- screenshot: ArchivalTool tab with the report list -->

The ArchivalTool addon adds this tab to every project. It lists the reports made by the **Analyse in Archival Tool** web action and runs them. How the analysis and the delete run work is described on the [addon page](index.md#analysis). Users who are not administrators see **Not available for non admins**.

## Report list

One row per report of the project, newest first, with the columns **Report ID**, **User name**, **Context Paths** (the analysed folders), **Report**, **Status**, **Updated At** and **Action**.

## Report page

<!-- screenshot: report page of the ArchivalTool tab -->

The page of a report shows its configuration, what the analysis collected and, after a delete run, what was processed.

- **Configuration**: one panel per profile, with its product type and product name patterns and **Keep versions** for the published area, or its **Directory regex** for the work area. **View Config** shows the full profile.
- **Collected items**: per profile, the paths to keep and to remove, with **Show all paths**.
- **Delete switches**: per profile, **Delete in DB**, **Delete reviewables** (both published area only) and **Delete files on disk**, and **Copy files to destination** with its directory. They start with the values of the settings at the time of the analysis.
- **Delete results**: after a delete run, per profile, **Successfully processed** and **Failed**.

## Controls and interactions

| Control | What it does |
|---|---|
| **Details** | In the **Action** column of the report list, opens the report page. |
| **Back** | Returns from the report page to the report list. |
| **Update config** | Saves the changed switches into the report. |
| **Run** | Starts the delete run of the report on the workstation, through the AYON launcher, see [Delete run](index.md#delete-run). |
| **Download report** | Downloads the result of the delete run as `report.json`. |

**Update config** and **Run** are available only for a report in the `analyse_finished` state.

## Related

- [ArchivalTool addon](index.md)
- [ArchivalTool settings](settings.md)
