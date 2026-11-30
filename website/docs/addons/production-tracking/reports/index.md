---
title: Reports addon
icon: reports
sidebar_label: Overview
description: "The AYON Reports addon: the project Reports tab with dashboards of chart and text cards, the chart entries it adds to the Overview, its server queries, daily history and metrics catalog, and its review statuses setting."
addon: reports
addon_repo: ayon-reports
addon_version: 1.0.0
addon_surfaces: [frontend, server, settings]
addon_requires: {server: ">=1.17.3"}
addon_flags: [licensed, beta]
addon_private: true
verified: 2026-11-29
sources:
  - https://help.ayon.app/en/articles/9869698-reports
  - https://github.com/ynput/ayon-reports/tree/1.0.0
---

# Reports addon

<AddonInfo />

The Reports addon adds a **Reports** tab to AYON projects, with dashboards that count and measure the folders, tasks and versions of a project. Producers, coordinators and supervisors use it to report on a production.

## Requirements

- The [Power Pack](../power-pack/index.md) in the production bundle.
- On AYON Pro, Reports is bought as a paid addon, see [Plans](../../../ayon/plans.md). Without it, the Reports tab shows a license screen.

## Features

- **Dashboards**: charts and text cards per project, saved as views, with slicer, filters and export to PDF or CSV, see [Reports tab](reports-tab.md).
- **Current state and history**: charts of the data as it is now, or over days, weeks, months or years from a daily history, see [Data types](reports-tab.md#data-types).
- **Metrics**: counts, sums, averages, cycle time and days overdue, see [Chart editor](reports-tab.md#settings).
- **Charts from the Overview**: chart a column or open a folder in Reports from the Overview, see [Frontend](#frontend).
- **Metrics catalog for AI agents**: production metrics that the AYON MCP server offers as tools, see [Server](#server).

## Setting up

1. Install the addon from the [Market](../../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In each project, an administrator starts **Initialize history** on the Reports tab, once. It builds the daily history used by historical timelines and rebuilds the earlier days from the events of the project.
3. Optionally, set the [review statuses](settings.md#review-statuses).

## Frontend

- [Reports tab](reports-tab.md), in the project tab row: dashboards of charts and text cards.
- **Chart tasks by {column}** and **Chart folders by {column}** in the column menu of the [Overview](../../../ayon/web-ui/production-tracking/overview.md) chart the values of that column, following the table's filters and slicer.
- **Show in Reports** in the folder context menu of the Overview opens the Reports tab for that folder.

## Server

### Dashboards and history

- **Dashboards**: dashboard cards are stored in AYON's documents table, behind views. Card access follows the access of the view. Dashboards from older versions move there the first time someone who can edit them opens them.
- **History**: a per-project table with one snapshot of each folder, task and version per day. **Initialize history** creates it and reconstructs earlier states from entity events; afterwards, the addon follows the server's `entity.*` events and adds snapshots as they happen, while it is in the production bundle. Long queries stop after two minutes.
- **Metrics catalog**: metrics such as counts, overdue and unassigned tasks, cycle and lead time, throughput, review turnaround, rework, on-time rate and frames delivered, which the [AYON MCP server addon](../mcp/index.md) registers as tools for AI agents.
- **Access**: users who are not managers or administrators only count entities in folders they can access. Charts follow the **Show sibling tasks** and **Restrict attribute read** settings of access groups (see [permissions](../../../ayon/web-ui/studio/permissions.md)): hidden tasks are not counted, and hidden attributes can't be used to group, filter or aggregate.

### Endpoints

Under `/api/addons/reports/<version>`:

| Endpoint | What it does |
|---|---|
| `POST /current`, `POST /timeserie`, `POST /dates` | Count and aggregate the current state, the history over time, and date fields, for a chart. |
| `POST /entities/query` | Lists the tasks or folders behind a chart point (**Show data**). |
| `GET /meta/enum`, `GET /meta/groups`, `GET /meta/dates` | The options, grouping fields and date fields of an entity type, for the chart editor. |
| `GET`, `POST /dashboards/{dashboard_id}/cards`; `PUT`, `DELETE /dashboards/{dashboard_id}/cards/{card_id}` | Read, add, change and delete the cards of a dashboard. |
| `POST /dashboards/{dashboard_id}/cards/migrate` | Moves the cards of a dashboard from an older version. |
| `GET`, `POST /initialize/{project_name}` | The history state of a project, and **Initialize history**. |
| `GET /metrics`, `GET /metrics/{metric_id}`, `POST /metrics/query` | The metrics catalog, and the value of a metric. |
| `GET /mcp/tools` | The metrics as tool definitions for the AYON MCP server. |

The endpoints need a signed-in user and access to the project; **Initialize history** is for administrators only.

## Settings

The settings are studio settings with project overrides, and are described on the [settings page](settings.md).

<SettingLocation uri="ayon+settings://reports" scope="studio project" />

## Related

- [Report on the production](../../../production-tracking/reporting.md)
- [Views](../../../ayon/web-ui/views.md)
- [Task progress](../../../ayon/web-ui/production-tracking/task-progress.md)
- [AYON MCP server addon](../mcp/index.md)
