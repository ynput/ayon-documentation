---
title: Power Pack addon
icon: power-pack
sidebar_label: Overview
description: "The AYON Power Pack addon (powerpack): the Power features it unlocks in the AYON web app and where each is documented, the server automation it adds (comment categories, calculated attributes, hierarchy templates, status sync, pinned project settings, table and comment export, acting as a user, the task in-use notification) and its settings."
addon: powerpack
addon_repo: ayon-power-pack
addon_category: production-tracking
addon_version: 1.10.1
addon_surfaces: [frontend, server, settings]
addon_requires: {server: ">=1.17.9"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-power-pack/tree/1.10.1
---

# Power Pack addon

<AddonInfo />

The Power Pack is the addon that unlocks the Power features of the web app on a server with a subscription, and adds server automation of its own. The other addons that need a subscription, such as [Planner](../planner/index.md), [Reports](../reports/index.md) and [Review](../review/index.md), need it.

## Requirements

- A subscription linked to the server on [Ynput Cloud](../../ynput-cloud/index.md).

## Features

- **Power features in the web app**: additions to existing pages, such as slicer types, shared views, column summaries, advanced filters, export, settings history, list tools, annotations and the links dialog, see [Frontend](#frontend).
- **Server features**: comment categories, access to lists and shared entities, calculated attributes, hierarchy templates, status sync, pinned project settings and table export, see [Server](#server).
- **Task in-use notification**: artists are told who else is working on a task before they open or save its workfile, see [Task in-use notification](#task-in-use-notification).
- **Act as user**: administrators open AYON as another user, to see and do what that user can, see [Act as a user](../../web-ui/studio/users.md#act-as-a-user).
- **Personal API keys**: keys users create on their profile, with ready-made MCP client configurations when the [AYON MCP addon](../mcp/index.md) is in the bundle; admins see and revoke them in Users, see [Personal API keys](../../web-ui/account/profile.md#personal-api-keys).

## Task in-use notification

An application reports the task it is working on, and other users are told about it. The notification is advice only: it never blocks anyone. It is turned on with profiles in the [settings](settings.md#task-in-use-notification).

- **In the Workfiles tool**, opening or saving a workfile of a task that is in use shows the **Task is in use** dialog, with who works on the task, in which application, since when and when they were last active. The choices are **Continue anyway** and **Cancel**, and **Increment and open** when the other user has the same workfile open.
- **In the application**, a notice is shown when the application starts on a task that is already in use, or switches to one.
- A task is released when the application closes or switches to another task, and after the session timeout when the application crashed.

After Effects, Nuke and Photoshop report the task they work on. The task itself is not changed, so no permission to edit it is needed.

## Frontend

Most features are additions to existing pages of the AYON web app, not pages of their own. Each page describes its additions in a **Power features** section, marked with the Power Pack icon <Icon name="power-pack" />:

- **Slicer:** slice types other than **Hierarchy**, and split panels, see [Slicer](../../web-ui/slicer.md#power-features).
- **Saved and shared views:** views with access levels per user, access group or team, see [Views](../../web-ui/views.md#power-features).
- **Column summaries:** a summary footer for tables, see [Column summaries](../../web-ui/production-tracking/overview.md#column-summaries).
- **Group settings:** grouping fields, empty groups and group order, see [Group settings](../../web-ui/production-tracking/overview.md#group-settings).
- **Advanced filters:** exclude, match all and preset date ranges, see [Advanced filters](../../web-ui/production-tracking/overview.md#advanced-filters).
- **Export:** project tables, lists and users saved as Excel or CSV files, see [Export](../../web-ui/production-tracking/overview.md#export) and [Users](../../web-ui/studio/users.md#export).
- **Export comments:** a button in the header of the activity feed that saves the feed as an Excel or CSV file, see [Export comments](../../web-ui/details-panel.md#export-comments).
- **Settings history:** who saved which addon settings and when, compared with the current ones and reverted, see [Settings history](../../web-ui/studio/studio-settings.md#settings-history).
- **Bundle history:** when each bundle was production or staging, and when the addons of a dev bundle changed, see [Bundle history](../../web-ui/studio/bundles.md#bundle-history).
- **Act as a user:** a link for administrators that opens AYON as another user in a private window, see [Act as a user](../../web-ui/studio/users.md#act-as-a-user). Administrators, services, guests and inactive users can't be acted as.
- **List attributes and list values:** per-list fields, and values stored on list items, see [Lists](../../web-ui/production-tracking/lists.md#list-attributes-and-list-values).
- **Compare:** two lists side by side, with values pulled or pushed between them, see [Compare](../../web-ui/production-tracking/lists.md#compare).
- **List access:** users and access groups with an access level per list, see [List access](../../web-ui/production-tracking/lists.md#list-access).
- **List and project folders:** see [List folders](../../web-ui/production-tracking/lists.md#list-folders) and [Project folders](../../web-ui/project-list.md#project-folders).
- **Annotations:** drawing on frames in the reviewable player, see [Annotations](../../web-ui/web-viewer.md#annotations).
- **Related panel:** related tasks next to the selected task in My tasks, see [Related panel](../../web-ui/home/tasks.md#related-panel).
- **Comment categories:** the category selector of the comment editor, see [Comment categories](../../web-ui/details-panel.md#comment-categories).
- **Links dialog:** a graph (`G`) and columns (`L`) of the links of the selected entities, also opened with **Links graph** and **Links** in the right-click menu, see [Links dialog](../../web-ui/links-manager.md#links-dialog).
- **Import presets:** saved and shared column mappings, see [Mapping presets](../../web-ui/dialogs/import-csv.md#mapping-presets).
- **Release history:** installing earlier pipeline releases from the Market, see [Release history](../../web-ui/market.md#release-history).
- **Web actions:** **Recalculate attributes** for calculated attributes, see [Calculated attributes](calculated-attributes.md), and **Apply template** and **Create template** for hierarchy templates, see [Hierarchy templates](../../web-ui/production-tracking/overview.md#hierarchy-templates).

## Server

The server features of the Power Pack, described in the sections below or on the pages where they are used:

- **Comment categories:** comments that only the users given access to their category can read or write, see [Comment categories](../../web-ui/details-panel.md#comment-categories) in the details panel and the [settings](settings.md#comment-categories).
- **Access to lists and shared entities:** access lists for lists and shared views, see [Access to lists and shared entities](#access-to-lists-and-shared-entities).
- **Calculated attributes:** attribute values computed by a formula, see [Calculated attributes](calculated-attributes.md).
- **Hierarchy templates:** folders and tasks created from a stored template, and templates saved from existing folders, see [Hierarchy templates](../../web-ui/production-tracking/overview.md#hierarchy-templates) in the project overview.
- **Status sync:** statuses of folders, tasks and versions that follow each other, see [Status sync](#status-sync).
- **Pinned project settings:** chosen settings saved as project overrides in every new project, see [Pinned project settings](#pinned-project-settings).
- **Table export:** the Excel and CSV files of the Export dialogs, see [Table export](#table-export).

### Access to lists and shared entities

The Power Pack replaces the server's access check for lists and shared views. Their access lists use the same subjects as comment categories, and guest users only reach entities that are in a list shared with them.

### Status sync

Status sync changes the status of related entities when a status changes or an entity is created, following mappings in the settings:

- **Task to parent folder:** sets the folder status from the statuses of its tasks. Rules that need all tasks to match come before the single task mapping.
- **Task to version:** sets the status of the latest version of each product made from the task, and of its hero version when it is the same version, when the task status changes. Filtered by product type.
- **Folder to task:** sets the statuses of the tasks in a folder and in all folders below it when the folder status changes or a folder is created.
- **Version to task:** sets the task status when a version status changes or a version is created, filtered by product type. A task changed this way also updates its folder through the task to folder rule.

Changes made by status sync do not trigger further rules, except for that one.

### Pinned project settings

When a project is created, every listed setting (`ayon+settings://addon/path`) is saved in the new project as a project override, with the studio value of that moment. The project stops following the studio value for those settings, so a studio can change its studio settings without the change reaching projects that are already running. Only settings available at both studio and project level can be pinned.

:::info Pinned settings and project bundles
Both keep a project apart from studio changes, at different depths. Pinned settings keep the values of a few settings. A [project bundle](../../server/bundles.md#project-bundles) goes much deeper: it keeps the launcher version, the dependency packages and the addon versions of the project, and writes the project's settings as overrides when it is frozen.
:::

### Table export

The server builds the Excel and CSV files of the [Export](../../web-ui/production-tracking/overview.md#export) dialog for folders and tasks, products and versions, list items and users, and those of the activity feed. Each user gets only the entities, attributes and comments they can read.

### Endpoints

Under `/api/addons/powerpack/<version>`:

| Endpoint | What it does |
|---|---|
| `POST /export-table` | Builds the Excel or CSV file of a project table or list. The file holds only the entities and attributes the user can read. |
| `POST /export-users` | Builds the Excel or CSV file of the users. For managers. |
| `POST /export-comments` | Builds the Excel or CSV file of the activity feed of the given entities, by default their comments. |
| `POST /export-comments/count` | The number of activities that file would have. |
| `POST /export-comments/list-entities` | The entities of a list or review session, to export their comments. |
| `POST /views/{view_type}/{view_id}/share` | Shares a view, with its access list. For the owner of the view and administrators. |
| `GET /projects/{project_name}/taskInUse/{task_id}` | Who is working on a task. |
| `PUT`, `DELETE /projects/{project_name}/taskInUse/{task_id}/{session_id}` | Reports that the user works on the task, or no longer does. |
| `POST /users/{user_name}/impersonate` | Creates the one-time code to act as a user. For administrators. |
| `GET /impersonation` | Which administrator acts as the user in the current session, if any. |
| `POST /impersonation` | Exchanges the one-time code for a session of the user. |

The endpoints need a signed-in user, except for `POST /impersonation`, which needs the one-time code.

### Events

| Event | When | Used by |
|---|---|---|
| `auth.impersonate` | An administrator started acting as a user. | The event log |

Status sync and pinned project settings follow the server's `entity.*` events.

## Settings

<SettingLocation uri="ayon+settings://powerpack" scope="studio project" />

Most settings are studio settings with project overrides. **Pin project settings**, **Personal API keys** and the studio part of **Hierarchy templates** are studio only, and the project templates are set per project. They cover comment categories, calculated attributes, hierarchy templates, status sync, pinned project settings, personal API keys and the task in-use notification; see the [settings page](settings.md).

## Related

- [Power Pack settings](settings.md)
- [Calculated attributes](calculated-attributes.md)
- [Settings and scopes](../../server/settings.md)
