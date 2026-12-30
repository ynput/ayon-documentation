---
title: "Connect ftrack"
sidebar_label: "ftrack"
description: "How to connect AYON with ftrack: the service user, the services, custom attributes, preparing projects and automating statuses."
icon: ftrack
help_article: 1229195
guide_for: ftrack
---

# Connect ftrack

Once they're connected, your ftrack projects show up in AYON with their shots, tasks and people, and changes go both ways.

You need the ftrack addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

## 1. Prepare a user for the services

Create a user in ftrack that only AYON uses. Give it the **Administrator** role, and access to the private projects you want to sync. Then create an API key for it.

Don't use a real person's account. Some automations ignore changes made by the service user, so an artist with that account would wonder why their statuses don't sync.

## 2. Enter it in AYON

Store the username and the API key as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings). In the settings of the ftrack addon, enter the address of your ftrack server, and choose both secrets under the service settings.

## 3. Start the services

Press `V` twice and create the **leecher**, the **processor** and the **transmitter**, with the addon version from your production bundle. They need an [AYON Service Host](../../../reference/ayon/deployment/ash.md) that can reach both servers.

Keep them running. What happens in ftrack while the leecher is off is lost to the automatic sync.

## 4. Prepare ftrack

Start AYON on your own computer, and sign in to ftrack from the tray. In ftrack, open the actions of any project and run **AYON Admin → Create/Update Custom Attributes**. It adds the fields AYON needs.

## 5. Bring in a project

Run these two on each project:

1. **AYON Admin → Prepare Project for AYON**
2. **AYON Admin → Sync to AYON**

If the sync refuses something, it's usually a **name**. AYON only accepts letters, numbers and underscores, and each name only once in a project. Tasks can't be directly under the project either.

[Managing ftrack projects](../../production/ftrack-projects.md) is the part for your producers.

## 6. Tell your artists

They sign in to ftrack once, with **Credentials** in the menu of the AYON icon in the tray. [Working with ftrack](../../artists/addons/ftrack.md) is the page to send them.

## Automate your statuses

This is why many studios do it. In the settings, you can let statuses follow each other:

- A **version** is approved, and its **task** follows.
- Modeling is **done**, and rigging becomes **ready**.
- An artist **starts** a task from ftrack, and it's **in progress**.

Turn them on one at a time, and watch what happens for a week. Two rules that push against each other are hard to find later.

## Learn more

- [ftrack addon](../../../reference/addons/ftrack/index.md): all actions, automations and what's synced.
