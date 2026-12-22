---
title: ftrack addon
icon: ftrack
sidebar_label: Overview
description: "The AYON integration for ftrack, a two-way sync between an ftrack server and AYON: its requirements and setup, the user and server actions in ftrack, the tray, launcher and publish plugins on workstations, the leecher, processor and transmitter services with their status automation, what is synchronized, and its settings."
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

The ftrack addon provides a two-way sync between an [ftrack](https://www.ftrack.com/) server and AYON, for studios that track production in ftrack and run the pipeline with AYON. The hierarchy, tasks, attributes, users and notes come from ftrack; changes to entities, statuses, assignees, thumbnails, comments, lists and reviewables in AYON go back to ftrack, see [What it synchronizes](#what-it-synchronizes). The addon also adds ftrack actions that launch applications and administer the pipeline, and publishes asset versions, components, notes and status changes to ftrack.

## Requirements

- An ftrack user with the **Administrator** role and its API key for the services, stored as AYON [secrets](../../../ayon/web-ui/studio/secrets.md), see [Setting up](#setting-up).
- The [Applications addon](../../essentials/applications/index.md) in the bundle, for the application actions in ftrack.
- The [Timers Manager addon](../../integrations/timers-manager/index.md), optional: needed for ftrack timers that start when an application is launched or the task changes.
- ftrack entity names with letters, numbers and underscores only, unique names within a project, and no tasks directly on the project.

## Features

- **Synchronization**: the ftrack hierarchy, tasks, attributes, users, comments and links in AYON, and AYON changes back in ftrack, see [What it synchronizes](#what-it-synchronizes).
- **Status automation**: statuses that follow each other between tasks, parents, versions and the next task, see [Status automation](#status-automation).
- **ftrack actions**: actions in the ftrack **Actions** menu, see [ftrack actions](#ftrack-actions):
  - **User actions**: application launch, folders, tasks, delivery, review media and administration, run by the AYON tray of the user who clicks them.
  - **Server actions**: project preparation, synchronization, review sessions, notes, daily lists and more, run by the `processor`.
- **Publishing to ftrack**: asset versions, components, review media, notes and task statuses, see [What a publish does](#what-a-publish-does).
- **Tray and launcher**: ftrack login, the action server and the **Show in ftrack** action of the AYON launcher, see [Tray and launcher](#tray-and-launcher).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In ftrack, create a user for the services, with the **Administrator** role and access to the private projects to synchronize, and get its API key. Don't use this user for artist work: the services skip some changes made by their own user, such as task status changes for **Sync status from Task to Version**.
3. Store the ftrack user name and API key of the services as secrets on the [Secrets](../../../ayon/web-ui/studio/secrets.md) page of the studio settings.
4. In the studio settings, set the ftrack server URL (see [General](settings.md#general)) and select the secrets in [Service settings](settings.md#service-settings).
5. Start the `leecher`, `processor` and `transmitter` services, see [Services](#services). They run on a machine that reaches both the AYON server and the ftrack server, and are kept running: ftrack events that happen while the `leecher` is stopped are not stored.
6. With AYON running and signed in to ftrack in the tray, run **AYON Admin > Create/Update Custom Attributes** in ftrack. It is a [user action](#user-actions), run by the tray of the administrator. See [Custom attributes](#custom-attributes).
7. In ftrack, run **AYON Admin > Prepare Project for AYON** on each project, then **AYON Admin > Sync to AYON**, see [Server actions](#server-actions).
8. Artists sign in to ftrack once with **Credentials** in the tray menu, see [Tray and launcher](#tray-and-launcher).

## ftrack actions

The addon adds actions to the **Actions** menu of ftrack, on the selected entities in the ftrack web app. They are separate from the actions in AYON itself, such as **Show in ftrack** in the launcher, see [Tray and launcher](#tray-and-launcher).

The actions come in two kinds, which differ in what runs them. Other addons can add actions of both kinds, see [Custom ftrack actions](../../../developer/addons/ftrack-event-handlers.md):

| | User actions | Server actions |
|---|---|---|
| Run by | The action server of the AYON tray of the user who clicks the action, on their machine | The [`processor`](#processor) service |
| Shown when | AYON runs on the user's machine and the user is signed in to ftrack in the tray | The `processor` runs |
| Settings | [User actions and events](settings.md#user-actions-and-events) | [Server actions and events](settings.md#server-actions-and-events) |

Several actions of both kinds are grouped under **AYON Admin** in the menu. Actions with roles in the settings are shown only to users with one of these ftrack roles; an empty role list shows the action to every user. Most actions are also shown only on some entity types, such as tasks, asset versions or the project.

:::tip The ftrack Actions menu is empty
When the menu shows none of the user actions, AYON isn't running on the user's machine, or the user isn't signed in to ftrack in the tray (**ftrack > Credentials**). **Action server > Reset action server** in the tray menu restarts the action server.
:::

### User actions

| Action in ftrack | Default roles | What it does |
|---|---|---|
| Application actions | All | Launch an application for the selected task and start the ftrack timer. The [Applications addon](../../essentials/applications/index.md) decides which applications a project offers; versions of one application are grouped in one action. |
| **AYON Admin > Create/Update Custom Attributes** | Administrator | Creates the custom attributes AYON needs in ftrack, see [Custom attributes](#custom-attributes). |
| **AYON Admin > Clean hierarchical custom attributes** | Administrator, Project manager | On the project: unsets the empty values of hierarchical custom attributes. |
| **AYON Admin > Job Killer** | Administrator | Marks the selected running ftrack jobs as failed, for jobs left running by a failed action. |
| **AYON Admin > Where I run** | All | Shows the machines where the user's AYON runs. |
| **Create Project Structure** | All | On the project: creates the folders of Core's project folder structure setting, and ftrack entities for the keys that ask for them. |
| **Create Folders** | All | Creates the work folders of the selected entities. |
| **Batch Task Create** | All | Creates tasks on several entities. |
| **Delivery** | Administrator, Project manager | Copies the components of the selected versions to a delivery folder. |
| **Download Review Media** | All | Downloads the review media of the selected versions. |
| **Multiple Notes** | All | Adds one note to several asset versions. |
| **Sort Review** | All | Sorts the asset versions of a review session. |
| **Open File** | All | Opens the folder of a file component. |
| **Thumbnail > to Parent**, **Thumbnail > to Children** | All | Passes the thumbnail of the selected entity to its parent or to its children. |

### Server actions

| Action in ftrack | Default roles | What it does |
|---|---|---|
| **AYON Admin > Prepare Project for AYON** | Administrator, Project manager | Sets the attributes AYON needs on an ftrack project. |
| **AYON Admin > Sync to AYON** | Administrator, Project manager | Synchronizes the selected entities and their children to AYON. |
| **AYON Admin > Sync users to AYON** | Administrator, Project manager | Creates and updates AYON users from ftrack users. |
| **AYON Admin > Push Hierarchical values To Non-Hierarchical** | Administrator, Project manager | Copies the values of hierarchical attributes to the attributes of the same name on the entity types of [Sync Hierarchical and Entity Attributes](settings.md#sync-hierarchical-and-entity-attributes), and to their tasks. |
| **AYON Admin > Transfer values between 2 custom attributes** | Administrator, Project manager | Moves the values of one hierarchical attribute to another, with conversion between numbers and text. |
| **AYON Admin > Create Daily Lists (Server)** | Administrator, Project manager | Creates lists of asset versions by filter, on demand or on a schedule. Off by default. |
| **AYON Admin > Calculate project component sizes** | Administrator, Project manager | Calculates the size of the components of a project. |
| **Clone Review Session (AYON)** | Administrator, Project manager | Clones a review session. |
| **Delete Folders/Products** | All | Deletes or archives AYON folders and products together with their ftrack entities. |
| **Multiple Notes (Server - AYON)** | All | Adds one note to several asset versions. |
| **Missing permissions (AYON)** | All | Shown on a private project that the ftrack user of the services can't access. |

The settings also list **Delete old versions** and **Fill workfile Custom attribute**, whose handlers the addon doesn't load.

## Pipeline

### Tray and launcher

The addon adds an **ftrack** menu to the [tray menu](../../../pipeline/tray-and-launcher-window.md#tray-menu) with **Credentials** (the artist's ftrack login), **Action server** (**Run action server**, **Reset action server**, **Stop action server**) and **Open ftrack...**.

A **Show in ftrack** action in the AYON [launcher](../../../pipeline/tray-and-launcher-window.md#actions-pane) opens the selected project, folder or task in ftrack. The **Action server** runs the [user actions](#user-actions) shown in ftrack; it starts with the tray when the stored ftrack login is valid, or when the user signs in.

The addon connects to the [Timers Manager](../../integrations/timers-manager/index.md): it starts and stops ftrack timers and reads the time logged on a task.

Launching an application locally changes the status of the launched task by the [Status change on application launch](settings.md#status-change-on-application-launch) mapping, when ftrack is enabled for the project and the ftrack server, user and API key are in the environment.

### What a publish does

How a publish runs is described in [Publishing](../../../pipeline/publishing.md). An instance is published to ftrack when it has the `ftrack` family. The ftrack addon adds:

- **Collect**:
  - **Collect ftrack Family** adds the `ftrack` family by the profiles of [Collect ftrack Family](settings.md#collect-ftrack-family), by host, product base type, task type and task name.
  - **Collect local ftrack credentials** gets the artist's credentials for a local publish. **Collect ftrack credentials for Webpublisher** matches the uploader's email to an ftrack user instead, for the `webpublisher` and `photoshop` hosts.
  - **Collect ftrack Api** opens an ftrack session and finds the current ftrack task.
  - **Collect ftrack farm environment variables** adds the ftrack variables to the environment of [farm jobs](../../../pipeline/farm.md).
  - **Collect ftrack Custom Attribute Data** stores ftrack custom attribute values in the instance data, for templates.
  - **Collect ftrack Task Statuses** collects the task statuses of the project. **ftrack Task Status Local Publish** and **Ftrack Task Status On Farm Status** collect the task status to set after a local integration or after the integration on the farm.
- **Validate**: see [Validators](#validators).
- **Integrate**:
  - **Integrate Hierarchy To ftrack** creates ftrack entities from the shot data of editorial publishes (Hiero, Resolve, Flame, Tray Publisher), with an initial task status by profile.
  - **Integrate ftrack Component** prepares the components of an instance, with the asset type from the product base type and the asset version status. Representations tagged `ftrackreview` become review components. **Overwrite ftrack created versions**, optional, overwrites the components of `clip` instances.
  - **Integrate ftrack Api** commits the components and asset versions to ftrack.
  - **Integrate ftrack description** sets the description of the asset versions from a template, and **Integrate ftrack note** creates a note with labels from a template.
  - **Integrate ftrack Farm Status** sets the task status when a product is submitted to a farm, and **Integrate ftrack Task Status** applies the collected task statuses.

### Validators

The [shared validators](../../essentials/core/pipeline.md#shared-validators) of the core addon run too. The ftrack addon adds:

- **Validate Custom ftrack Attributes** (optional; Blender, Fusion, Harmony, Houdini, Maya, Nuke, Hiero, Photoshop, Premiere, Resolve and Unreal): fails when a custom attribute of the parent of the ftrack task doesn't match the value read from the scene by a check of [Validate ftrack Attributes](settings.md#validate-ftrack-attributes), or when a check returns no value. Without checks for the host, it passes.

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

The [status change on application launch](#tray-and-launcher) and the status publish plugins change statuses on the workstation.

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
- [Custom ftrack actions](../../../developer/addons/ftrack-event-handlers.md)
