---
title: Plan tab
sidebar_label: Plan tab
description: "The Plan tab that the Planner addon adds to the AYON dashboard: the studio timeline of bookings, capacity, time off and milestones, workload against capacity, recurring events, time zones and scenarios, and the shortcuts, context menus and display settings of the Planner timelines."
addon: planner
addon_repo: ayon-server-production-planner
addon_version: 2.5.0
addon_flags: [licensed, beta]
addon_private: true
verified: 2026-12-31
ui_purpose: "A studio-level timeline of bookings that put people, rooms, hardware and software licences on work across all projects, with their capacity, time off and workload."
ui_location: "Home > Plan"
ui_url: /dashboard/bookings
ui_access: "Every user, with a license that includes the Planner; what each user sees and edits of an event follows Event access"
sources:
  - https://github.com/ynput/ayon-server-production-planner/tree/2.5.0/frontend/src/Pages/Bookings
---

# Plan tab

<PageInfo />

![The Plan of the Planner addon: four artists over one week, with their capacity, their bookings on wing_it shots, a workload line per person and time off](assets/plan.webp)

The **Plan** page of the [Planner addon](index.md) is a studio-level timeline of booking events, grouped by resource by default. How planning is used in a production is described in [Planning](../../../guides/production/plan-the-studio.md). What each user sees and edits of an event is described in [Access and permissions](index.md#access-and-permissions).

## Timeline

### Event types

| Type (`event_type`) | UI label | Meaning |
|---|---|---|
| `capacity` | Capacity | Hours a resource can work. |
| `allocation` | Booking | Allocates one or more resources to work. |
| `absence` | Time off | Removes capacity. A time off without hours (all day) sets the day's capacity to zero; a time off with hours is subtracted from capacity. |
| `milestone` | Milestone | A key date. |

### Booking events

<Columns widths="55 45">
<Column>

A booking event has a label, a status, a time range with its hours, an optional repeat rule, the booked resources, an optional project and track, and the attributes of its event type.

</Column>
<Column>

![The dialog of a booking: the label 060_flying lighting, the status confirmed, the dates, Does not repeat, the booked person Paul Brooks and the project wing_it](assets/booking-dialog.png "Booking dialog")

</Column>
</Columns>

| Feature | Behavior |
|---|---|
| Creation | **Ctrl/Cmd**-drag creates a booking, **Ctrl/Cmd+Alt**-drag a time off and **Ctrl/Cmd**+double-click a milestone; `S` toggles creation mode. Right-clicking empty space offers **Create** > **Booking**, **Time off**, **Milestone** or **Capacity**, which switch to that creation mode. A new event in a group row takes the group's value; in a group without a single resource (such as a resource type or attribute group), the resource picker opens filtered to that group. |
| Fields | Label, type, status, time, repeat, duration, resources (with unit count), project, track and the attributes scoped to the event type. Each event records who created and last updated it, and when. |
| Form | The booking form opens as a popover, or docked next to the timeline. The docked form has an **Overview** tab with the fields, a **Details** tab with the attributes and the record data, searchable, where the **Scenario** of a booking can be changed, and the tabs other addons add, see [Frontend](index.md#frontend). |
| Project | A booking can be assigned to an AYON project. The project selector, and the **+** button of the sidebar when the Plan is grouped by **Project**, can create a new project; it is created as a skeleton project (name, code, label and color, default anatomy preset). An event's track and project must match: a track bound to a project accepts only events of that project, and a track without project accepts only events without one. |
| Status | New events take the default status. The status's **confirmed** flag decides whether the event counts as confirmed or unconfirmed workload. |
| Hours | An event has a start, an end and an optional net duration in seconds. In the form the duration is **hours total** or **hours per day** (a total is spread evenly over the days of the event: 8 hours over two days count 4 hours per day); the mode is saved with the event, and in hours per day, changing the dates keeps the hours per day. All-day events without hours are not counted in the workload. A time off has no net duration: an all-day time off shows the days it covers, a time off with hours the hours between its start and end. |
| Default hours | New events use a default duration, resolved in this order: the `duration` attribute of the booked resource, the duration of its resource type, the duration of the event type, then the global default (8 hours). Resource-based values apply only when all booked resources agree. The defaults are set in the [Default durations](settings.md#default-durations) addon settings. |
| Dependencies | Events can link to other events (`depends_on`, `dependents`) through the API; circular links are rejected by the database. The timeline does not draw them. |
| Search | Resources and events keep a text search index; it can be rebuilt through the API by managers. |

### Capacity and workload

![The rows of one artist: the workload line, green where the bookings match the capacity and red where two bookings overlap, above the capacity and the two bookings](assets/workload.png "Workload against capacity")

Capacity events are shown in a capacity row above each resource; a workload indicator above each resource shows how much of the capacity is booked. Both are toggled in the toolbar (**Shift+C** and **Shift+W**) and are on by default.

| Quantity | Computation |
|---|---|
| Capacity per day | Hours of `capacity` events minus hours of partial time off; zero when the day has an all-day time off. |
| Booked per day | Hours of `allocation` events, confirmed plus unconfirmed, spread over the days of each event. |
| Workload color | Grey to green with the booked share of capacity; full green at exactly 100 percent. Orange when over capacity by up to one hour per day. Red when over by more than one hour, including bookings on days without capacity. |
| Graph | Clicking the workload strip of a row shows that row's workload graph; **Workload** in the toolbar shows it for every row. Capacity is a dashed line and booked hours a solid line, per timeline unit. |
| Tooltip | Booked hours over capacity, and the hours **Left** or **Over**. |
| **Match capacity** | Event context menu action on bookings: creates capacity events equal to the booked hours, for each booked resource and every day of the bookings. Useful for bookings made before capacity was set, which show red because their resources have no capacity. |

### Time off

<Columns widths="45 55">
<Column>

A time off event (`absence`) removes capacity: an all-day time off sets the day's capacity to zero, a time off with hours is subtracted from it. Bookings over it then show as over capacity in the workload.

</Column>
<Column>

![An artist booked for the whole week with time off on Thursday and Friday, and the workload over capacity on those days](assets/time-off.png "Time off")

</Column>
</Columns>

### Recurring events

<Columns widths="55 45">
<Column>

Any event can repeat. The rule is an RFC 5545 `RRULE` with a time zone, evaluated in that zone (so wall-clock times hold across daylight-saving changes).

| Preset | Notes |
|---|---|
| Does not repeat, Daily, Weekly on a day, Monthly on the nth weekday, Annually, Every weekday | Presets end one calendar year after the event starts. |
| Custom | Day, week, month or year interval; weekdays for weekly rules; monthly by date or by nth weekday; ends on a date or after 1 to 10000 occurrences. |

Edits and deletions apply to this event only, this and following events, or the whole series. A deleted single occurrence is kept as a hidden ghost so the series does not recreate it. The API accepts any valid `RRULE` string.

</Column>
<Column>

![The repeat options of an event: Does not repeat, Daily, Weekly, Monthly on the nth weekday, Annually, Every weekday and Custom](assets/repeat.png "Repeat options")

</Column>
</Columns>

### Time zones

An event keeps the time zone it was planned in. The viewing time zone switcher changes only how the timeline is displayed and is stored in the browser. All-day events are stored as UTC calendar dates.

## Scenarios

![The scenario bar below the Plan: the live scenario and two other scenarios, each with its menu, and the button to add one](assets/scenarios.png "Scenarios")

Scenarios are separate versions of a plan. Events without a scenario are shared by every scenario. A booking is moved to another scenario in the **Details** of its form, also for several selected bookings at once. There is always at least one scenario: the studio plan starts with a live scenario named **Live**, the Schedule of a project with one named **Scenario 1**, and the last scenario can't be deleted.

| Action | Who |
|---|---|
| List scenarios | Everyone |
| Create, rename, set live, delete on the Plan | Admins |
| Create, rename, duplicate, set live, delete on the Schedule | Admins and managers |
| Reorder | Admins and managers |

The scenario menu offers **Delete**, **Details**, **Rename** and **Make Live**, and on the Schedule also **Duplicate** and **Sync**. Making a scenario live asks for confirmation and applies to all users; **Ctrl/Cmd**-click skips the confirmation. On the Plan, the live scenario cannot be deleted, and deleting another scenario requires typing its name. See [Synchronization with tasks](schedule-tab.md#synchronization-with-tasks) for the **Sync** action.

## Controls and interactions

### Shortcuts

Shortcuts work in the Plan and [Schedule](schedule-tab.md) timelines when no dialog or text field has focus.

| Action | Control |
|---|---|
| Move through time | The scrollbar under the timeline; held at either end, it keeps moving. |
| Jump to today | `T` |
| Zoom | `+`, `-`; `H` hour, `D` day, `W` week, `M` month, `Q` quarter, `Y` year (default week). Clicking a period in the header zooms into it, **Alt**-click zooms out. |
| Fit item, go to off-screen events | Hover an item and press `F`; `G` or the arrows at the timeline edges jump to events outside the view. |
| Select several | Drag a selection box; the selected events move together. |
| Move (Plan) | Context menu **Move** > to the next or previous day or week. |
| Create mode | `S` |
| Copy, paste | **Ctrl/Cmd+C**, **Ctrl/Cmd+V**. Events are copied as tab-separated rows with headers, so they paste into a spreadsheet; rows from a spreadsheet with the same columns (or **Title**, **Start Date**, **End Date** headers) paste back as events. **Ctrl/Cmd+V** pastes on the day of the selected event; **Paste** in the context menu pastes on the clicked row and day. |
| Duplicate | **Shift+Alt+Arrow** keys in the direction; in the Plan **Shift+Ctrl/Cmd+Left/Right** duplicates to the previous or next period |
| Delete | `Delete` or `Backspace` |
| Undo, redo | **Ctrl/Cmd+Z**, **Ctrl/Cmd+Shift+Z** or **Ctrl+Y**; 50 steps |
| Event info | **Ctrl/Cmd+I** |
| Refresh | **Shift+R** (Plan) |

### Context menus

Right-clicking the timeline opens a menu that depends on where the click lands.

<Columns widths="55 45">
<Column>

The menus of the Schedule are listed on the [Schedule tab](schedule-tab.md#context-menus) page.

</Column>
<Column>

![The right-click menu of an empty part of the Plan: Create with Ctrl+Drag, Paste, Pin, Event sorting and Group by](assets/plan-context-menu.png "Plan, empty space")

</Column>
</Columns>

| Where | Items |
|---|---|
| Plan, empty space | **Create** > **Capacity**, **Booking** (`S`), **Time off** (**Ctrl/Cmd+Alt**+drag), **Milestone** (**Ctrl/Cmd**+double-click), which switch to that creation mode; **Paste**; **Pin** or **Unpin** the row's group; **Event sorting**; **Group by**. |
| Plan, event | **Copy**, **Paste**; **Duplicate** > **Duplicate** (below), **Duplicate Left**, **Duplicate Right**, **Duplicate to previous** or **next** day or week; **Move** > to the next or previous day or week; **Edit**; **Match capacity** (bookings); **Show raw data**; **Create schedule** > **Task type**, **People**, **All** (on the Schedule's plan only); **Delete**. Milestones have the same menu without **Match capacity**, and a duplicated milestone stays a milestone. |
| Plan, group row | **Pin** or **Unpin**, **Export**, and, on a group of a resource, resource type, status or project, **Rename**, **Edit** and **Delete**. |
| Timeline header | **Zoom in**, **Zoom out**, **Navigate Previous**, **Navigate Next**. |

### Timeline settings

The display settings of the Plan and [Schedule](schedule-tab.md) timelines; they are saved in views, not in the addon settings.

| Setting | Options |
|---|---|
| Group by (Plan) | **Resources**, **Resource Type**, **Project**, **Status** and every attribute with options; several levels. An attribute of both events and resources is listed twice, as ***attribute* - Event** and ***attribute* - Resources**, to group by where a booking takes place or where a person is based. Groups can be pinned to the top. |
| Color by | Plan: **Event Type**, **Resource Type**, **Project**, **Status** and attributes with options. Schedule: **Default**, **Status** and task attributes with colored options. |
| Event sorting (Plan) | **Auto** stacks events compactly; otherwise one row per event, sorted by **Start Date**, **Duration**, **Name**, **Task Type** or **Resource Count**. |
| **Snap to events** | On by default: a dragged event snaps to the edges of nearby events. Times snap to the grid of the zoom level: hours in day view, days in week view. |
| Event preview | Hover preview, off by default. |
| [Views](../../web-ui/views.md) | Filters, grouping, sorting, zoom and the settings above are saved in views. |
| **Export** (Plan only) | **Export** in the menu of the sidebar header (all groups) or of a group row. Exports the bookings of a date range and selected groups as CSV (spreadsheet) or ICS (calendar), or copies them to the clipboard. On the Schedule, tasks can only be copied as tab-separated rows. |

## Related

- [Planner addon](index.md)
- [Resources tab](resources-tab.md)
- [Schedule tab](schedule-tab.md)
- [Planning](../../../guides/production/plan-the-studio.md)
- [Views](../../web-ui/views.md)
