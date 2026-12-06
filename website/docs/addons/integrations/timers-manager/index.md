---
title: Timers Manager addon
icon: ayon
sidebar_label: Overview
description: "The AYON Timers Manager addon: the shared timer service in the AYON tray for the ftrack and Clockify addons, with no function on its own. It starts and stops their timers on application launch, task change and publishing, stops them after user inactivity, and offers a local REST API; the connector interface and its settings."
addon: timers_manager
addon_repo: ayon-timers-manager
addon_version: 0.2.0
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">0.3.2"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-timers-manager/tree/0.2.0
---

# Timers Manager addon

<AddonInfo />

The Timers Manager addon does nothing on its own: it is the shared timer service in the AYON tray for the addons that track time, the [ftrack addon](../../third-party-trackers/ftrack/index.md) and the [Clockify addon](../clockify/index.md). Add it to the bundle when one of them should start and stop its timers with the artist's work. It starts a timer when an artist launches an application or changes task, relays timers started or stopped in one connected addon to the others, and can stop timers after a period of user inactivity.

:::tip Not the Time Tracker addon
The [Time Tracker addon](../../production-tracking/time-tracker/index.md) is separate: artists track time in the AYON web app, and the time is logged in AYON on tasks, folders and other entities. With the Timers Manager, the timers of ftrack or Clockify start and stop with the artist's work, when an application is launched from a task or the task changes, and the time is logged there.
:::

## Requirements

- The [Applications addon](../../essentials/applications/index.md), for timers that start on application launch: the launch hook imports it.

## Features

- **Automatic timers**: timers start on application launch and task change, and can pause during publishing, see [When timers start and stop](#when-timers-start-and-stop).
- **Idle detection**: timers stop after a set time without keyboard or mouse input, see [Idle detection](#idle-detection).
- **Connector interface**: the methods an addon exposes to take part, see [Connector interface](#connector-interface).
- **Local REST API**: start and stop timers and read tracked time through the tray web server, see [REST API](#rest-api).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Add the [ftrack addon](../../third-party-trackers/ftrack/index.md) or the [Clockify addon](../clockify/index.md) to the same bundle and set it up.
3. Optionally, change the idle times or turn on **Disregard publishing** in the [settings](settings.md#timers).

## Pipeline

The Timers Manager addon has no service of its own: it runs inside the AYON tray, where its label is **Timers Service**.

### When timers start and stop

| Trigger | Behavior |
|---|---|
| Application launch (local launches) | A timer starts for the launch context. Nothing starts when the project, folder path or task name is missing, or when the addon is disabled. |
| Task change in an application | A timer starts for the new task. |
| Application exit (TVPaint, ZBrush) | The application stops all timers when it closes, with **Stop timer on application exit** on in its settings. |
| Inactivity | Stops all timers, when **Auto stop timer** is on. See [Idle detection](#idle-detection). |
| Publishing | The publish plugins **Start Timer** and **Stop Timer** stop the timers when publishing starts and start them again after integration. They act only when **Disregard publishing** is on. |

The application launch and the publish plugins reach the manager through its local REST API, which needs the AYON tray running (the `AYON_WEBSERVER_URL` environment variable). Without it the request is logged as a warning and skipped.

### Idle detection

When **Auto stop timer** is on, the tray watches keyboard and mouse input (with the `pynput` library). A dialog with a countdown appears when the idle time reaches the configured maximum minus the dialog lead time. When there is no input before the countdown ends, all timers stop; input resets the countdown.

<!-- screenshot: the user idle dialog with its countdown -->

:::note Auto stop on macOS and Linux
Auto stop is forced off on macOS and Linux (`pynput` needs root permissions on macOS and can lock threads on Linux), and when the maximum idle time is 0 or less.
:::

### Connector interface

Any addon can connect by exposing a `timers_manager_connector` object. The Timers Manager ignores a connector that does not have both required methods.

| Method | Required | Purpose |
|---|---|---|
| `start_timer(data)` | Yes | Called when a timer starts elsewhere. `data` holds `project_name`, `folder_id`, `folder_path`, `task_name`, `task_type`, and the deprecated `asset_id`, `asset_name` and `hierarchy`. |
| `stop_timer()` | Yes | Called when the timers should stop. |
| `register_timers_manager(manager)` | No | Passes the manager to the connector so it can report its own events. |
| `get_task_time(project_name, folder_path, task_name)` | No | Returns the tracked time of a task. Used by the `get_task_time` route. |

A connector reports its own events with `timer_started(source_id, data)` and `timer_stopped(source_id)` on the manager. The manager forwards them to every other connector and does not send them back to the source. A failure in one connector is logged and does not stop the others.

### REST API

The tray web server adds these routes under `/timers_manager`, available only when the tray is initialized.

| Method and route | Body | Result |
|---|---|---|
| `POST /timers_manager/start_timer` | JSON with `project_name`, `folder_path`, `task_name` | Stops the running timers, then starts a timer for the context. Status 400 when a field is missing, 404 when the context is not found. |
| `POST /timers_manager/stop_timer` | none | Stops all timers. |
| `GET /timers_manager/get_task_time` | JSON with `project_name`, `folder_path`, `task_name` | JSON object with the tracked time per connector that implements `get_task_time`, keyed by addon name. |

## Settings

<SettingLocation uri="ayon+settings://timers_manager" scope="studio" />

The Timers Manager settings turn idle detection on and set its timing, and decide whether timers pause during publishing. See the [settings page](settings.md).

## Related

- [ftrack addon](../../third-party-trackers/ftrack/index.md)
- [Clockify addon](../clockify/index.md)
- [Tray and Launcher window](../../../pipeline/tray-and-launcher-window.md)
