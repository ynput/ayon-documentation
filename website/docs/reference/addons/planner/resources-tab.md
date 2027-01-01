---
title: Resources tab
sidebar_label: Resources tab
description: "The Resources tab that the Planner addon adds to the AYON dashboard: the table of resources that can be booked, person resources and their visibility, filtering and editing, and the attributes, resource types and booking statuses of the Planner with attribute access."
addon: planner
addon_repo: ayon-server-production-planner
addon_version: 2.5.0
addon_flags: [licensed, beta]
addon_private: true
verified: 2026-12-31
ui_purpose: "Manages the resources that can be booked on the Plan, and the attributes, resource types and booking statuses of the Planner."
ui_location: "Home > Resources"
ui_url: /dashboard/resources
ui_access: "Every user, with a license that includes the Planner; admins and managers edit resources and the Attributes mode"
sources:
  - https://github.com/ynput/ayon-server-production-planner/tree/2.5.0/frontend/src/Pages/Resources
---

# Resources tab

<PageInfo />

![The Resources page: a table of resources with their name, resource type, attributes and ID](assets/resources.webp "Resources page")

The **Resources** page of the [Planner addon](index.md) lists resources in a table with the columns **Name**, **Resource Type**, one column per attribute, and **ID**. Resources are what the [Plan](plan-tab.md) books: people, rooms, hardware and software licences.

## Resources table

| Feature | Behavior |
|---|---|
| Person resources | Every AYON user (except support and service users) gets a `person` resource, created when the addon starts and whenever a user is created. A person resource can also exist without an AYON user, for example as a placeholder; only `person` resources can be linked to a user. |
| Visibility of people | Users who are not managers see another person resource only when the two users share at least one project through access groups; otherwise the resource is redacted (empty label and no attributes). When the server limits user visibility, all other people are redacted. Managers and admins are never redacted. |

## Attributes, resource types and statuses

![The Attributes mode of the Resources page: Statuses, Resource Types, Duration, Department, Task Types, Effort and Billable, with their field types and scopes](assets/attributes.png "Attributes mode")

Admins and managers get an **Attributes** mode on the page with lists for attributes, resource types and booking statuses.

| Item | Details |
|---|---|
| Attribute scopes | `resource` (optionally limited to resource types) and `event` (optionally limited to event types). A scope without a list applies to all types. |
| Data types | The AYON attribute types: `string`, `integer`, `float`, `boolean`, `datetime`, `list_of_strings`, `list_of_integers`, `list_of_any`, `list_of_submodels` and `dict`. An enum can be fixed options or resolved from a server enum such as `taskTypes`. |
| Default attributes | **Department** (resource and event scopes, with Animation, Lighting, Layout options), **Task Types**, **Effort**, **Billable** (event scope), **Duration** (resource scope, float). Created only when missing. |
| Attribute access | In the **Access** section of an attribute: **No access** (hidden), **Viewer** (read-only) or **Editor** for everyone, users or access groups. With no rules, everyone is an editor. Managers and admins always have full access. For example, a rate attribute can be hidden from everyone, visible to supervisors and editable by producers. |
| Resource types | Label, icon, color, order. A type that resources use can't be deleted: move them to another type first. Deleting a type removes it from the scopes of the attributes. |
| Booking statuses | Label, color, icon, order, **confirmed** flag (any number of statuses can be confirmed) and one **default** status applied to new events. New installs have **Confirmed** (confirmed), **Tentative** (default), **Pencil** and **Pencil 2**. |

## Controls and interactions

### Editing resources

| Feature | Behavior |
|---|---|
| Resource editing | Only admins and managers can create (**Create new resource**), duplicate, edit or delete resources. Selecting several rows edits them together in the side panel; fields with different values show as mixed. Deleting a resource removes its bookings. |
| Undo | 100 steps on the Resources page. |

### Filtering

| Feature | Behavior |
|---|---|
| Filtering | Filter by resource type, by attribute, and by **Linked User** (**Has Linked User** or **No Linked User**); a new resource takes the values of the active filter. The resource picker of a booking has an **Advanced Resources Search** by attribute. |
| **Show restricted resources** | Lists person resources that are redacted for the current user. Admins and managers always see everything. |

## Related

- [Planner addon](index.md)
- [Plan tab](plan-tab.md)
- [Users](../../web-ui/studio/users.md)
