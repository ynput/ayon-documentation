---
title: "Connect HiBob"
sidebar_label: "HiBob"
description: "How to show the time off from HiBob in the AYON Planner: the HiBob addon and the Planner, a HiBob service user as secrets, matching people by email, the ayon_sync service, the absences that are left out, and the ftrack action."
icon: hibob
guide_for: hibob
---

# Connect HiBob

To show the time off from HiBob in the AYON Planner:

1. [Add the HiBob addon to the production bundle](#add-the-hibob-addon-to-the-production-bundle), with the Planner.
2. [Set the HiBob service user in AYON](#set-the-hibob-service-user-in-ayon).
3. [Match the HiBob employees with the AYON users](#match-the-hibob-employees-with-the-ayon-users), by email.
4. [Start the HiBob sync service](#start-the-hibob-sync-service).
5. [Leave out HiBob absences](#leave-out-hibob-absences), if some don't matter for planning.

## Add the HiBob addon to the production bundle

Install the **HiBob** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). The [Planner](planner.md) has to be in the same bundle.

## Set the HiBob service user in AYON

<SettingLocation uri="ayon+settings://hibob/service_credentials" scope="studio" />

1. Create a service user in HiBob, which can read the employees and their time off.
2. Store its ID and its token as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).
3. Choose them in **HiBob Service User** and **HiBob Service API key**.

## Match the HiBob employees with the AYON users

The email of the employee in HiBob has to be the email of the user in AYON. Employees without a matching user are left out. In the Planner, the person has to be linked to that user.

## Start the HiBob sync service

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create the service `ayon_sync` of the **HiBob** addon, with the addon version of the production bundle. It runs on an [AYON Service Host](../set-up-ayon/service-host.md).

It syncs every 10 minutes, from the last 7 days to a year ahead. Absences that were added by hand in the Planner aren't changed.

## Leave out HiBob absences

<SettingLocation uri="ayon+settings://hibob/sync_config" scope="studio" />

Add the policy types that aren't needed to **Ignored Policy Types**, in lowercase.

## Write the HiBob absences to ftrack

<SettingLocation uri="ayon+settings://hibob/ftrack_event_handlers/SyncHiBobHolidaysAction" scope="studio project" />

With the [ftrack addon](../trackers/ftrack.md), the action **Sync HiBob Holidays** in ftrack writes the absences into its calendar. It's shown to administrators and project managers by default.

## Learn more

- [HiBob addon](../../../reference/addons/hibob/index.md)
- [HiBob addon settings](../../../reference/addons/hibob/settings.md)
