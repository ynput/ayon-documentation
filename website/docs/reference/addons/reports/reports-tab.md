---
title: Reports tab
sidebar_label: Reports tab
description: "The Reports tab that the Reports addon adds to AYON projects: dashboards saved as views, the slicer and filters, chart and text cards and their menus, the chart editor with its data types, metrics and options, chart templates, the data behind a chart, and export to PDF, CSV or the clipboard."
addon: reports
addon_repo: ayon-reports
addon_version: 1.0.0
addon_flags: [licensed, beta]
addon_private: true
verified: 2027-01-01
ui_purpose: "Dashboards of charts and text cards that count and measure the folders, tasks and versions of a project, now or over time."
ui_location: "Project tab row > Reports"
ui_access: "Users of the project, with a license that includes Reports"
sources:
  - https://github.com/ynput/ayon-reports/tree/1.0.0/frontend
  - https://github.com/ynput/ayon-reports/blob/1.0.0/docs/help-article-reports.md
---

# Reports tab

<PageInfo />

![The Reports tab of a project: the hierarchy slicer on the left, Add chart, the filter bar, Export and Customize at the top, and a dashboard of chart cards](assets/reports-dashboard.webp)

The Reports addon adds this tab to every project, next to Overview and Task progress. How to read and build reports for a production is described in [Report on the production](../../../guides/production/report-on-the-production.md); this page lists what the tab offers.

Until an administrator starts **Initialize history** for the project, see [Set up Reports](../../../guides/admin/addons/reports.md), other users see that Reports is not set up for the project.

## Dashboards

Each dashboard covers one project and is saved as a [view](../../web-ui/views.md), so a project can keep several dashboards, for example one for task progress and one for version output, and share them with the team. A project without a saved dashboard starts with six example charts.

### Cards

A dashboard holds two kinds of cards:

- **Chart**: a chart of tasks, folders or versions, set in the [chart editor](#chart-editor).
- **Text**: Markdown next to the charts, such as a title, context for the charts around it or the conclusions of a review.

### Chart templates

**Add chart** opens **New Chart**: empty charts of the two data types and an empty text card under **Custom**, and the templates grouped by tasks, folders and versions.

![New Chart with Current state, Historical timeline and Text under Custom, and the task templates, including Cycle time by task type and Days overdue by assignee](assets/new-chart.webp)

| Template | Data | On a new dashboard |
|---|---|---|
| Task types and statuses | Stacked bars of tasks by task type, segmented by status | Yes |
| Tasks cumulative flow | Stacked area timeline of task states | Yes |
| Folder Priorities | Pie of folders by priority | Yes |
| Folder Tags | Bars of folders by tag | Yes |
| Version numbers distribution | Line of versions by version number | Yes |
| Versions by Author (6 months) | Timeline of versions segmented by author | Yes |
| Weekly Task Due Dates | Tasks by end date per week, segmented by state | No |
| Task by state | Bars of tasks by state | No |
| Task statuses List | Cards of tasks by status | No |
| Cycle time by task type | Bars of the average cycle time of tasks per task type | No |
| Days overdue by assignee | Bars of the average days overdue of tasks per assignee | No |
| Product Type Publishes | Stacked bars of versions by product type and task type | No |

## The data behind a chart

Selecting a bar, slice or point, or **Show data** in the card menu, opens a window next to the chart with the tasks or folders that the chart counts.

- **Table**: the project table of the [Overview](../../web-ui/production-tracking/overview.md), with its columns, sorting, summary row and grouping, and the rows grouped like the chart.
- **Filter**: the bar at the top has the selected point as chips that can be removed, and the filter of the chart, which can be edited: **Apply to chart** saves the change to the chart, **Reset** drops it. A note counts the conditions that come from the dashboard filter.
- **Open in Overview**: for task charts, shows the same tasks in the Overview, in the working view.
- **Window**: can be moved and enlarged, and closes with **Esc**.
- **Limit**: the first 10,000 entities; the window says when the chart counts more.
- **Not available** for historical timelines, version charts and calculated metrics.

<!-- screenshot: the data window next to a chart, with the filter chips and the project table -->

## Controls and interactions

### Toolbar and filters

| Item | What it does |
|---|---|
| Slicer | The [slicer](../../web-ui/slicer.md) on the left filters every card by hierarchy (folder paths, which stay pinned while another slice type is active), assignees, status or task type. |
| Filter bar | The filter bar of the web app, on folder, task and version fields, with exclusion, operator change and relative dates. Filters every card. |
| **Add chart** | Adds a chart from a template, an empty chart or a text card, see [Chart templates](#chart-templates). |
| Refresh | Reloads the data of every chart. |
| **Export** | Exports the selected charts, see [Export](#export). |
| **Customize** | Lists the cards, to reorder and hide them, and sets the date format: US (`MM/DD/YYYY`), European (`DD/MM/YYYY`), European with dots (`DD.MM.YYYY`), ISO (`YYYY-MM-DD`) or Asian (`YYYY/MM/DD`). |

### Arranging cards

Cards sit on a grid: drag a card by its header to move it, and by its lower right corner to resize it. Each Reports page has its own address, so the browser's back button returns from the chart editor to the dashboard, and a link to an editor opens that chart directly.

### Card menus

<Columns widths="60 40">
<Column>

The **⋯** menu of a chart card has:

- **Edit**, also by double-clicking the chart;
- **Show data**, see [The data behind a chart](#the-data-behind-a-chart);
- **Copy as Table** and **Copy as Image**, to paste the chart's data into a spreadsheet or the chart into a document;
- **Rename**, **Duplicate** and **Refresh**;
- **Hide chart**, the same as hiding it in **Customize**, where it can be shown again;
- **Remove**.

</Column>
<Column>

![The menu of a chart card with Edit (double click), Show data, Rename, Duplicate, Refresh and Remove](assets/card-menu.webp)

</Column>
</Columns>

<Columns widths="60 40">
<Column>

The menu of a text card has **Edit**, **Rename**, **Hide background** (or **Show background**), **Duplicate**, **Hide card** and **Remove**.

</Column>
<Column>

![A text card with a heading, a sentence and a bulleted list](assets/text-card.webp)

</Column>
</Columns>

### Chart editor

The editor opens from **Edit**, by double-clicking a chart, or for a new chart. It shows the chart on the left and its settings on the right; **Save Chart** (**Save Changes** for an existing chart) keeps the changes and **Discard Changes** drops them. A toggle above the preview switches between the chart and [its data](#the-data-behind-a-chart), and the filter bar next to it is the chart's own filter.

![The chart editor with the Days overdue by assignee chart: the chart on the left, Data Source, Metric and Aggregation, Group by, Chart Type and the display toggles on the right](assets/chart-editor.webp)

#### Data types

- **Current state**: the data as it is now, one value per group. Grouped by a date field, such as created at, updated at, or a date attribute like start, end or due date, the same chart shows that date over time. For versions, the dates of the task, folder or product can be used too.
- **Historical timeline**: how the data changed, from the daily history of the project, over 7 days, 1 month, 3, 6 or 12 months, all, or between two dates, per day, week, month or year.

A chart of current data spread over a date shows where today's entities fall in time; only a historical timeline shows how a state changed. Charts made with the former **Attribute based timeline** data type keep working and open in their own editor.

#### Settings

| Setting | Options |
|---|---|
| Data Source | Tasks, Folders or Versions. Tasks can also be grouped by fields of their folder, and versions by fields of their product, task and folder. |
| Metric | **Count** of the entities, a numeric attribute, or for tasks a calculated metric: **cycle time**, the days from the first start of work to the last move to done, and **days overdue**, the days past the end date of tasks that are not done or blocked. |
| Aggregation | Sum, average, minimum or maximum, for every metric other than Count. |
| Group by | One field, with a sort of Project order, Name (A-Z), Name (Z-A), Value (Ascending) or Value (Descending). The groups to show are limited with the chart's filter. Statuses, types, tags and users keep the colors and icons of the project anatomy. |
| Segment | **Add segment**: a second level that splits each group, for example task types by status, with the same sort options and a choice of the segments to show. |
| Chart Type | Bar, Line (with or without area) and Pie, and Card (one number) for current state. Pie charts and cards have no segments. |
| Display | Show axis labels, legend, count labels, graph total count, horizontal or stacked bars, line style (smooth, linear or stepped), a logarithmic scale, show empty groups, and a top and bottom description. |

Fields that hold a list, such as tags and assignees, count an entity once for each value, so the groups can add up to more than the total. Durations show in days, and small values keep their decimals on the axis.

### Export

**Export** asks which charts to include, and offers:

| Format | Content |
|---|---|
| PDF | An A4 portrait document with the studio logo from the AYON customization, the report name (by default the view name and the date), the studio name and one image per chart with its title and descriptions. |
| CSV | One section per chart with the columns Widget, Group, Segment and Value, and a Date column for timelines. |

A single chart can be copied as a table or an image from its card menu.

## Related

- [Reports addon](index.md)
- [Report on the production](../../../guides/production/report-on-the-production.md)
- [Views](../../web-ui/views.md)
