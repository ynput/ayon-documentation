---
title: "Connect Kitsu"
sidebar_label: "Kitsu"
description: "How to connect AYON with Kitsu: the account, the service, pairing projects, and what happens when something is renamed."
icon: kitsu
help_article: 8645549
guide_for: kitsu
---

# Connect Kitsu

Kitsu stays the place where you plan and track. AYON takes over its shots, assets, tasks and people, and sends comments and previews back when artists publish.

You need the Kitsu addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

## 1. Enter your Kitsu account

AYON needs a Kitsu account that can see all the projects you want to sync. Store its email and password as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).

In the settings of the Kitsu addon, enter the address of your Kitsu server and choose the secrets.

:::caution Kitsu on the same machine?

Don't enter `localhost`. The AYON server and the service run in containers, where `localhost` means the container itself. Use the address you'd type on another computer.

:::

## 2. Start the service

Press `V` twice, and create the **processor** with the addon version from your production bundle. You need an [AYON Service Host](../../../reference/ayon/deployment/ash.md) for it.

## 3. Pair a project

Restart the server, and open the **Kitsu** page in the studio settings. It lists your Kitsu productions.

![The Kitsu page](../../../reference/addons/kitsu/assets/kitsu-tab.webp)

Click **Pair project**, check the name and the code, and confirm. AYON creates the project and fills it. **Sync now** repeats the full sync whenever you need it.

If a production is missing, the account can't see it. Add it to the production in Kitsu.

## 4. Tell your artists

They have to sign in to Kitsu once, from the AYON icon in the tray. Without it, AYON won't start their applications. [Working with Kitsu](../../artists/addons/kitsu.md) is the page to send them.

## Where to change things

**Change shots and tasks in Kitsu, not in AYON.** The structure goes one way, and if you rename a shot in AYON, the next sync changes it back.

Renaming in Kitsu is safe, because AYON knows the shot by its ID. Files that were already published keep their old name, though.

## Learn more

- [Kitsu addon](../../../reference/addons/kitsu/index.md): what's synced, and publishing to Kitsu.
