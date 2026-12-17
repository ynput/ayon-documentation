---
title: Clockify addon
icon: clockify
sidebar_label: Overview
description: "The AYON Clockify addon: it starts and stops Clockify time entries for AYON tasks from the tray and the launcher, syncs AYON projects to Clockify, connects to the Timers Manager addon, and its workspace setting."
addon: clockify
addon_repo: ayon-clockify
addon_version: 0.2.2
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">0.3.2"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-clockify/tree/0.2.2
---

# Clockify addon

<AddonInfo />

The Clockify addon connects AYON to [Clockify](https://clockify.me/), a time tracking service, for studios that track the time artists spend on AYON tasks. It writes Clockify time entries for the task a user works on, through the Clockify REST API and a personal Clockify API key.

## Requirements

- A Clockify workspace, and a Clockify account with a personal API key for each user.
- The [Timers Manager addon](../timers-manager/index.md), optional: needed for timers that start when an application is launched or the task changes.
- The [ftrack addon](../../third-party-trackers/ftrack/index.md), optional: needed only for the [ftrack actions](#ftrack-actions).

## Features

- **Time entries for AYON tasks**: AYON projects, task types and tasks map to Clockify projects, tags and time entry descriptions, see [What it connects](#what-it-connects).
- **Tray menu**: the API key dialog and a **Stop timer** entry, see [Tray menu](#tray-menu).
- **Launcher actions**: start a timer for a task, and create missing Clockify projects and tags, see [Launcher actions](#launcher-actions).
- **ftrack actions**: sync ftrack projects and task types to Clockify, see [ftrack actions](#ftrack-actions).
- **Timers Manager connector**: Clockify timers start and stop with the other AYON timers, see [Timers Manager connection](#timers-manager-connection).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the Clockify [workspace name](settings.md#workspace). The addon does nothing while it is empty.
3. Create the Clockify projects for the AYON projects, for example with the **Sync to Clockify** launcher action, see [Launcher actions](#launcher-actions).
4. Each user enters their Clockify API key in the tray (**Clockify** > **Settings**), see [Tray menu](#tray-menu).
5. Optionally, add the [Timers Manager addon](../timers-manager/index.md) to the bundle.

## Pipeline

The Clockify addon has no service and no server code besides its settings: everything runs in the AYON launcher and tray.

### What it connects

| AYON | Clockify |
|---|---|
| AYON project name | Clockify project with the same name |
| Task type name | Clockify tag with the same name, added to the time entry |
| Folder path and task name | Time entry description, in the form `<folder path without leading slash>/<task name>` |
| [Workspace name](settings.md#workspace) setting | Clockify workspace the addon works in, also set as the `CLOCKIFY_WORKSPACE` environment variable |
| Personal API key | Entered by each user in the tray, stored in the AYON secure registry on that machine |

A Clockify project must already exist for a time entry to start. When the project is not found, the timer does not start and the tray shows a message that names the project and the workspace.

### Tray menu

The Clockify addon adds a **Clockify** submenu to the AYON [tray menu](../../../pipeline/pipeline-tools.md#tray-and-launcher-window). When no API key is stored, the tray opens the settings window when it starts.


- **Settings**: opens the **Clockify settings** window, where the user enters their Clockify API key. The key is validated against Clockify before it is accepted.
- **Stop timer**: finishes the running Clockify time entry. Only visible while a timer is running.

<!-- screenshot: the Clockify submenu of the tray and the Clockify settings window -->

While the tray runs, the addon checks Clockify every 5 seconds for a running time entry. When it finds one that was started from AYON (a project, and a description with at least two `/`-separated items), it reports the project, folder path and task to the Timers Manager. When the entry ends, it tells the Timers Manager that the timer stopped.

### Launcher actions

The Clockify addon adds two actions to the [launcher](../../../pipeline/pipeline-tools.md#tray-and-launcher-window):

| Action | Shown when | What it does |
|---|---|---|
| **Clockify - Start Timer** | A task is selected | Starts a Clockify time entry for the selected task, with the task type as the tag. |
| **Sync to Clockify** | A project is selected, or any project exists | Creates, in the Clockify workspace, the Clockify projects that are missing for the selected project (or for all projects when none is selected) and the tags for their task types. The Clockify user needs the `WORKSPACE_OWN` or `WORKSPACE_ADMIN` role. |

**Sync to Clockify** only adds: it does not rename or delete anything in Clockify. Projects that already exist in Clockify are skipped, and tags are only added for projects that the sync created.

### ftrack actions

When the [ftrack addon](../../third-party-trackers/ftrack/index.md) is enabled, the Clockify addon provides two [ftrack actions](../../third-party-trackers/ftrack/index.md#ftrack-actions) on a selected project. They sync the ftrack project name and task type names to Clockify in the same way as the launcher action.

| Action in ftrack | Kind |
|---|---|
| **Sync To Clockify** | [User action](../../third-party-trackers/ftrack/index.md#user-actions), run by the AYON tray of the user who clicks it. Uses the user's API key. |
| **Sync To Clockify (server)** | [Server action](../../third-party-trackers/ftrack/index.md#server-actions). Reads the `CLOCKIFY_API_KEY` environment variable. |

:::warning The ftrack actions don't load
With ftrack addon 1.6.10, neither action appears in ftrack: **Sync To Clockify** fails to load in the action server of the tray, which logs a warning, and the ftrack addon doesn't load server actions from other addons. Use the **Sync to Clockify** launcher action instead, see [Launcher actions](#launcher-actions).
:::

### Timers Manager connection

The Clockify addon registers itself as a timer connector of the [Timers Manager addon](../timers-manager/index.md), so a timer started in AYON starts a Clockify timer, and a timer stopped in Clockify stops the other connected timers. A start request needs the project name, folder path, task name and task type, and does nothing when one is missing or when the user has not set an API key.

## Settings

<SettingLocation uri="ayon+settings://clockify" scope="studio" />

The Clockify settings hold the name of the Clockify workspace. The API key of each user is not an addon setting: it is entered in the tray. See the [settings page](settings.md).

## Related

- [Timers Manager addon](../timers-manager/index.md)
- [Pipeline tools](../../../pipeline/pipeline-tools.md): the tray menu and the Launcher window
