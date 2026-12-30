---
title: "Connect Flow (ShotGrid)"
sidebar_label: "Flow (ShotGrid)"
description: "How to connect AYON with Autodesk Flow Production Tracking: the script user, the hierarchy, the services, the first sync and what to watch out for."
icon: flow-shotgrid
help_article: 3639938
guide_for: flow-shotgrid
---

# Connect Flow (ShotGrid)

Your producers stay in Flow, your artists work in AYON, and shots, tasks, statuses and notes go back and forth. In AYON, the addon is still called **Shotgrid**.

You need admin access to both, and the Shotgrid addon in your production bundle, see [Install and update addons](../install-and-update-addons.md). Try it with a small project first.

## 1. Let AYON into Flow

In Flow, open the admin menu, choose **Scripts**, and add one called `ayon_connector` with the permission **API Admin**. Copy its key now, because Flow never shows it again.

In AYON, store the key under [Secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings). Then open the settings of the Shotgrid addon and enter the address of your Flow site, the name of the script, and the secret.

## 2. Check the hierarchy in Flow

This is where most first syncs go wrong, so take a moment.

In your Flow project, open **Project Actions → Tracking Settings**. AYON uses what it finds there:

- An entity that's **hidden** isn't synced.
- An entity **without a parent** lands directly under the project.

So make sure that shots are under sequences, and assets under their type.

In AYON's settings, **ShotGrid Enabled Entities** says what's synced at all. Add `Task` for tasks and `Note` for comments. The **attribute mapping** next to it says which Flow field goes into which AYON attribute.

## 3. Start the services

The sync is done by three small programs that run all the time: the **leecher** listens to Flow, the **processor** does the work, and the **transmitter** sends AYON's changes to Flow.

Press `V` twice, and create each of them with **New service**. You need an [AYON Service Host](../../../reference/ayon/deployment/ash.md) for that. Always use the addon version from your production bundle.

:::caution

The services read the settings when they start. **After every change in the settings, restart them.**

:::

## 4. Sync a project

Restart the server, and you find a **Shotgrid** page in the studio settings. Click **Fetch Projects**.

- **Flow ► AYON** for a project that already exists in Flow.
- **AYON ► Flow** for one that you've started in AYON. If it stops with an error, one of your folder types is hidden in Flow's tracking settings.

Do it again whenever you change the synced entities or the tracking settings.

Then click **Sync Active Users**, and give them access to the project. People are matched by their login. Without that, tasks arrive with nobody on them.

## 5. Keep it in sync

Turn on both directions for the project:

- In **Flow**, tick the field **Ayon Auto Sync** on the project.
- In **AYON**, turn on the attribute **shotgridPush** in the project's anatomy.

Create a shot in Flow. It should appear in AYON within seconds. If not, look at the **Event Viewer**, by pressing `E` twice.

## Good to know

- **Don't move shots** to another sequence once they're synced. Create them again instead.
- **Versions** go from AYON to Flow. A version created in Flow doesn't become one in AYON.
- **To put all assets under one folder**, use *Folder re-parenting* in the settings.

## Learn more

- [Flow addon](../../../reference/addons/flow-shotgrid/index.md): exactly what's synced, and in which direction.
