---
title: "Connect ftrack"
sidebar_label: "ftrack"
description: "How to connect ftrack to AYON: the ftrack addon, an ftrack user and API key for the services, the leecher, processor and transmitter services, the custom attributes, syncing a project, the sign-in of the artists, and the status automations."
icon: ftrack
help_article: 1229195
guide_for: ftrack
---

# Connect ftrack

To sync ftrack with AYON in both directions:

1. [Add the ftrack addon to the production bundle](#add-the-ftrack-addon-to-the-production-bundle).
2. [Create an ftrack user for the AYON services](#create-an-ftrack-user-for-the-ayon-services), with an API key.
3. [Set the ftrack server and user in AYON](#set-the-ftrack-server-and-user-in-ayon).
4. [Start the ftrack services](#start-the-ftrack-services): `leecher`, `processor` and `transmitter`.
5. [Create the AYON custom attributes in ftrack](#create-the-ayon-custom-attributes-in-ftrack), once per ftrack server.
6. [Sync an ftrack project to AYON](#sync-an-ftrack-project-to-ayon), for each project.
7. [Let artists sign in to ftrack from the tray](#let-artists-sign-in-to-ftrack-from-the-tray).
8. [Check the ftrack status automations](#check-the-ftrack-status-automations). Several are on by default.

## Add the ftrack addon to the production bundle

Install the **ftrack** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Create an ftrack user for the AYON services

In ftrack, create a user that only AYON uses, with the **Administrator** role and access to the private projects that are synced. Then create an API key for it.

Don't use the account of a person: some automations ignore the changes made by this user.

## Set the ftrack server and user in AYON

<SettingLocation uri="ayon+settings://ftrack/ftrack_server" scope="studio" />

1. Store the user name and the API key as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).
2. Set **ftrack server url**, for example `https://studio.ftrackapp.com`.
3. Under [Service settings](../../../reference/addons/ftrack/settings.md#service-settings), at `ayon+settings://ftrack/service_settings`, choose the two secrets in **ftrack user name** and **ftrack API key**.

## Start the ftrack services

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create `leecher`, `processor` and `transmitter` of the **ftrack** addon, with the addon version of the production bundle. They run on an [AYON Service Host](../set-up-ayon/service-host.md).

The host has to reach both the ftrack and the AYON server. Keep the services running: the automatic sync misses what changes in ftrack while the `leecher` is stopped.

## Create the AYON custom attributes in ftrack

The sync stores its data in custom attributes of ftrack. An action creates them, which runs on your workstation:

1. Start the AYON launcher, and sign in with **ftrack > Credentials** in the tray menu.
2. In ftrack, open the **Actions** of any project and run **AYON Admin > Create/Update Custom Attributes**. It's shown to users with the **Administrator** role.

## Sync an ftrack project to AYON

In the **Actions** of the ftrack project, run:

1. **AYON Admin > Prepare Project for AYON**. It sets the attributes that AYON needs, creates the project in AYON and syncs it. **Enable auto-sync** in its dialog brings later changes over automatically.
2. **AYON Admin > Sync to AYON**, to sync the whole project again after changes when auto-sync is off.

The sync converts names with characters other than letters, numbers and underscores, and keeps the original as the label. It skips names that appear twice under the same parent, and tasks directly on the project. The guide for producers is [ftrack projects](../../production/ftrack-projects.md).

## Let artists sign in to ftrack from the tray

Each artist signs in once, with **ftrack > Credentials** in the tray menu of the AYON launcher. The application actions in ftrack and publishing to ftrack use this sign-in. The guide for artists is [Working with ftrack](../../artists/addons/ftrack.md).

## Check the ftrack status automations

<SettingLocation uri="ayon+settings://ftrack/service_event_handlers" scope="studio project" />

The `processor` can change statuses in ftrack when another status changes. These are on by default:

| Automation | Default |
|---|---|
| [Sync status from Task to Parent](../../../reference/addons/ftrack/settings.md#sync-status-from-task-to-parent) | A shot or asset is `Completed` when all its tasks are `Approved` or `Omitted`, and `In Progress` when one task is in progress. |
| [Update status on next task](../../../reference/addons/ftrack/settings.md#update-status-on-next-task) | When all tasks of a task type are done, the next ones change from `Not Ready` to `Ready`. |
| [Sync status from Task to Version](../../../reference/addons/ftrack/settings.md#sync-status-from-task-to-version) and [from Version to Task](../../../reference/addons/ftrack/settings.md#sync-status-from-version-to-task) | On, but without a status mapping they change nothing. |

Turn off the ones that don't fit the studio, and check that two mappings don't set each other's statuses in a loop.

## Learn more

- [ftrack addon](../../../reference/addons/ftrack/index.md): what is synced, the actions and the services.
- [ftrack addon settings](../../../reference/addons/ftrack/settings.md)
