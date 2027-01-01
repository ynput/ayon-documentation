---
title: "Connect SyncSketch"
sidebar_label: "SyncSketch"
description: "How to connect SyncSketch to AYON: the SyncSketch addon, the API user and key as secrets, the processor service, and the SyncSketch project that the lists of an AYON project go to."
icon: syncsketch
guide_for: syncsketch
---

# Connect SyncSketch

To review lists of AYON versions in SyncSketch:

1. [Add the SyncSketch addon to the production bundle](#add-the-syncsketch-addon-to-the-production-bundle).
2. [Set the SyncSketch API key in AYON](#set-the-syncsketch-api-key-in-ayon).
3. [Start the SyncSketch processor service](#start-the-syncsketch-processor-service).
4. [Choose the SyncSketch project](#choose-the-syncsketch-project). By default, it's the one with the name of the AYON project.

## Add the SyncSketch addon to the production bundle

Install the **SyncSketch** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon).

## Set the SyncSketch API key in AYON

<SettingLocation uri="ayon+settings://syncsketch/config" scope="studio" />

1. Store the API username and the API key of the SyncSketch account as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).
2. Choose them in **API Username** and **API Key**.
3. For a SyncSketch server of your own, set **SyncSketch Server URL**.

## Start the SyncSketch processor service

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create the service `processor` of the **SyncSketch** addon, with the addon version of the production bundle. It runs on an [AYON Service Host](../set-up-ayon/service-host.md).

## Choose the SyncSketch project

<SettingLocation uri="ayon+settings://syncsketch/sync" scope="studio project" />

AYON doesn't create projects in SyncSketch, so the project has to exist there. By default, AYON looks for one with the same name. When the names differ, set **Project Mapping** to **Select from list**, and add the names to **SyncSketch Project Names**. See [Sync options](../../../reference/addons/syncsketch/settings.md#sync-options).

## When a list doesn't arrive in SyncSketch

Every push and pull is an event. Open the [Event Viewer](../../../reference/web-ui/event-viewer.md) (press `E` twice) and read its message. With a wrong key, the jobs fail with a message about the addon settings. With a stopped service, they stay pending.

## Learn more

- [SyncSketch addon](../../../reference/addons/syncsketch/index.md)
- [SyncSketch addon settings](../../../reference/addons/syncsketch/settings.md)
