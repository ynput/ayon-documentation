---
title: "Connect SyncSketch"
sidebar_label: "SyncSketch"
description: "How to connect AYON with SyncSketch: the API key, the service, and how AYON projects find their SyncSketch project."
icon: syncsketch
guide_for: syncsketch
---

# Connect SyncSketch

You send a list of versions to SyncSketch, review it there, and get the notes back in AYON.

The addon runs on the server. Install it from the Market, and set its version right in the [production bundle](../install-and-update-addons.md#update-or-add-a-single-addon).

**In short**

1. [Store your SyncSketch key](#1-enter-your-account) as a secret, and choose it in the settings.
2. [Start the service](#2-start-the-service).
3. [Choose the SyncSketch project](#3-choose-the-project) that a project's versions go to.

## 1. Enter your account

Store the API username and the API key of your SyncSketch account as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings). In the settings of the SyncSketch addon, choose them. If you have a SyncSketch server of your own, enter its address there, too.

## 2. Start the service

Press `V` twice, and create the **processor** with the addon version from your production bundle. You need a [service host](../set-up-ayon/service-host.md).

## 3. Choose the project

AYON doesn't create projects in SyncSketch, so the project has to be there. AYON looks for one with the same name. If yours are called something else, change **Project Mapping** under the sync options, and list the names people can choose from.

## Nothing happens?

Every push and pull is an event. Press `E` twice to open the **Event Viewer**, and read what it says. If the key is wrong, the jobs fail with a message about the settings.

## Learn more

- [SyncSketch addon](../../../reference/addons/syncsketch/index.md): what's sent, and what comes back.
