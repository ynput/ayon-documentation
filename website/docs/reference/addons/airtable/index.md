---
title: Airtable addon
icon: airtable
sidebar_label: Overview
description: "The AYON integration for Airtable, a two-way sync of version statuses between AYON and an Airtable table: its requirements, the tray entry and the editorial return publish plugins on workstations, the leecher, processor and transmitter services, what is synchronized, and its settings."
addon: airtable
addon_repo: ayon-airtable
addon_category: third-party-trackers
addon_version: 0.1.1
addon_surfaces: [pipeline, services, server, settings]
addon_requires: {server: ">=1.0.7", launcher: ">=1.0.2"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-airtable/tree/0.1.1
  - https://github.com/ynput/ayon-airtable/releases
---

# Airtable addon

<AddonInfo />

The Airtable addon provides a two-way sync of version statuses between one table of an [Airtable](https://www.airtable.com/) base and AYON, for studios that track versions in Airtable: a status change on either side updates the other, see [What it synchronizes](#what-it-synchronizes). Its publish plugins are meant to write an editorial return back into the table, but don't work in 0.1.1, see [What a publish does](#what-a-publish-does).

## Requirements

- An Airtable personal access token, stored as an AYON [secret](../../web-ui/studio/secrets.md).
- An Airtable base with a table that has the fields named in the [attribute mapping](settings.md#airtable--ayon-attributes-mapping). The options of its status field must match the statuses of the AYON projects, and those of its tags field the task types.

## Features

- **Version status synchronization**: version statuses kept in step between AYON and Airtable in both directions, see [What it synchronizes](#what-it-synchronizes).
- **Version records**: an Airtable record created for each new AYON version, see [What it synchronizes](#what-it-synchronizes).
- **Editorial return**: meant for editorial publishes to write their name into the Airtable records of the products picked in the Publisher; it doesn't work in 0.1.1, see [What a publish does](#what-a-publish-does).
- **Token check**: the tray shows whether the Airtable token is valid, see [Tray menu](#tray-menu).

## Pipeline

### Tray menu

The addon adds an **Airtable** menu to the [tray menu](../../pipeline/tray-and-launcher-window.md#tray-menu) with one disabled entry, **Airtable API Key: Valid** or **Airtable API Key: Invalid**, from a request to the Airtable API with the token of the settings. The tray also runs a local web server through which the publish plugins read the Airtable table.

Applications launched from AYON get the token, the base and table names and the mapped project, product name and version fields in their environment, for the publish plugins.

### What a publish does

How a publish runs is described in [Publishing](../../pipeline/publishing.md). For `editorial` and `editorial_pkg` instances, the Airtable addon is meant to write the editorial return into Airtable:

- **Collect**:
  - **Collect Airtable API** collects the token, base and table names and the mapped fields from the environment set by the addon.
  - **Collect Product Name For Editorial Return (Airtable)** reads the product names of the current project from the Airtable table and offers them in the [Publisher](../../pipeline/publisher.md) as the multi-selection **Product Name for Editorial Return**. The publish fails when the table can't be reached.
- **Integrate**: after core's integration, **Collect Editorial Return** writes the name of the instance into the field `Editorial_Return` of the Airtable record of each selected product name. The field name is fixed: the table must have a field with this name.

:::warning Editorial publishes fail
In 0.1.1 **Collect Product Name For Editorial Return (Airtable)** stops with an error, so publishing an `editorial` or `editorial_pkg` instance fails while the addon is in the bundle, and no editorial return is written. No setting turns the plugin off: publish editorial products with a bundle without the Airtable addon.
:::

## Services

The services are started on the [Services](../../web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **Airtable**, the addon version of the production bundle, and the service. All three must use the same addon version and settings variant. They read the studio settings, and don't start until the base name and the token secret are set.

### `leecher`

Registers a webhook for table data updates on the Airtable base, reads its payloads at the **Poll Interval** of the settings and stores them in AYON as `airtable.leech` events. It removes the webhook when it stops. Airtable changes are only picked up while the leecher runs.

### `processor`

Processes the stored `airtable.leech` events and updates the AYON versions, see [What it synchronizes](#what-it-synchronizes). The processor can be restarted without losing the stored events.

### `transmitter`

Listens to the AYON version events and writes the changes to Airtable, see [What it synchronizes](#what-it-synchronizes).

## Server

### Attributes

The addon creates three attributes on the server when it starts, and asks for a server restart when it created or changed them:

- `airtableId` and `airtablePath`, on projects, folders, tasks and versions: the id and URL of the Airtable base, written on versions by the synchronization.
- `airtablePush`, on projects, on by default: whether the project's version changes are sent to Airtable.

### What it synchronizes

Only versions are synchronized. The Airtable fields are the ones of the [attribute mapping](settings.md#airtable--ayon-attributes-mapping); a field whose mapping is empty is skipped.

| Direction | Trigger | Effect |
|---|---|---|
| AYON to Airtable | `entity.version.created` and `entity.version.status_changed`, for projects with `airtablePush` on | Creates or updates the record that matches the project, the product name and, for a status change, the version id. It writes the project, version id, status, version number (three digits, such as `001`), the task type as tag, and the product name. |
| Airtable to AYON | The Airtable webhook for table data updates | For each changed record with the mapped project, status and version id fields, sets the status of the AYON version when the project has that status, and writes the base id and URL to `airtableId` and `airtablePath`. |

:::caution Other fields of the record are cleared
An update from AYON replaces the whole Airtable record: the fields that are not in the [attribute mapping](settings.md#airtable--ayon-attributes-mapping) lose their value. Keep other data in another table.
:::

Immutable versions are not changed in either direction. Changes made by the services themselves are ignored in the AYON to Airtable direction, so updates do not loop.

:::note Not synchronized
The **Assignee** mapping exists in the settings, but assignees are not synchronized; that would need an Airtable Enterprise plan. There is no setting to choose which task types are synchronized.
:::

### Endpoints

Under `/api/addons/airtable/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /AirtableBase` | Checks the Airtable token of the service settings of a settings variant against the Airtable API. |

The endpoint needs no sign-in. In 0.1.1 it always answers with an error; the tray menu shows whether the token is valid.

### Events

| Event | When | Used by |
|---|---|---|
| `airtable.leech` | The leecher reads the webhook payloads of the Airtable base. | The `processor`, which updates the AYON versions. |
| `airtable.proc` | The processor takes an `airtable.leech` event. | The `processor`, to track the job, retried up to twice. |
| `airtable.push` | The transmitter takes an AYON version event. | The `transmitter`, to track the job, retried up to twice. |

## Settings

<SettingLocation uri="ayon+settings://airtable" scope="studio project" />

The attribute mapping can be overridden per project, and the project values are passed to applications on launch. The service settings (base, table, token secret and poll interval) are read by the services from the studio settings only. See the [settings page](settings.md).

## Related

- [Addon services](../../server/services.md)
- [Secrets](../../web-ui/studio/secrets.md)
- [What a new project gets](../../server/creating-a-project.md)
