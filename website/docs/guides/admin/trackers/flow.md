---
title: "Connect Flow (ShotGrid)"
sidebar_label: "Flow (ShotGrid)"
description: "How to connect Autodesk Flow Production Tracking (ShotGrid) to AYON: the Shotgrid addon, a script user, the entities and attributes that are synced, the tracking settings of the Flow project, the three services, the first sync, the users, and the automatic sync."
icon: flow-shotgrid
help_article: 3639938
guide_for: flow-shotgrid
---

# Connect Flow (ShotGrid)

The addon is named **Shotgrid** in AYON. To sync Flow Production Tracking with AYON in both directions:

1. [Add the Shotgrid addon to the production bundle](#add-the-shotgrid-addon-to-the-production-bundle).
2. [Create a Flow script for AYON](#create-a-flow-script-for-ayon), with an API key.
3. [Set the Flow site and script in AYON](#set-the-flow-site-and-script-in-ayon).
4. [Choose the Flow entities and fields that are synced](#choose-the-flow-entities-and-fields-that-are-synced).
5. [Check the tracking settings of the Flow project](#check-the-tracking-settings-of-the-flow-project). They decide the hierarchy in AYON.
6. [Start the Shotgrid services](#start-the-shotgrid-services): `ShotgridLeecher`, `ShotgridProcessor` and `ShotgridTransmitter`.
7. [Sync a Flow project and its users](#sync-a-flow-project-and-its-users), once by hand.
8. [Turn on the automatic sync with Flow](#turn-on-the-automatic-sync-with-flow), for each project and direction.

## Add the Shotgrid addon to the production bundle

Install the **Shotgrid** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Create a Flow script for AYON

In Flow, open the admin menu, choose **Scripts**, and add a script, for example `ayon_connector`, with the permission **API Admin**. Copy its key: Flow doesn't show it again.

## Set the Flow site and script in AYON

<SettingLocation uri="ayon+settings://shotgrid" scope="studio" />

1. Store the key of the script as a [secret](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).
2. Set **ShotGrid URL**, for example `https://my-site.shotgrid.autodesk.com`.
3. Under [Service settings](../../../reference/addons/flow-shotgrid/settings.md#service-settings), at `ayon+settings://shotgrid/service_settings`, set **ShotGrid's Script Name** and choose the secret in **ShotGrid's Script api key**.

## Choose the Flow entities and fields that are synced

<SettingLocation uri="ayon+settings://shotgrid/compatibility_settings" scope="studio project" />

- **ShotGrid Enabled Entities**: projects, episodes, sequences, shots, assets, tasks, versions and notes are on by default. Turn off the ones that the studio doesn't use.
- **Folder Attributes Map**: set the Flow field of each AYON attribute that is synced, without the `sg_` prefix. No attribute is mapped by default.
- **Folder re-parenting**: puts folders somewhere else than in Flow, for example all assets below one folder.

The fields are described in [compatibility settings](../../../reference/addons/flow-shotgrid/settings.md#shotgrid--ayon-compatibility-settings).

## Check the tracking settings of the Flow project

The folders in AYON follow the hierarchy of the Flow project. In the Flow project, open **Project Actions > Tracking Settings**:

- An entity type that is hidden there isn't synced.
- An entity type without a parent goes directly below the project.

So check that shots are under sequences, and assets under their type. The sync from Flow also needs a project name without spaces, and a project code that doesn't start with a number.

## Start the Shotgrid services

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create `ShotgridLeecher`, `ShotgridProcessor` and `ShotgridTransmitter` of the **Shotgrid** addon, with the addon version of the production bundle. They run on an [AYON Service Host](../set-up-ayon/service-host.md).

The services read the settings when they start. Restart them after a change of the settings.

## Sync a Flow project and its users

Restart the AYON server after the first setup, and open the [Flow Sync tab](../../../reference/addons/flow-shotgrid/shotgrid-tab.md) in the studio settings:

1. Click **Fetch Projects**, which lists the projects of both sides.
2. Click **Flow ► AYON** for a project that exists in Flow, or **AYON ► Flow** for one that exists in AYON. The project is created on the other side.
3. Click **Sync Active Users**, and give the users access to the project. Task assignees are matched through them, so without this step the tasks have none.

Run the sync again after a change of the enabled entities or of the tracking settings.

## Turn on the automatic sync with Flow

Each direction has a switch per project:

- **Flow to AYON**: the checkbox **Ayon Auto Sync** of the project in Flow.
- **AYON to Flow**: the attribute `shotgridPush` of the project in AYON. It's off by default.

To test it, create a shot in Flow. The services look for changes every 10 seconds by default, so it appears in AYON shortly after. When it doesn't, look for `shotgrid` events in the [Event Viewer](../../../reference/web-ui/event-viewer.md) (press `E` twice).

## What the Flow sync doesn't do

- A version created in Flow isn't created in AYON, since Flow has no product for it.
- Moving a synced shot to another sequence isn't supported. Create it again there instead.

## Learn more

- [Flow (ShotGrid) addon](../../../reference/addons/flow-shotgrid/index.md): what is synced, and in which direction.
- [Flow (ShotGrid) addon settings](../../../reference/addons/flow-shotgrid/settings.md)
