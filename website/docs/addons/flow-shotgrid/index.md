---
title: Flow (ShotGrid) addon
icon: flow-shotgrid
sidebar_label: Overview
description: "The AYON integration for Autodesk Flow Production Tracking (ShotGrid), a two-way sync between Flow and AYON: its requirements and setup, the Shotgrid tab of the Studio Settings, the movie path publish plugin, the leecher, processor and transmitter services, what is synchronized, and its settings."
addon: shotgrid
addon_repo: ayon-shotgrid
addon_category: third-party-trackers
addon_version: 0.6.22
addon_surfaces: [frontend, pipeline, services, server, settings]
addon_requires: {server: ">=1.12.5", core: ">=0.3.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-shotgrid/tree/0.6.22
  - https://github.com/ynput/ayon-shotgrid/releases
---

# Flow (ShotGrid) addon

<AddonInfo />

The Flow (ShotGrid) addon provides a two-way sync between [Autodesk Flow Production Tracking](https://www.autodesk.com/products/flow-production-tracking), formerly ShotGrid, and AYON, for studios that track production in Flow and run the pipeline with AYON. Projects, the hierarchy, tasks, statuses, versions, notes and playlists follow changes on either side; reviewables go from AYON to Flow, see [What it synchronizes](#what-it-synchronizes). The addon keeps the name `shotgrid` in AYON, and its settings and Studio Settings tab are titled **Shotgrid**.

## Requirements

- A Flow site, with admin access to create a script for AYON and to change the tracking settings of the projects.
- For a manual synchronization from Flow, a Flow project name without spaces and a project code that doesn't start with a number.

## Features

- **Project synchronization page**: the Flow and AYON projects side by side, with manual synchronization in either direction and user import, see [Shotgrid tab](shotgrid-tab.md).
- **Automatic synchronization**: hierarchy, tasks, statuses, assignees, attributes, versions, notes and playlists kept in step in both directions, see [What it synchronizes](#what-it-synchronizes).
- **Reviewables to Flow**: reviewables uploaded in AYON are uploaded to the matching Flow version, see [What it synchronizes](#what-it-synchronizes).
- **Movie paths**: publishing writes the path of a review file onto the synchronized Flow version, see [What a publish does](#what-a-publish-does).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In Flow, open **Admin > Scripts** and add a script for AYON with the **API Admin** permission group. Copy the application key when the script is saved, since Flow shows it only once.
3. Store the application key as a secret on the [Secrets](../../ayon/web-ui/studio/secrets.md) page of the studio settings.
4. In the studio settings, set the Flow site URL and the project code field (see [Connection](settings.md#connection)). In [Service settings](settings.md#service-settings), select the secret in **ShotGrid's Script api key** and enter the name of the Flow script in **ShotGrid's Script Name**.
5. In each Flow project, open **Project Actions > Tracking Settings**, make the entity types to synchronize visible, and set their hierarchy, for example `Shot` under `Sequence`, `Sequence` under `Episode` and `Asset` under its asset type. A hidden entity type is skipped. An entity type with a flat hierarchy is synchronized directly under the project folder, unless [Folder re-parenting](settings.md#folder-re-parenting) places it elsewhere.
6. Choose the synchronized entity types and the attribute mapping in the [compatibility settings](settings.md#shotgrid--ayon-compatibility-settings). Tasks need `Task` and comments need `Note` in **ShotGrid Enabled Entities**.
7. Start the `ShotgridLeecher`, `ShotgridProcessor` and `ShotgridTransmitter` services, see [Services](#services). The leecher and the processor read the addon settings when they start: restart them after changing the settings.
8. Synchronize each project once on the [Shotgrid tab](shotgrid-tab.md), which also creates the project on the side where it is missing:
   - A project from Flow: **Flow ► AYON** adds the Flow entity types, statuses and pipeline steps to the AYON project anatomy as folder types, statuses and task types.
   - A project from AYON: **AYON ► Flow** creates the Flow project and its AYON fields. It stops with an error when a folder type of the AYON project is an enabled entity type that is hidden in the tracking settings of the Flow project.

   Synchronize again after enabling entity types or changing the tracking settings.
9. Import the Flow users with **Sync Active Users** on the [Shotgrid tab](shotgrid-tab.md), and give them access to the projects on the **Project access** page, see [Permissions](../../ayon/how-ayon-works/permissions.md#layer-2-access-groups). Task assignees are matched through the imported users.
10. Turn on automatic synchronization for each project, see [Automatic synchronization](#automatic-synchronization).

## Frontend

- [Shotgrid tab](shotgrid-tab.md), in the Studio Settings: lists the Flow and AYON projects, starts manual synchronizations and imports Flow users.

## Pipeline

### What a publish does

How a publish runs is described in [Publishing](../../pipeline/publishing.md). The Flow addon adds:

- **Collect**: **Collect Shotgrid farm environment variables** adds `AYON_SG_USERNAME` to the environment of [farm jobs](../../pipeline/farm.md) submitted from a local publish, when it is set.
- **Integrate**: **Integrate event for Flow movie paths** writes the local path of a published review file onto the synchronized Flow version:
  - It picks the representation by the profiles of [Synchronize movie path information to Flow(SG)](settings.md#synchronize-movie-path-information-to-flowsg), by host, product base type, task type and task name.
  - A single file sets `sg_path_to_movie`. An image sequence sets `sg_path_to_movie` and `sg_path_to_frames`, with `#` for the frame number, and a version with a slate sets `sg_frames_have_slate`.
  - Without a matching profile or representation, the path of the published thumbnail is used, when there is one.
  - Farm instances are skipped.
  - The plugin sends the paths to the server, which emits a `flow.version.mediapath` event for the `ShotgridTransmitter`, see [Events](#events).

The addon also registers the representation trait `shotgrid.moviepath.v1` (**Use as sg_path_to_movie**).

## Services

The services are started on the [Services](../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **Shotgrid**, the addon version of the production bundle, and the service. They log in to Flow with the script of the [service settings](settings.md#service-settings), which also set how often they process events.

### `ShotgridLeecher`

Reads the Flow event log for the enabled entity types of the projects that have **Ayon Auto Sync** on, and stores each Flow event in AYON as a `shotgrid.event` event. The leecher and the processor are separate so that the processor can be restarted without losing events.

:::caution Changing the Flow site
The leecher continues from the last Flow event id stored in AYON. When that id is higher than the latest event of the Flow site, which happens when the site changed, it logs a warning; the earlier `shotgrid.event` events (and their `shotgrid.proc` jobs) then have to be removed in AYON, and the leecher restarted.
:::

### `ShotgridProcessor`

Processes the stored `shotgrid.event` events one at a time and applies them to AYON. It also runs the manual project synchronizations started on the [Shotgrid tab](shotgrid-tab.md).

### `ShotgridTransmitter`

Listens to AYON events of folders, tasks, versions, lists and reviewables of projects with `shotgridPush` on, and applies them in Flow. It also synchronizes comments. Events caused by the synchronization itself are ignored.

## Server

### Attributes and Flow fields

The addon creates three attributes on the server when it starts, and asks for a server restart when it created or changed them:

- `shotgridId` and `shotgridType`, on projects, folders, tasks and versions: the id and entity type of the matching Flow entity.
- `shotgridPush`, on projects, off by default: sends the project's AYON changes to Flow.

On a Flow project the synchronization creates the custom fields `sg_ayon_id`, `sg_ayon_sync_status`, `sg_ayon_auto_sync`, `sg_ayon_project_code` and `sg_ayon_server_url`. Imported users keep their Flow user id as `sg_user_id` in the AYON user data.

### What it synchronizes

The entity types that take part are chosen with **ShotGrid Enabled Entities** in the [settings](settings.md#shotgrid--ayon-compatibility-settings):

| Flow entity | AYON entity |
|---|---|
| Project | Project, with the code from the field set in **ShotGrid Project Code field name** |
| Episode, Sequence, Scene, Shot, Asset | Folder, placed by the [folder re-parenting](settings.md#folder-re-parenting) settings |
| Task | Task |
| Version | Version |
| Note, Reply | Comment |
| Playlist | List |

The AYON entities are named after a Flow field:

- **Projects**: the field set in [ShotGrid Project Code field name](settings.md#connection).
- **Tasks**: the **Task Name**, or the pipeline step when it is empty.
- **Folders, versions and lists**: the code. The folder type is the Flow entity type, for example `Shot`.

The label keeps the Flow value as it is. The name is made valid for AYON:

- accents become plain letters;
- spaces and characters such as `-`, `.` or `/` become `_`;
- other characters are removed.

So the shot `SH010-a` gets the name `SH010_a`. Where the folders go in the hierarchy, including the folders that group assets by asset type, is set in [Folder re-parenting](settings.md#folder-re-parenting).

| Synchronized data | Direction |
|---|---|
| Creation, removal and renaming of folders, tasks and versions | Both directions, except the creation of versions in Flow (see below) |
| Statuses of folders, tasks and versions | Both directions |
| Task assignees | Both directions, matched through the imported users |
| Tags | AYON to Flow from the tag changes of folders and tasks; Flow to AYON with the hierarchy |
| Folder attributes | Both directions, through the [Folder Attributes Map](settings.md#folder-attributes-map), including date fields |
| Notes and comments | Both directions, with `Note` enabled; notes from the Flow Review Notes app included |
| Reviewables | AYON to Flow: a reviewable created in AYON is uploaded to the matching Flow version |
| Playlists and lists | Both directions |

Hero versions are not sent to Flow, and a version created in Flow is not created in AYON, since Flow has no product name or version number for it. A comment that fails to synchronize is logged and skipped, without stopping the others.

### Automatic synchronization

After a first manual synchronization, each direction has its own switch:

- **Flow to AYON**: the **Ayon Auto Sync** checkbox of the Flow project (the field `sg_ayon_auto_sync`).
- **AYON to Flow**: the `shotgridPush` attribute of the AYON project.

### Endpoints

Under `/api/addons/shotgrid/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /get_ayon_name_by_sg_id/{sg_user_id}` | Returns the AYON user name of a Flow user id; used by the services and the [Shotgrid tab](shotgrid-tab.md) |
| `POST /{project_name}/trigger_mediapath` | Emits the `flow.version.mediapath` event with the movie paths of a publish; used by the [movie path plugin](#what-a-publish-does) |

`trigger_mediapath` needs a signed-in user.

### Events

| Event | When | Used by |
|---|---|---|
| `shotgrid.event` | The leecher reads a Flow event, or the [Shotgrid tab](shotgrid-tab.md) requests a manual synchronization (`shotgrid.event.project.sync`). | The `ShotgridProcessor`, which applies it to AYON. |
| `shotgrid.proc` | The processor takes a `shotgrid.event`. | The processor, to track the job. |
| `shotgrid.push` | The transmitter takes an AYON event. | The transmitter, to track the job. |
| `flow.version.mediapath` | A publish sends movie paths through `trigger_mediapath`. | The `ShotgridTransmitter`, which writes them to the Flow version. |

## Settings

<SettingLocation uri="ayon+settings://shotgrid" scope="studio project" />

The Flow site, project code field, local storage and service settings are studio settings; the SSL validation, anatomy preset, entity mapping, folder attributes, re-parenting and publish settings can be overridden per project. See the [settings page](settings.md).

## Related

- [Addon services](../../ayon/how-ayon-works/services.md)
- [Creating a project](../../ayon/how-ayon-works/creating-a-project.md)
- [Lists](../../ayon/web-ui/production-tracking/lists.md)
