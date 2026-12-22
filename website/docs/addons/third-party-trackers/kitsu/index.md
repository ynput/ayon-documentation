---
title: Kitsu addon
icon: kitsu
sidebar_label: Overview
description: "The AYON integration for Kitsu, a one-way sync from Kitsu to AYON: its requirements and setup, the pairing page in the Studio Settings, the tray login, launcher action and publishing to Kitsu on workstations, the processor service, what is synchronized, and its settings."
addon: kitsu
addon_repo: ayon-kitsu
addon_version: 1.2.8
addon_surfaces: [frontend, pipeline, services, server, settings]
addon_requires: {core: ">=0.3.0"}
addon_flags: []
verified: 2026-11-28
sources:
  - https://github.com/ynput/ayon-kitsu/tree/1.2.8
  - https://github.com/ynput/ayon-kitsu/releases
---

# Kitsu addon

<AddonInfo />

The Kitsu addon provides a one-way sync from a [Kitsu](https://www.cg-wire.com/kitsu) production tracker to AYON, for studios that track production in Kitsu and run the pipeline with AYON. Changes made in AYON are not sent to Kitsu, see [What it synchronizes](#what-it-synchronizes); only publishing writes to Kitsu, with notes and previews on the Kitsu tasks.

## Requirements

- A Kitsu server with Zou 0.19.0 or newer, and a Kitsu account (email and password) that the server and the service use to read Kitsu.
- AYON accounts for the artists. The synchronization can create them from the Kitsu persons, see [What it synchronizes](#what-it-synchronizes).

## Features

- **Project pairing**: pairs a Kitsu project with an AYON project and creates the AYON project from it, see [Kitsu tab](kitsu-tab.md).
- **Synchronization**: keeps the Kitsu structure in sync in AYON: episodes, sequences, shots, assets, edits, concepts, tasks, users and casting, see [What it synchronizes](#what-it-synchronizes).
- **Publishing to Kitsu**: posts publish comments as notes on the Kitsu tasks, with status changes and review files, see [What a publish does](#what-a-publish-does).
- **Show in Kitsu**: opens a project, folder or task in Kitsu from the launcher, see [Show in Kitsu](#show-in-kitsu).
- **Kitsu login**: signs artists in to Kitsu from the tray, and checks the login before an application starts, see [Kitsu login](#kitsu-login).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Store the email and password of the Kitsu account as secrets on the [Secrets](../../../ayon/web-ui/studio/secrets.md) page of the studio settings.
3. In the studio settings, set the Kitsu server URL and select the two secrets (see [General](settings.md#general)). Use an address that the AYON server and the service host can reach: `localhost` or `127.0.0.1` points to the container of the server or of the service, not to a Kitsu server on the same machine.
4. Start the `processor` service, with the addon version of the production bundle, see [`processor`](#processor) and [Addon services](../../../ayon/how-ayon-works/services.md).
5. Pair the Kitsu projects on the [Kitsu tab](kitsu-tab.md) of the Studio Settings.
6. Artists sign in to Kitsu once with **Kitsu Connect** in the tray, see [Kitsu login](#kitsu-login).

## Frontend

- [Kitsu tab](kitsu-tab.md), in the Studio Settings: pairs Kitsu projects with AYON projects and starts their synchronization.

## Pipeline

### Kitsu login

Each artist signs in to Kitsu with **Kitsu Connect** in the [tray menu](../../../pipeline/tray-and-launcher-window.md#tray-menu), which opens the **Kitsu Credentials** dialog for their Kitsu login and password. The tray checks the stored login when it starts and opens the dialog when it is missing or invalid. Applications launched from AYON and the [farm jobs](../../../pipeline/farm.md) they submit get this login, and notes and previews published to Kitsu are made as this user.

:::caution Applications need the Kitsu login
When Kitsu is enabled for the project, launching an application from AYON (or from the command line) stops with an error when the artist's Kitsu login is missing or invalid, or when the Kitsu server is not set or can't be reached.
:::

### Show in Kitsu

A **Show in Kitsu** action in the [launcher](../../../pipeline/tray-and-launcher-window.md#actions-pane) opens the selected project, folder or task in Kitsu in the web browser. Folders and tasks must have been synchronized from Kitsu.

### What a publish does

How a publish runs is described in [Publishing](../../../pipeline/publishing.md). Publishing sends a product to the Kitsu task of its AYON task. The Kitsu addon adds:

- **Collect**:
  - **Collect Kitsu Family** picks the products: a product goes to Kitsu when it matches a profile of [Collect Kitsu Family](settings.md#collect-kitsu-family), by application, product type and task, with **Add Kitsu Family** on. The other products are published to AYON only.
  - **Kitsu user session** signs in to Kitsu with the artist's Kitsu login, and **Kitsu entities** finds the Kitsu project, entity and task of each instance. The publish fails when the AYON project isn't paired or the Kitsu entity can't be found.
  - **Collect Kitsu farm environment variables** adds the Kitsu server and the artist's Kitsu login to the environment of [farm jobs](../../../pipeline/farm.md).
- **Integrate**:
  - **Kitsu Note and Status** posts, for each picked product, a note on its Kitsu task, with the publish comment as the text, or the [custom comment template](settings.md#integrate-kitsu-note) when it is enabled. The note is posted even without a comment. It keeps the task status, unless **Set status on note** is on: then it sets the status of the **Note shortname** (by default `wfa`), when the status change conditions allow it.
  - **Kitsu Review** uploads the product's representations tagged `kitsureview` as previews of that note; by default the preview revision is the AYON version number (see [Integrate Kitsu Review](settings.md#integrate-kitsu-review)). The tag comes from the review outputs of [Extract Review](../../essentials/core/settings.md#extract-review), whose defaults add it for `render` and `review` products. A product without such a representation, such as a model published without a review, gets the note without a preview.

<Columns widths="60 40">
<Column>

![The Custom comment setting of Integrate Kitsu Note with a Markdown table template: comment, version, product type and name, filled from {comment}, {version}, {productType} and {name}](assets/custom-comment-setting.webp)

</Column>
<Column>

![The resulting note on the Kitsu task: status TODO, a table with Test publishing model, version 2, product type model and name modelMain, and the Revision 2 preview](assets/custom-comment-note.webp)

</Column>
</Columns>

<p align="center"><em>Left: a custom comment template. Right: the note it posts on the Kitsu task, with the preview of revision 2.</em></p>

:::caution Kitsu revisions are not AYON versions
AYON versions belong to a product; Kitsu revisions belong to a task. With [Match version number](settings.md#match-version-number) on (the default), the revisions follow the versions as long as only one product is published to the task and nobody uploads previews in Kitsu directly; such an upload can also make later publishes fail. When several products are published to the same task, their version numbers mix in the task's revisions and no longer match; a [comment template](settings.md#integrate-kitsu-note) with `{name}` and `{version}` shows which product and version each note belongs to.
:::

## Services

### `processor`

<Columns widths="55 45">
<Column>

Started on the [Services](../../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **Kitsu**, the addon version of the production bundle, and service **processor**. It signs in to Kitsu with the secrets from the settings and:

- runs a full synchronization of every paired project when it starts, and of one project when it is paired or **Sync now** is used;
- listens to the Kitsu event stream and sends each change of a paired project to the server;
- reconnects to Kitsu on its own when the connection drops or the Kitsu session expires.

What is synchronized is described under [Server](#server).

</Column>
<Column>

![The Spawn a new service dialog for the Kitsu processor: host worker, addon Kitsu, service processor, service name kitsu-processor, and the Production settings variant](assets/spawn-processor.webp)

</Column>
</Columns>

## Server

### Pairing and project creation

Pairing creates the AYON project from the primary [anatomy preset](../../../ayon/web-ui/studio/anatomy-presets.md) and then takes from the Kitsu project:

- its task types and statuses, which replace those of the preset;
- the values of the project attributes **FPS**, **Frame start**, **Frame end**, **Resolution width**, **Resolution height**, **Description**, **Start date** and **End date**.

The folder types come from the preset; `Edit` and `Concept` are added later when the synchronization needs them. Pairing then requests a full synchronization, see [Events](#events).

### Kitsu ids

The addon adds no attributes. The link to Kitsu is kept in the data of the AYON entities, which the web app doesn't show and the API returns:

- project: `kitsuProjectId`, the id of the paired Kitsu project. A project with it counts as paired.
- folders, tasks and users: `kitsuId`, the id of their Kitsu entity.

### What it synchronizes

| Kitsu entity | In AYON | Notes |
|---|---|---|
| Project | Project anatomy and attributes | Updated on Kitsu project changes. |
| Asset | Folder of the folder type `Asset`, below a folder for its asset type | The asset type folders are created below a root folder `Assets`. An asset whose type changes in Kitsu moves to the folder of its new type. |
| Episode, Sequence, Shot, Edit, Concept | Folders of the same folder type | The parent is the Kitsu parent; entities without one go below a root folder named after the type in plural. The folder types `Edit` and `Concept` are added to the project when missing. |
| Task | Task of the folder | Missing task types and statuses are added to the project, named by the [default sync info](settings.md#default-sync-info); new statuses also take their color from Kitsu. Assignees are matched to AYON users. |
| Person | AYON user, named `first.last` | Only when [Sync users](settings.md#sync-users) is on. A new user gets the default password from the settings, which the user should change. The AYON role comes from the Kitsu role by the role mapping, the user gets the configured access group, and a person deactivated in Kitsu becomes an inactive user. Existing users are not renamed. |
| Casting | Links of the configured link type between shots or assets and the assets cast in them | Only when [Sync casting](settings.md#sync-casting) is on. Links removed from the casting are deleted. |

Deleting an entity in Kitsu deletes the matching folder or task in AYON, with its content. Folder names come from Kitsu: a folder renamed in Kitsu is renamed in AYON, and a folder renamed in AYON gets its Kitsu name back at the next synchronization of the entity.

### Endpoints

Under `/api/addons/kitsu/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /pairing` | Lists the Kitsu projects and their paired AYON projects (the [Kitsu tab](kitsu-tab.md)) |
| `POST /pairing` | Pairs a Kitsu project: creates the AYON project and requests a synchronization |
| `POST /sync/{project_name}` | Requests a full synchronization of a paired project (**Sync now**) |
| `POST /push` | Creates or updates AYON entities from Kitsu entities; used by the service |
| `POST /remove` | Deletes AYON entities of deleted Kitsu entities; used by the service |
| `GET /users` | Lists the AYON users with their Kitsu ids; used by the service |

The endpoints are for managers.

### Events

| Event | When | Used by |
|---|---|---|
| `kitsu.sync_request` | A project is paired, or **Sync now** is used. | The `processor` service, which starts a full synchronization of the project. |
| `kitsu.sync` | The service takes a sync request. | The service, to track the synchronization job, which is retried up to three times. |

Changes written by the synchronization emit the server's usual `entity.folder.*` and `entity.task.*` events.

## Settings

The server URL and login secrets are studio settings; the publish and sync settings can be overridden per project. All settings are described on the [settings page](settings.md).

<SettingLocation uri="ayon+settings://kitsu" scope="studio project" />

## Related

- [Addon services](../../../ayon/how-ayon-works/services.md)
- [Creating a project](../../../ayon/how-ayon-works/creating-a-project.md)
