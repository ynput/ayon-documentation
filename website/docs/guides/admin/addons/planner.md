---
title: "Set up Planner"
sidebar_label: "Planner"
description: "How to set up the AYON Planner addon: the Planner addon and the Power Pack in the production bundle, the resources that can be booked, who can see and edit the events, and testing without changing the live plan."
icon: planner
guide_for: planner
---

# Set up Planner

To plan people and other resources in AYON:

1. [Add the Planner addon to the production bundle](#add-the-planner-addon-to-the-production-bundle), with the Power Pack.
2. [Add rooms and hardware to the Planner](#add-rooms-and-hardware-to-the-planner), if they are planned too. The users are already there.
3. [Choose who can see and edit the Planner events](#choose-who-can-see-and-edit-the-planner-events). Everyone can by default.
4. [Test the Planner in a scenario](#test-the-planner-in-a-scenario). The staging bundle works on the same data as production.

## Add the Planner addon to the production bundle

Install the **Planner** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). It needs the Power Pack in the same bundle, see [Set up Power Pack](power-pack.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Add rooms and hardware to the Planner

Every AYON user is a resource of the Planner. Rooms, hardware and software licenses are added on the **Resources** tab of the home page, by admins and managers, see [Resources tab](../../../reference/addons/planner/resources-tab.md).

## Choose who can see and edit the Planner events

<SettingLocation uri="ayon+settings://planner/event_access" scope="studio" />

Without rules, every user can see and edit every event. **Studio event access** is for events without a project, and **Project event access** for the events of a project. A user without access sees the event without its details. Admins and managers always have full access. See [Event access](../../../reference/addons/planner/settings.md#event-access).

## Test the Planner in a scenario

All bundles share the data of the Planner. A booking that is changed while testing a staging bundle is changed in production too. To try something, use a [scenario](../../../reference/addons/planner/plan-tab.md#scenarios) that isn't live.

## Learn more

- [Planner addon](../../../reference/addons/planner/index.md)
- [Planner addon settings](../../../reference/addons/planner/settings.md)
- [Plan the studio](../../production/plan-the-studio.md) and [Schedule the tasks](../../production/schedule-the-tasks.md): the guides for production.
