---
title: Power Pack addon
icon: power-pack
sidebar_label: Overview
description: "The AYON Power Pack addon (powerpack): the Power features it unlocks in the AYON web app and where each is documented, the server automation it adds (comment categories, calculated attributes, hierarchy templates, status sync, pinned project settings, table export) and its settings."
addon: powerpack
addon_repo: ayon-power-pack
addon_version: 1.8.3
addon_surfaces: [frontend, server, settings]
addon_requires: {server: ">=1.17.4"}
addon_compatible: {automations: "<0.0.0"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-11-30
sources:
  - https://help.ayon.app/en/articles/7017685-power-features
  - https://github.com/ynput/ayon-power-pack/tree/1.8.3
---

# Power Pack addon

<AddonInfo />

The Power Pack is the addon that makes an AYON server AYON Pro: with a Pro or Studio [plan](../../../ayon/plans.md), it unlocks the Power features of the web app and adds server automation of its own. The paid Pro addons, such as [Planner](../planner/index.md), [Reports](../reports/index.md) and [Review](../review/index.md), need it.

## Requirements

- An AYON Pro or AYON Studio subscription linked to the server, see [Plans](../../../ayon/plans.md).

## Features

- **Power features in the web app**: additions to existing pages, such as slicer types, shared views, column summaries, advanced filters, export, list tools, annotations and the links dialog, see [Frontend](#frontend).
- **Server features**: comment categories, access to lists and shared entities, calculated attributes, hierarchy templates, status sync, pinned project settings and table export, see [Server](#server).
- **Personal API keys**: keys users create on their profile, with ready-made MCP client configurations when the [AYON MCP addon](../mcp/index.md) is in the bundle; admins see and revoke them in Users, see [Personal API keys](../../../ayon/web-ui/account/profile.md#personal-api-keys).

## Setting up

1. Install the addon from the [Market](../../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Turn on what the studio needs in the [settings](settings.md): the comment categories, formulas, hierarchy templates, status sync rules and pinned project settings.

## Frontend

Most features are additions to existing pages of the AYON web app, not pages of their own. Each page describes its additions in a **Power features** section, marked with the Power Pack icon <Icon name="power-pack" />:

- **Slicer:** slice types other than **Hierarchy**, and split panels, see [Slicer](../../../ayon/web-ui/slicer.md#power-features).
- **Saved and shared views:** views with access levels per user, access group or team, see [Views](../../../ayon/web-ui/views.md#power-features).
- **Column summaries:** a summary footer for tables, see [Column summaries](../../../ayon/web-ui/production-tracking/overview.md#column-summaries).
- **Group settings:** grouping fields, empty groups and group order, see [Group settings](../../../ayon/web-ui/production-tracking/overview.md#group-settings).
- **Advanced filters:** exclude, match all and preset date ranges, see [Advanced filters](../../../ayon/web-ui/production-tracking/overview.md#advanced-filters).
- **Export:** project tables, lists and users saved as Excel or CSV files, see [Export](../../../ayon/web-ui/production-tracking/overview.md#export) and [Users](../../../ayon/web-ui/studio/users.md#export).
- **List attributes and list values:** per-list fields, and values stored on list items, see [Lists](../../../ayon/web-ui/production-tracking/lists.md#list-attributes-and-list-values).
- **Compare:** two lists side by side, with values pulled or pushed between them, see [Compare](../../../ayon/web-ui/production-tracking/lists.md#compare).
- **List access:** users and access groups with an access level per list, see [List access](../../../ayon/web-ui/production-tracking/lists.md#list-access).
- **List and project folders:** see [List folders](../../../ayon/web-ui/production-tracking/lists.md#list-folders) and [Project folders](../../../ayon/web-ui/project-list.md#project-folders).
- **Annotations:** drawing on frames in the reviewable player, see [Annotations](../../../ayon/web-ui/web-viewer.md#annotations).
- **Related panel:** related tasks next to the selected task in My tasks, see [Related panel](../../../ayon/web-ui/home/tasks.md#related-panel).
- **Comment categories:** the category selector of the comment editor, see [Comment categories](../../../ayon/web-ui/details-panel.md#comment-categories).
- **Links dialog:** a graph and columns of an entity's links, see [Links dialog](../../../ayon/web-ui/links-manager.md#links-dialog).
- **Import presets:** saved and shared column mappings, see [Mapping presets](../../../ayon/web-ui/dialogs/import-csv.md#mapping-presets).
- **Release history:** installing earlier pipeline releases from the Market, see [Release history](../../../ayon/web-ui/market.md#release-history).
- **Web actions:** **Recalculate attributes** for calculated attributes, see [Calculated attributes](calculated-attributes.md), and **Apply template** and **Create template** for hierarchy templates, see [Hierarchy templates](../../../ayon/web-ui/production-tracking/overview.md#hierarchy-templates).

## Server

The server features of the Power Pack, described in the sections below or on the pages where they are used:

- **Comment categories:** comments that only the users given access to their category can read or write, see [Comment categories](../../../ayon/web-ui/details-panel.md#comment-categories) in the details panel and the [settings](settings.md#comment-categories).
- **Access to lists and shared entities:** access lists for lists and shared views, see [Access to lists and shared entities](#access-to-lists-and-shared-entities).
- **Calculated attributes:** attribute values computed by a formula, see [Calculated attributes](calculated-attributes.md).
- **Hierarchy templates:** folders and tasks created from a stored template, and templates saved from existing folders, see [Hierarchy templates](../../../ayon/web-ui/production-tracking/overview.md#hierarchy-templates) in the project overview.
- **Status sync:** statuses of folders, tasks and versions that follow each other, see [Status sync](#status-sync).
- **Pinned project settings:** chosen settings saved as project overrides in every new project, see [Pinned project settings](#pinned-project-settings).
- **Table export:** the Excel and CSV files of the Export dialog, see [Table export](#table-export).

### Access to lists and shared entities

The Power Pack replaces the server's access check for lists and shared views. Their access lists use the same subjects as comment categories, and guest users only reach entities that are in a list shared with them.

### Status sync

Status sync changes the status of related entities when a status changes or an entity is created, following mappings in the settings:

- **Task to parent folder:** sets the folder status from the statuses of its tasks. Rules that need all tasks to match come before the single task mapping.
- **Task to version:** sets the version status when a task status changes, filtered by product type.
- **Folder to task:** sets the statuses of a folder's tasks when the folder status changes or a folder is created.
- **Version to task:** sets the task status when a version status changes or a version is created, filtered by product type. A task changed this way also updates its folder through the task to folder rule.

Rules chain, so circular mappings must be avoided. Changes made by status sync itself do not trigger it again.

### Pinned project settings

When a project is created, every listed setting (`ayon+settings://addon/path`) is saved in the new project as a project override, with the studio value of that moment. The project stops following the studio value for those settings, so a studio can change its studio settings without the change reaching projects that are already running. Only settings available at both studio and project level can be pinned.

:::info Pinned settings and project bundles
Both keep a project apart from studio changes, at different depths. Pinned settings keep the values of a few settings. A [project bundle](../../../ayon/how-ayon-works/bundles.md#project-bundles) goes much deeper: it keeps the launcher version, the dependency packages and the addon versions of the project, and writes the project's settings as overrides when it is frozen.
:::

### Table export

The server builds the Excel and CSV files of the [Export](../../../ayon/web-ui/production-tracking/overview.md#export) dialog for folders and tasks, products and versions, list items and users. Each user gets only the entities and attributes they can read.

### Endpoints

Under `/api/addons/powerpack/<version>`:

| Endpoint | What it does |
|---|---|
| `POST /export-table` | Builds the Excel or CSV file of a project table or list. The file holds only the entities and attributes the user can read. |
| `POST /export-users` | Builds the Excel or CSV file of the users. For managers. |
| `POST /views/{view_type}/{view_id}/share` | Shares a view, with its access list. For the owner of the view and administrators. |

The endpoints need a signed-in user. The Power Pack emits no events of its own: status sync and pinned project settings follow the server's `entity.*` events.

## Settings

<SettingLocation uri="ayon+settings://powerpack" scope="studio project" />

Most settings are studio settings with project overrides. **Pin project settings**, **Personal API keys** and the studio part of **Hierarchy templates** are studio only, and the project templates are set per project. They cover comment categories, calculated attributes, hierarchy templates, status sync, pinned project settings and personal API keys; see the [settings page](settings.md).

## Related

- [Power Pack settings](settings.md)
- [Calculated attributes](calculated-attributes.md)
- [Plans](../../../ayon/plans.md)
- [Settings and scopes](../../../ayon/how-ayon-works/settings.md)
