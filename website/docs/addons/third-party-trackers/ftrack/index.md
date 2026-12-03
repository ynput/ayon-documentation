---
title: ftrack addon
icon: ftrack
sidebar_label: Overview
description: "The AYON integration for ftrack: its requirements and setup, the tray, launcher, user actions, publish plugins and launch hook on workstations, the leecher, processor and transmitter services with their server actions and status automation, what is synchronized between ftrack and AYON, and its settings."
addon: ftrack
addon_repo: ayon-ftrack
addon_version: 1.6.10
addon_surfaces: [pipeline, services, server, settings]
addon_requires: {core: ">=0.4.3"}
addon_compatible: {applications: ">=0.2.4"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-ftrack/tree/1.6.10
  - https://github.com/ynput/ayon-ftrack/releases
---

# ftrack addon

<AddonInfo />

The ftrack addon connects an [ftrack](https://www.ftrack.com/) server to AYON, for studios that track production in ftrack and run the pipeline with AYON. It keeps the hierarchy, tasks, statuses, users, thumbnails, comments and attributes of both in step, adds ftrack actions that launch applications and administer the pipeline, and publishes asset versions, components, notes and status changes to ftrack.

## Requirements

- An ftrack user and its API key for the services, stored as AYON [secrets](../../../ayon/web-ui/studio/secrets.md). A dedicated user makes the changes of the services easy to tell apart.
- The [Applications addon](../../essentials/applications/index.md) in the bundle, for the application actions in ftrack.
- ftrack entity names with letters, numbers and underscores only, unique names within a project, and no tasks directly on the project.

## Features

- **Synchronization**: the ftrack hierarchy, tasks, attributes, users, comments and links in AYON, and AYON changes back in ftrack, see [What it synchronizes](#what-it-synchronizes).
- **Status automation**: statuses that follow each other between tasks, parents, versions and the next task, see [Status automation](#status-automation).
- **Server actions**: project preparation, synchronization, review sessions, notes, daily lists and more, run from ftrack by the `processor`, see [Server actions](#server-actions).
- **User actions**: application launch, folders, tasks, delivery and review media from ftrack, run on the artist's machine, see [User actions](#user-actions).
- **Publishing to ftrack**: asset versions, components, review media, notes and task statuses, see [Publishing](#publishing).
- **Tray and launcher**: ftrack login, the action server and **Show in ftrack**, see [Tray and launcher](#tray-and-launcher).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Store the ftrack user name and API key of the services as [secrets](../../../ayon/web-ui/studio/secrets.md).
3. In the studio settings, set the ftrack server URL (see [General](settings.md#general)) and select the secrets in [Service settings](settings.md#service-settings).
4. Start the `leecher`, `processor` and `transmitter` services, see [Services](#services).
5. In ftrack, run **AYON Admin > Create/Update Custom Attributes**, see [Custom attributes](#custom-attributes).
6. Run **Prepare Project** on each ftrack project, then **Sync to AYON**, see [Server actions](#server-actions).
7. Artists sign in to ftrack once with **Credentials** in the tray menu, see [Tray and launcher](#tray-and-launcher).

## Pipeline

### Tray and launcher

The addon adds an **ftrack** menu to the [tray menu](../../../pipeline/tray-and-launcher-window.md#tray-menu) with **Credentials** (the artist's ftrack login), **Action server** (**Run action server**, **Reset action server**, **Stop action server**) and **Open ftrack...**.

A **Show in ftrack** action in the [launcher](../../../pipeline/tray-and-launcher-window.md#actions-pane) opens the selected project in ftrack.

The addon connects to the [Timers Manager](../../integrations/timers-manager/index.md): it starts and stops ftrack timers and reads the time logged on a task.

### User actions

User actions run in the action server started by the tray, on the artist's machine. Their visibility depends on the entity type and on the roles of the [user actions settings](settings.md#user-actions-and-events).

| Action | What it does |
|---|---|
| Application actions | Launch applications for a task; the [Applications addon](../../essentials/applications/index.md) decides which applications a project offers. |
| **AYON Admin** group | **Create/Update Custom Attributes**, cleaning of hierarchical custom attributes, **Job Killer** (marks running ftrack jobs as failed), and an action that shows the machine where AYON runs. |
| Create Project Structure | Creates the folders of Core's project folder structure setting, and ftrack entities for the keys that ask for them. |
| Create Folders | Creates the work folders of the selected entities. |
| Batch Task Create | Creates tasks on several entities. |
| Delivery | Copies the components of the selected versions to a delivery folder. |
| Download Review Media | Downloads the review media of the selected versions. |
| Multiple Notes | Adds one note to several asset versions. |
| Sort Review | Sorts the asset versions of a review session. |
| Open File | Opens the folder of a file component. |
| Thumbnail | Passes a thumbnail to the parent or to the children. |

### Publishing

An instance is published to ftrack when it has the `ftrack` family, which **Collect ftrack Family** adds by profiles of host, product base type, task type and task name. The publish plugins of the addon:

| Plugin | What it does |
|---|---|
| Collect ftrack Api | Opens an ftrack session and finds the current ftrack task. |
| Collect local ftrack credentials | Gets the artist's credentials for a local publish. |
| Collect ftrack credentials for Webpublisher | Matches the uploader's email to an ftrack user, for the `webpublisher` and `photoshop` hosts. |
| Collect ftrack farm environment variables | Adds the ftrack variables to the environment of [farm jobs](../../../pipeline/farm.md). |
| Collect ftrack Custom Attribute Data | Stores ftrack custom attribute values in the instance data, for templates. |
| Collect ftrack Task Statuses | Collects the task statuses of the project. |
| Validate Custom ftrack Attributes | Optional: compares ftrack attributes with the values in the scene, in Blender, Fusion, Harmony, Houdini, Maya, Nuke, Hiero, Photoshop, Premiere, Resolve and Unreal. |
| Integrate Hierarchy To ftrack | Creates ftrack entities from the shot data of editorial publishes (Hiero, Resolve, Flame, Tray Publisher), with an initial task status by profile. |
| Integrate ftrack Component | Prepares the components of an instance, with the asset type from the product base type and the asset version status. |
| Integrate ftrack Api | Commits the components and asset versions to ftrack. |
| Integrate ftrack description | Sets the description of the asset versions from a template. |
| Integrate ftrack note | Creates a note with labels from a template. |
| Overwrite ftrack created versions | Optional: overwrites the components of `clip` instances. |
| Integrate ftrack Farm Status | Sets the task status when a product is submitted to a farm. |
| ftrack Task Status Local Publish, Ftrack Task Status On Farm Status | Collect the task status to set after a local integration or after the integration on the farm. |
| Integrate ftrack Task Status | Applies the collected task statuses. |

Representations tagged `ftrackreview` are uploaded as review components. The [Publisher](../../../pipeline/publisher.md) page covers publishing in general.

### Launch hook

When an application is launched locally and ftrack is enabled for the project, with the ftrack server, user and API key in the environment, the launch hook changes the status of the launched task by the [Status change on application launch](settings.md#status-change-on-application-launch) mapping.

## Services

The services are started on the [Services](../../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **ftrack**, the addon version of the production bundle, and the service. Their version must match the addon version. They log in to ftrack with the user and API key of the [service settings](settings.md#service-settings).

### `leecher`

Listens to the ftrack event hub and stores each ftrack event as an `ftrack.leech` event in AYON. Social feed, social notification and team events are left out.

### `processor`

Handles the stored ftrack events: the synchronization from ftrack to AYON, the [status automation](#status-automation) and the [server actions](#server-actions). The processor can be restarted without losing events. Other addons in the bundle can add their own handlers to it.

### `transmitter`

Listens to the AYON events of projects, folders, tasks, products, versions, lists and reviewables and applies the changes in ftrack, and sends AYON comments to ftrack at a fixed interval. Changes made by the services themselves are ignored.

## Server

### What it synchronizes

| Direction | What | How |
|---|---|---|
| ftrack to AYON | Hierarchy, tasks and attributes | The **Sync to AYON** action, and ftrack events of projects whose auto-sync custom attribute is on |
| ftrack to AYON | Hierarchical and entity attributes | The **Sync Hierarchical and Entity Attributes** action and event; the entity types and attributes are set in the settings |
| ftrack to AYON | Users | The **Sync Users to AYON** action and an event |
| ftrack to AYON | Notes on asset versions and tasks | An event handler of the `processor` |
| ftrack to AYON | Version statuses | **Sync version statuses**, off by default |
| ftrack to AYON | Links | **Sync Link Type** maps ftrack links to an AYON link type |
| AYON to ftrack | Creation, deletion and activation of entities, attribute and type changes, thumbnails, statuses and task assignees | The `transmitter`, from AYON events |
| AYON to ftrack | Comments | The `transmitter`, at a fixed interval |
| AYON to ftrack | Lists and reviewables | The `transmitter`, from `entity_list.*` and `reviewable.created` events |

Renaming or moving an entity in ftrack is only safe before work has started on it.

### Custom attributes

The addon creates two attributes on the server when it starts, and asks for a server restart when it created or changed them: `ftrackId` (projects, folders, tasks, versions and lists) and `ftrackPath` (projects, folders and tasks).

**Create/Update Custom Attributes** creates the custom attributes AYON needs in ftrack: `ayon_id`, `ayon_path`, `ayon_list_type`, `ayon_sync_failed` and `auto_sync_enabled`, and attributes that mirror AYON attributes such as frame range, handles, FPS and resolution. The [custom attributes settings](settings.md#custom-attributes) set the security roles of the mandatory attributes and the mapping to AYON attributes.

### Status automation

The status handlers run in the `processor` and are set in the [server actions settings](settings.md#server-actions-and-events):

| Handler | What it does |
|---|---|
| Sync status from Task to Parent | Sets the status of a parent, such as a shot, from the statuses of its tasks: when all tasks match, or when a single task matches. |
| Sync status from Task to Version | Copies a task status to the versions of the task by a mapping, filtered by asset type. |
| Sync status from Version to Task | Copies a version status to its task by a mapping, filtered by asset type, optionally only for the latest version of the asset. |
| Update status on next task | Sets the status of the next task when a task gets a status of the mapping. |

The [launch hook](#launch-hook) and the status publish plugins change statuses on the workstation.

### Server actions

Server actions appear in ftrack and run in the `processor`, without AYON running on the user's machine:

| Action | What it does |
|---|---|
| **Prepare Project** | Sets the attributes AYON needs on an ftrack project. |
| **Sync to AYON** | Synchronizes the selected entities and their children to AYON. |
| **Sync Users to AYON** | Creates and updates AYON users from ftrack users. |
| **Sync Hierarchical and Entity Attributes** | Synchronizes hierarchical attributes. |
| **Clone Review Session (AYON)** | Clones a review session. |
| **Delete Folders/Products** | Deletes or archives AYON folders and products together with their ftrack entities. |
| **Multiple Notes (Server - AYON)** | Adds one note to several asset versions. |
| **Create daily lists** | Creates lists of asset versions by filter, on demand or on a schedule. |
| **Calculate project component sizes** | Calculates the size of the components of a project. |
| **Action to transfer hierarchical attribute values** | Moves hierarchical attribute values to non-hierarchical attributes. |

The settings also list **Delete old versions** and **Fill workfile Custom attribute**, whose handlers the addon doesn't load.

### Endpoints

Under `/api/addons/ftrack/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /customProcessorHandlers` | Lists the ftrack handlers that other addons of a bundle variant add; used by the `processor`. |
| `GET /ftrackProjects` | Lists the ftrack projects, with their name, code and whether they are active. |

`/ftrackProjects` needs a signed-in user.

### Events

| Event | When | Used by |
|---|---|---|
| `ftrack.leech` | The `leecher` receives an ftrack event. | The `processor`, which handles it. |
| `ftrack.proc` | The `processor` takes an `ftrack.leech` event. | The `processor`, to track the job. |
| `ftrack.sync` | The `transmitter` takes an AYON event. | The `transmitter`, to track the job. |
| `ftrack.sync.comments` | The `transmitter` sends AYON comments to ftrack. | The `transmitter`, to track which comments were sent. |

## Settings

<SettingLocation uri="ayon+settings://ftrack" scope="studio project" />

The server, the service credentials and the custom attributes are studio settings; the server actions and events, the status automation, the launch status, the user actions and the publish plugins can be overridden per project. See the [settings page](settings.md).

## Related

- [Addon services](../../../ayon/how-ayon-works/services.md)
- [Creating a project](../../../ayon/how-ayon-works/creating-a-project.md)
- [Timers Manager addon](../../integrations/timers-manager/index.md)
