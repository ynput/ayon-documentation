---
title: "Set up Timers Manager"
sidebar_label: "Timers Manager"
description: "How to set up the AYON Timers Manager addon: the addon in the production bundle, a time tracker such as ftrack or Clockify, and when timers stop on their own."
icon: ayon
guide_for: timers-manager
---

# Set up Timers Manager

To start and stop timers from AYON:

1. [Add the Timers Manager addon to the production bundle](#add-the-timers-manager-addon-to-the-production-bundle).
2. [Connect a time tracker to the Timers Manager](#connect-a-time-tracker-to-the-timers-manager). It has nowhere to send the time by itself.
3. [Choose when the Timers Manager stops a timer](#choose-when-the-timers-manager-stops-a-timer). After 15 minutes without input by default, on Windows only.

## Add the Timers Manager addon to the production bundle

Install the **Timers Manager** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Connect a time tracker to the Timers Manager

The addon starts a timer when an artist launches an application, and changes it with the task. The time is kept by a tracker, so add one of these too: [ftrack](../trackers/ftrack.md) or [Clockify](clockify.md).

## Choose when the Timers Manager stops a timer

<SettingLocation uri="ayon+settings://timers_manager" scope="studio" />

- **Max idle time**: the minutes without keyboard or mouse input after which the timer stops. A dialog warns before. This works on Windows only.
- **Auto stop timer**: turn it off to never stop a timer.
- **Disregard publishing**: turn it on to not count the time of a publish.

See [Timers](../../../reference/addons/timers-manager/settings.md#timers).

## Learn more

- [Timers Manager addon](../../../reference/addons/timers-manager/index.md)
- [Timers Manager addon settings](../../../reference/addons/timers-manager/settings.md)
