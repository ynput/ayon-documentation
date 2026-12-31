---
title: "Connect HiBob"
sidebar_label: "HiBob"
description: "How to show the time off from HiBob in the AYON Planner: the service user, matching people by email, the service and the ftrack action."
icon: hibob
guide_for: hibob
---

# Connect HiBob

When somebody takes a holiday in HiBob, it shows up in the AYON Planner, so nobody plans work for that week.

The addon runs on the server. Install it from the Market, and set its version right in the [production bundle](../install-and-update-addons.md#update-or-add-a-single-addon). The **Planner** has to be in the same bundle.

**In short**

1. [Enter the HiBob service user](#1-enter-the-service-user) as secrets.
2. [Compare the emails](#2-compare-the-emails) in AYON and HiBob.
3. [Start the service](#3-start-the-service).

## 1. Enter the service user

Create a service user in HiBob. Store its ID and its token as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings), and choose them in the settings of the HiBob addon under **Service Credentials**.

## 2. Compare the emails

People are matched by their **email**. If somebody has a different one in AYON, their holidays are left out. They also have to be in the Planner as a person who is linked to their AYON user.

## 3. Start the service

Press `V` twice, and create the service **ayon_sync**. You need a [service host](../set-up-ayon/service-host.md). It looks for changes every ten minutes, a year ahead.

## Leave something out

Not every absence matters for planning. Under **Ignored Policy Types**, list the types you don't want, in lowercase.

## Holidays in ftrack

If you use ftrack, there's also an action, **Sync HiBob Holidays**, that writes them into its calendar. In the settings, you choose which roles can run it.

## Learn more

- [HiBob addon](../../../reference/addons/hibob/index.md): how absences are created, changed and removed.
