---
title: Time Tracker addon settings
sidebar_label: Settings
description: "Reference of the settings of the AYON Time Tracker addon, not released yet, with their default values: the timer settings and the time log settings."
addon: timetracker
addon_repo: ayon-server-timetracker
addon_version: 0.1.0
addon_flags: [unreleased]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-server-timetracker/tree/develop/server/settings.py
---

# Time Tracker addon settings

<AddonInfo />

:::note Unreleased
The Time Tracker addon has not been released yet, and its settings may change before the first release.
:::

The settings of the [Time Tracker addon](index.md) are in **Studio settings > Time Tracker**. The timer settings apply to the whole studio, because a running timer is not bound to one project; the time log settings can be overridden in **Project settings > Time Tracker**. Pasting a location below into the URI bar of the web app opens the settings.

## Timers

<SettingLocation uri="ayon+settings://timetracker" scope="studio" />

<!-- screenshot: settings editor, Time Tracker -->

<Settings>
<Setting name="Stale session timeout (minutes)" default="15">

A running timer that has had no AYON page open for this long is stopped, and its time log ends at the last moment a page was open.

</Setting>
<Setting name="Heartbeat persist interval (seconds)" default="60">

How often the state of running timers is written to the database; in between it is kept in memory. At least 10, and at most half of the stale session timeout.

</Setting>
</Settings>

## Time logs

<SettingLocation uri="ayon+settings://timetracker" scope="studio project" />

<Settings>
<Setting name="Allow artists to create manual time logs" default="Enabled">

Lets artists add time logs by hand, besides the timer. Managers can always create time logs.

</Setting>
<Setting name="Artist edit lock (days)" default="0">

Artists cannot create, edit or delete time logs with a work date older than this number of days. 0 turns the lock off. Managers are not limited by it.

</Setting>
</Settings>

## Related

- [Time Tracker addon](index.md)
- [Settings and scopes](../../../ayon/how-ayon-works/settings.md)
