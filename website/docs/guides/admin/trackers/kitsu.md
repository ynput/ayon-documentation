---
title: "Connect Kitsu"
sidebar_label: "Kitsu"
description: "How to connect Kitsu to AYON: the Kitsu addon, a Kitsu account stored as secrets, the processor service, pairing the projects, the sign-in of the artists, and syncing the users."
icon: kitsu
help_article: 8645549
guide_for: kitsu
---

# Connect Kitsu

To sync Kitsu to AYON:

1. [Add the Kitsu addon to the production bundle](#add-the-kitsu-addon-to-the-production-bundle).
2. [Set the Kitsu server and account in AYON](#set-the-kitsu-server-and-account-in-ayon). The account has to see all projects that are synced.
3. [Start the Kitsu processor service](#start-the-kitsu-processor-service).
4. [Pair the Kitsu projects with AYON](#pair-the-kitsu-projects-with-ayon), which creates them in AYON.
5. [Let artists sign in to Kitsu from the tray](#let-artists-sign-in-to-kitsu-from-the-tray). Applications don't launch without it.
6. [Sync the Kitsu users](#sync-the-kitsu-users), if AYON should create its users from Kitsu. It's off by default.

## Add the Kitsu addon to the production bundle

Install the **Kitsu** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The Kitsu server needs Zou 0.19.0 or newer.

## Set the Kitsu server and account in AYON

<SettingLocation uri="ayon+settings://kitsu" scope="studio" />

1. Store the email and the password of a Kitsu account as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings). The account has to have access to all projects that are synced.
2. Set **Kitsu Server** to the address of Kitsu.
3. Choose the secrets in **Kitsu user email** and **Kitsu user password**.

Don't use `localhost` when Kitsu runs on the same machine as AYON. The AYON server and the service run in containers, where `localhost` is the container itself. Use the address that a workstation uses.

## Start the Kitsu processor service

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create the service `processor` of the **Kitsu** addon, with the addon version of the production bundle. It runs on an [AYON Service Host](../set-up-ayon/service-host.md).

It runs a full sync of the paired projects when it starts, and then follows the changes in Kitsu. Projects that are closed in Kitsu are skipped.

## Pair the Kitsu projects with AYON

Open the **Kitsu** tab in the studio settings. It lists the Kitsu projects. The AYON server keeps its connection to Kitsu, so restart it when you change the Kitsu server or the account later.

![The Kitsu page](../../../reference/addons/kitsu/assets/kitsu-tab.webp)

Click **Pair project**, check the name and the code of the AYON project, and confirm. AYON creates the project and syncs it. **Sync now** runs the full sync again.

When a project isn't listed, the Kitsu account has no access to it.

## Let artists sign in to Kitsu from the tray

Each artist signs in once, with **Kitsu Connect** in the tray menu of the AYON launcher. While Kitsu is enabled for a project, launching an application stops with an error when the artist isn't signed in. Notes and previews in Kitsu are posted as this user. The guide for artists is [Working with Kitsu](../../artists/addons/kitsu.md).

## Sync the Kitsu users

<SettingLocation uri="ayon+settings://kitsu/sync_settings/sync_users" scope="studio" />

With **Enabled** on, AYON creates a user for each person in Kitsu, named `first.last`. Set **Default Password** first: every new user gets it, and has to change it in AYON. The access group and the role of the new users are in [Sync users](../../../reference/addons/kitsu/settings.md#sync-users).

## Change shots and tasks in Kitsu, not in AYON

The sync goes from Kitsu to AYON only. A folder renamed in AYON gets its Kitsu name back at the next sync, and deleting a shot in Kitsu deletes its folder in AYON, with its content. Assets that were moved in AYON go back into the folder of their Kitsu asset type, unless [Reparent existing assets](../../../reference/addons/kitsu/settings.md#reparent-existing-assets) is off. Only publishing writes to Kitsu.

## Learn more

- [Kitsu addon](../../../reference/addons/kitsu/index.md): what is synced, and what a publish sends to Kitsu.
- [Kitsu addon settings](../../../reference/addons/kitsu/settings.md)
