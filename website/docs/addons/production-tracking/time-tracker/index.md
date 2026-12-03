---
title: Time Tracker addon
sidebar_label: Overview
description: "The AYON Time Tracker addon, not released yet: a timer in the web app header, time logs on tasks, folders, versions and Planner bookings, a Time tab in the details panel, what it stores on the server, and its settings."
addon: timetracker
addon_repo: ayon-server-timetracker
addon_version: 0.1.0
addon_surfaces: [frontend, server, settings]
addon_requires: {server: ">=1.17.5"}
addon_flags: [unreleased]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-server-timetracker/tree/develop
---

# Time Tracker addon

<AddonInfo />

:::note Unreleased
The Time Tracker addon has not been released yet: it is not published on the Market, and details may change before the first release.
:::

The Time Tracker addon records the time people spend on a production, as time logs linked to tasks, folders, versions or bookings of the [Planner](../planner/index.md). Artists track their time with a timer in the web app, and producers read the logged time per entity. How time tracking is used in a production is described in [Time tracking](../../../production-tracking/time-tracking.md).

## Requirements

- No other addons. With the [Planner](../planner/index.md), time can also be logged on its bookings.

## Features

- **Timer**: a timer in the header of the web app, see [Frontend](#frontend).
- **Time logs**: time logged by the timer or by hand on tasks, folders, versions and Planner bookings, see [Server](#server).
- **Time tab**: the time logs of an entity in the details panel, see [Frontend](#frontend).

## Setting up

1. Install the addon from the [Market](../../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Optionally, set whether artists may log time by hand and the edit lock in the [settings](settings.md#time-logs).

## Frontend

- **Timer** in the header of the AYON web app, which starts and stops the time log of the current work.
- **Time** tab in the details panel, with the time logs of the selected entity.

## Server

### Time logs and timers

The server stores the time logs and the running timers. A running timer that has had no AYON page open for longer than the [stale session timeout](settings.md#timers) is stopped, and its time log ends at the last moment a page was open. The addon follows the server events of deleted entities and renamed users to keep its time logs consistent. Only the addon version in the production bundle handles these events and stops stale timers.

## Settings

<SettingLocation uri="ayon+settings://timetracker" scope="studio project" />

The settings cover the timers and the time logs. The timer settings are studio settings, because a running timer is not bound to one project; the time log settings can be overridden per project. See the [settings page](settings.md).

## Related

- [Time tracking](../../../production-tracking/time-tracking.md)
- [Planner addon](../planner/index.md)
