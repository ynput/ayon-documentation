---
title: Shotgrid tab
sidebar_label: Shotgrid tab
description: "The Shotgrid tab that the Flow (ShotGrid) addon adds to the AYON Studio Settings: the list of Flow and AYON projects with their synchronization state, manual synchronization from Flow to AYON and from AYON to Flow, and the import of active Flow users."
addon: shotgrid
addon_repo: ayon-shotgrid
addon_version: 0.6.23
addon_flags: []
verified: 2026-12-31
ui_purpose: "Lists the Flow and AYON projects, starts manual project synchronizations and imports Flow users."
ui_location: "Studio Settings > Shotgrid"
ui_url: /settings/addon/shotgrid
ui_access: "Administrators"
sources:
  - https://github.com/ynput/ayon-shotgrid/tree/0.6.23/frontend/dist
---

# Shotgrid tab

<PageInfo />

<!-- screenshot: the Shotgrid tab with the project table, Fetch Projects and Sync Active Users -->

The Flow (ShotGrid) addon adds this [addon tab](../../web-ui/studio/index.md#addon-tabs), titled **Flow Sync**, to the Studio Settings. The tab only creates events: the synchronization itself is done by the `ShotgridProcessor` service, which must be running, see [Services](index.md#services).

The tab reads the Flow script key from the AYON secrets, which only administrators can read, and talks to the Flow site directly with it.

## Project table

**Fetch Projects** fills the table with the active AYON projects and all Flow projects, matched by name. Each row has these columns:

- **Project Name** and **Flow Code**.
- **Exists in AYON?** and **Exists in Flow?**.
- **Manual Push Synchronize**: the **Flow ► AYON** and **AYON ► Flow** buttons.
- **Auto-Synchronize**: whether automatic synchronization runs both ways, only from Flow to AYON, only from AYON to Flow, or not at all, from the **Ayon Auto Sync** field of the Flow project and the `shotgridPush` attribute of the AYON project, see [Automatic synchronization](index.md#automatic-synchronization).

## Controls and interactions

| Control | What it does |
|---|---|
| **Fetch Projects** | Reads the projects from Flow and AYON and fills the table. |
| **Flow ► AYON** | Requests a full synchronization of the project from Flow, see below. Disabled when the Flow project has no code, or a code that doesn't start with a letter. |
| **AYON ► Flow** | Requests a synchronization of the folder hierarchy from AYON to Flow, see below. Enabled only for projects that exist in AYON. |
| **Sync Active Users** | Imports the active Flow users into AYON, see below. |

Each synchronization button emits a `shotgrid.event.project.sync` event and shows its id; the result appears when the processor has handled it.

**Flow ► AYON** replicates the whole hierarchy of the Flow project in AYON, and creates the AYON project with its anatomy when it doesn't exist. The project code comes from the field set in **ShotGrid Project Code field name** (see [Connection](settings.md#connection)). Folders that exist only in AYON are kept. The synchronization fails when the Flow project name has spaces or other characters than letters, numbers and underscores. Flow notes are not synchronized this way, only by the automatic synchronization.

**AYON ► Flow** replicates the folder hierarchy of the AYON project in Flow, and creates the Flow project when it doesn't exist. Entities that exist only in Flow are kept. AYON comments are not synchronized this way, only by the automatic synchronization.

**Sync Active Users** reads the active Flow users, leaving out accounts whose email contains `dummy`, `root` or `support`. Users already linked to a Flow user are skipped. The AYON user name is the Flow login, with `@` replaced by `_`; a login with other characters that AYON doesn't allow can't be imported. An existing AYON user of that name gets the Flow user id; a new user is created active, with the Flow name and email, and the Flow login as password, which the user should change. The tab then lists the users added or updated, and the ones that failed.

## Related

- [Flow (ShotGrid) addon](index.md)
- [Flow (ShotGrid) settings](settings.md)
- [What a new project gets](../../server/creating-a-project.md)
