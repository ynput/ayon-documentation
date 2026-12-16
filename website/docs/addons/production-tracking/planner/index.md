---
title: Planner addon
icon: planner
sidebar_label: Overview
description: "The AYON Planner addon: the studio Plan of bookings, the Resources page and the project Schedule it adds to the web app, subtasks, access and permissions, the data it stores, the synchronization with tasks, its endpoints and events, what other addons can add to it, and its settings."
addon: planner
addon_repo: ayon-server-production-planner
addon_version: 2.4.0
addon_surfaces: [frontend, server, settings]
addon_requires: {server: ">=1.17.3"}
addon_flags: [licensed, beta]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-server-production-planner/tree/2.4.0
---

# Planner addon

<AddonInfo />

![The Plan of the Planner addon: four artists over one week, with their capacity, their bookings on wing_it shots, a workload line per person and time off](../../../production-tracking/assets/planning/plan.webp)

The Planner addon adds resource planning and task scheduling to the AYON web app: a studio **Plan** of bookings, a **Resources** page, and a **Schedule** tab in each project. Producers and coordinators use it to book people and other resources on work and to schedule the tasks of a project. How planning is used in a production is described in [Planning](../../../production-tracking/planning.md).

## Requirements

- The [Power Pack](../power-pack/index.md) in the production bundle.
- A subscription that includes the addon, linked to the server on [Ynput Cloud](../../../ynput-cloud/index.md). Without it, the Planner pages show a license screen.

## Features

- **Plan**: a studio-level timeline of bookings that put people, rooms, hardware and software licences on work, across all projects, see [Plan tab](plan-tab.md).
- **Capacity and workload**: the hours each resource can work, and a workload line that shows when bookings exceed them, see [Capacity and workload](plan-tab.md#capacity-and-workload).
- **Time off and milestones**: absences that remove capacity, and key dates such as deliveries, see [Time off](plan-tab.md#time-off).
- **Recurring events**: events that repeat, such as a working week or dailies, with exceptions for single occurrences, see [Recurring events](plan-tab.md#recurring-events).
- **Scenarios**: separate versions of the studio plan and of each project's schedule, one of them live, see [Scenarios](plan-tab.md#scenarios).
- **Resources**: resources, resource types, booking statuses and custom attributes, with access per attribute, see [Resources tab](resources-tab.md).
- **Schedule**: a timeline of a project's tasks with their dates and assignees, with the studio plan shown above it, kept in sync with the tasks, see [Schedule tab](schedule-tab.md).
- **Subtasks**: tasks split into dated subtasks, also shown in the details panel and task tables, see [Subtasks](subtasks.md).
- **Views and export**: saved timeline views, and export of bookings as CSV or ICS, see [Timeline settings](plan-tab.md#timeline-settings).
- **Event access**: who can see and edit events, for the studio and per project, see [Access and permissions](#access-and-permissions).

## Setting up

1. Install the addon from the [Market](../../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Optionally, set the [Event access](settings.md#event-access) and the [Default durations](settings.md#default-durations) in the addon settings.
3. On the [Resources tab](resources-tab.md), add the resources other than people, and the attributes, resource types and booking statuses the studio needs. Every AYON user already has a person resource.

The addon can also be added to a staging or developer bundle, which is then selected in the **Bundle mode** of the [App header](../../../ayon/web-ui/app-header.md).

:::caution
All bundles share the same Planner data, so changes made while testing in a staging or developer bundle are real. To try changes safely, use a scenario that is not live.
:::

## Frontend

- [Plan tab](plan-tab.md), **Home > Plan**: the studio timeline of bookings, capacity, time off and milestones.
- [Resources tab](resources-tab.md), **Home > Resources**: resources, resource types, booking statuses and attributes.
- [Schedule tab](schedule-tab.md), in the project tab row: the timeline of the project's tasks and subtasks.
- [Subtasks](subtasks.md): the **Subtasks** tab of the details panel and the **Subtasks** column of task tables.
- **Additions from other addons**: other addons can add items to the right-click menus of booking and task events, controls to the header of the booking form, tabs to the docked booking form, and small badges and items to the event bars of the Plan and Schedule timelines.

The studio-level **Projects** page belongs to the AYON web app itself and is available without the addon. Without the addon, `/dashboard/planner` and the project **Schedule** tab show a feature overview, and the subtasks views show a notice about the Planner addon.

:::tip

<Columns widths="55 45">
<Column>

With the addon in a staging or developer bundle, the Planner tabs show a dot; its tooltip names the addon version and the bundle.

</Column>
<Column>

![The Schedule tab with a dot and the tooltip Using planner 2.3.6 from the dev bundle](assets/dev-bundle-tab.png "Planner from a developer bundle")

</Column>
</Columns>
:::


## Server

### Access and permissions

- **Opening the Planner and reading events:** the **Plan**, **Resources** and **Schedule** tabs are open to every user. The [Event access](settings.md#event-access) addon settings decide how much of an event each user sees: without access, the event shows with its details redacted. Attribute values follow the access of each [attribute](resources-tab.md#attributes-resource-types-and-statuses).
- **Editing bookings on the Plan:** needs the **Editor** level in [Event access](settings.md#event-access), for the event's project or, for an event without a project, at studio level; setting an attribute also needs **Editor** access to that attribute. This level comes from the Event access rules only, not from the task permissions of the user's access groups.
- **Editing the Schedule:** follows the project permissions of AYON, not Event access. A user who is not an admin or manager needs an [access group](../../../ayon/web-ui/studio/permissions.md) on the project that allows updating the task's folder (reading it is enough to see the task events) and, when the access group limits attribute writes, write access to `startDate`, `endDate` and `assignees`.
- **Managing resources:** only admins and managers create, edit and delete resources, resource types, booking statuses, attributes and scenarios.

Event access rules are evaluated by the AYON server's entity access helper. In the open-source server that helper is a placeholder that allows everything, so rules take effect only on a server that implements it.

### Data the addon stores

| Entity | What it is | Stored in |
|---|---|---|
| Resource | Anything that can be booked: label, resource type, attributes, optional link to an AYON user (`person` type only). The pool flag exists in the data model but is hidden in the interface. | `public.planner_resources` |
| Resource type | Category of resources with label, icon and color. Defaults on first start: Person, Room, Software, Hardware. | `public.planner_resource_types` |
| Attribute | Custom field of resources and/or events, with data type, scopes, optional enum options and an access list. | `public.planner_attributes` |
| Booking event | An item on the Plan timeline: type, label, time range, status, optional project, track and scenario, attributes, resources, links between events. | `public.planner_booking_events` |
| Booking | One resource's slice of a booking event (unit count, time range, net duration). Workload is computed from these rows. | `public.planner_bookings` |
| Booking status | Label, color, icon, a **confirmed** flag and a **default** flag. | `public.planner_booking_statuses` |
| Track | A named lane that groups events, optionally bound to one project. | `public.planner_booking_tracks` |
| Recurrence schedule | An RFC 5545 rule with time zone that generates events. | `public.planner_booking_schedules` |
| Scenario | A named copy of a plan. Exactly one scenario per set is live. Booking scenarios are studio-wide; the Schedule has its own scenarios per project. | `planner_scenarios` in `public` and in each project schema |
| Task event | The bar of a task, or of a subtask, in a scenario of the project Schedule. | `planner_task_events` in the project schema |

Event access and attribute access are not stored in these tables but in the [addon settings](settings.md#event-access) and in each attribute's access list.

### Synchronization with tasks

The Planner follows the server events `entity.task.created`, `entity.task.attrib_changed`, `entity.task.assignees_changed` and `entity.task.data_changed` to update the task events of the live scenario of the Schedule, and `entity.user.created` to create a person resource. Changes in the live scenario are written back to the tasks: `attrib.startDate`, `attrib.endDate`, `assignees`, `data.subtasks`, `data.subtaskSyncID` and `data.schedulerSyncData`. The handlers are active only when the addon version is the production bundle's version; `bundle.updated` runs the setup again. The directions and triggers are described in [Synchronization with tasks](schedule-tab.md#synchronization-with-tasks).

### For other addons

Other server addons can call the Planner in-process: the workload of the studio (available, confirmed and unconfirmed time, for managers), the booking events that match a filter, and a check that a user may read a booking event, which the Planner uses to let other addons link their data to bookings.

### Endpoints

Under `/api/addons/planner/<version>`:

| Endpoint | What it does |
|---|---|
| `POST /booking/events`, `PATCH`, `DELETE /booking/events/{id}`, `POST /booking/events/find` | Booking events. `DELETE` takes `scope`: `event`, `future` or `schedule`. |
| `POST`, `DELETE /booking/events/{id}/schedule`, `POST /booking/events/{id}/split-schedule`, `/booking/schedule` | Recurrence of events. |
| `/booking/resources`, `/booking/resource-types`, `/booking/statuses`, `/booking/tracks`, `/booking/attributes` | Resources and their configuration, each with a list or `find`, create, change and delete. |
| `POST /booking/find-allocations` | Capacity and booked time per resource and time step, for the workload line. |
| `POST /booking/workload` | Available, confirmed and unconfirmed time per day, week or month, grouped and filtered. For managers. |
| `GET /booking/planner-access` | Event and attribute access level of the current user. |
| `POST /booking/rebuild-search-index` | Rebuilds the text search index of resources and events. For managers. |
| `/scenarios`, `POST /scenarios/{id}/duplicate`, `/tags` | Scenarios (studio, or `?project=`) and tags. |
| `/taskEvents`, `POST /taskEventsOperations`, `POST /taskGroups`, `POST /taskGroups/adjust`, `POST /syncEventsToTasks` | Schedule task events and their sync with the tasks (with `project`). |
| `/setup/booking`, `/setup/scheduler/{project}` | Initialization status and initialization of the Plan and of a project's Schedule. |

The endpoints need a signed-in user. Changes to resources, resource types, booking statuses, attributes and scenarios are for admins and managers. The legacy `/events`, `/tracks` and `/setup` routes are deprecated.

### Events

| Event | When | Used by |
|---|---|---|
| `planner.scenario.created` | A scenario is created or duplicated. | The Plan and Schedule pages, to refresh their scenarios. |
| `planner.scenario.updated` | A scenario is renamed, moved or made live. | The Plan and Schedule pages, to refresh their scenarios. |
| `planner.scenario.deleted` | A scenario is deleted. | The Plan and Schedule pages, to refresh their scenarios. |
| `scheduler.event.created`, `scheduler.event.updated`, `scheduler.event.deleted` | A task event of the Schedule is created, changed (also by the sync with the tasks and by group adjustment) or deleted. | The Schedule page, to refresh its task events. |

## Settings

<SettingLocation uri="ayon+settings://planner" scope="studio project" />

The settings cover event access, the default durations of new events, color presets and the tags of Schedule events. Event access is a studio setting; the others can be overridden per project. Resources, resource types, booking statuses and attributes are not addon settings: they are managed on the [Resources tab](resources-tab.md). See the [settings page](settings.md).

## Related

- [Planning](../../../production-tracking/planning.md)
- [Split work into small steps](../../../production-tracking/split-work-into-small-steps.md)
- [Views](../../../ayon/web-ui/views.md)
- [Teams](../../../ayon/web-ui/project/teams.md)
- [Users](../../../ayon/web-ui/studio/users.md)
