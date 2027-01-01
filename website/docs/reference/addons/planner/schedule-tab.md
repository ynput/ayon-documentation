---
title: Schedule tab
sidebar_label: Schedule tab
description: "The Schedule tab that the Planner addon adds to AYON projects: a timeline of the project's tasks and subtasks with their dates and assignees, the studio plan shown above it, creating a schedule from bookings, the synchronization with the tasks, and its context menus."
addon: planner
addon_repo: ayon-server-production-planner
addon_version: 2.5.0
addon_flags: [licensed, beta]
addon_private: true
verified: 2026-12-31
ui_purpose: "A timeline of a project's tasks and subtasks with their dates and assignees, with the studio plan shown above it, kept in sync with the tasks."
ui_location: "Project tab row > Schedule"
ui_url: /projects/<project_name>/scheduler
ui_access: "Users of the project, with a license that includes the Planner; editing follows the project permissions"
sources:
  - https://github.com/ynput/ayon-server-production-planner/tree/2.5.0/frontend/src/Pages/Scheduler
---

# Schedule tab

<PageInfo />

![The Schedule of a project with Show Plan on: the bookings of the studio plan at the top and the tasks of the folder hierarchy below, each with its dates and assignee](assets/schedule.png "Schedule with the plan shown")

The **Schedule** tab of the [Planner addon](index.md) in a project shows one bar per task (and per subtask) as task events of the current scenario. The first time the Schedule opens for a project, the web app initializes the project tables and creates the first live scenario, **Scenario 1**; the scenarios work as on the Plan, see [Scenarios](plan-tab.md#scenarios). **Show Plan** shows the studio plan above the tasks, see [Plan overlay](#plan-overlay).

## Task timeline

| Feature | Behavior |
|---|---|
| Task events | One main event per task with start, end and assignees, plus one event per subtask that has both dates. Moving a parent moves its subtasks; a parent spans its subtasks when **Link parent & subtasks** is on (default). |
| Tags | Task events can carry tags from the [Tags](settings.md#tags) addon setting and the [color presets](settings.md#color-presets). |

:::note
Tags on Schedule events are separate from the tags of AYON tasks. They are stored with the task events of the Planner, are not synced to the tasks, and do not show anywhere else in AYON.
:::

### Subtasks

Subtasks are stored in the task data (`subtasks`). The Planner addon provides the Subtasks manager to the AYON web app: the **Subtasks** tab of the details panel and the **Subtasks** column of task tables, see [Subtasks](subtasks.md). The Schedule uses it as well. Subtask events are created from subtasks that have a start and an end date. A task with subtasks has a **View Subtasks** button at the left of its row.

## Plan overlay

**Show Plan** overlays the studio Plan above the task list, with its own scenario, grouping, **Show capacity** and **Show workload**. It is toggled with `P` when the timeline has focus (click in it), from the right-click menu of the timeline, or in the **Customize** settings. Selected bookings are ghosted over the tasks they match; the **Ghosting** option chooses the match, by **Task Types** (default), **People**, both or none.

## Synchronization with tasks

| Direction | Trigger | Effect |
|---|---|---|
| Tasks to events | The server handles task created, `startDate` or `endDate` changed, assignees changed and subtasks changed events. | Updates the main and subtask events of the **live** scenario. A new task with both dates, or a task whose start or end date changes, gets an all-day event when it has none. Tasks without both dates are skipped. |
| Events to tasks | Changes in the live scenario are queued and sent 2 seconds after the last change; making a scenario live; **Sync** in the live scenario's menu. | Overwrites `startDate`, `endDate`, assignees and subtasks of the tasks. Subtasks missing from the events are unscheduled (their dates are cleared). |

**Sync** has two directions, **Events → Tasks** (live scenario only) and **Tasks → Events**. Edits in non-live scenarios never change tasks.

## Controls and interactions

### Editing events

| Feature | Behavior |
|---|---|
| Creation | **Create** in the context menu: **Event**, **Sub task**, **Milestone**. |
| Split into subtasks | **Split into subtasks** in the context menu divides the event at the mouse position into subtask events. |
| **Sync with subtasks** | Resizes a parent event to its subtasks. |
| Group adjustment | Moving or scaling a group of tasks rescales every task event in the group in proportion. |

### Create schedule

**Create schedule**, on a booking in the plan overlay, applies the booking's dates to matching tasks (all, by task type, or by people). When tasks already have events, it asks whether to overwrite or skip them; **Ctrl/Cmd**-click overwrites without asking.

### Context menus

<Columns widths="55 45">
<Column>

Right-clicking the Schedule timeline opens a menu that depends on where the click lands. The shortcuts and the menu of the timeline header are the same as on the Plan, see [Shortcuts](plan-tab.md#shortcuts) and [Context menus](plan-tab.md#context-menus).

</Column>
<Column>

![The right-click menu of an empty part of the Schedule: Create with S, Paste, Group by, Snap to events and Show Plan](assets/schedule-context-menu.png "Schedule, empty space")

</Column>
</Columns>

| Where | Items |
|---|---|
| Schedule, empty space | **Create** > **Event** (`S`), **Sub task** (**Shift+S**), **Milestone**; **Paste**; **Group by** > **None**, **Folder** or an attribute; **Snap to events**; **Show Plan**. |
| Schedule, event | **Edit**, **Copy**, **Paste**; **Duplicate** > **Duplicate Above**, **Duplicate Below**; **Delete**; **Sync with subtasks** (tasks with subtasks); **Split into subtasks** (or **Split N events** for several). |

### Timeline settings

The Schedule groups tasks by **None**, **Folder** or an attribute, and has a filter and a slicer. Grouping, coloring, snapping, the event preview and views work as on the Plan, see [Timeline settings](plan-tab.md#timeline-settings). On the Schedule, tasks can only be copied as tab-separated rows, not exported.

## Related

- [Planner addon](index.md)
- [Plan tab](plan-tab.md)
- [Subtasks](subtasks.md)
- [Planning](../../../guides/production/plan-the-studio.md)
