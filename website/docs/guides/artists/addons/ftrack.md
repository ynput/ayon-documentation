---
title: "Working with ftrack"
sidebar_label: "ftrack"
description: "How to work with AYON when your studio tracks in ftrack: sign in once, start applications from ftrack, and solve sign-in problems."
icon: ftrack
help_article: 6899451
guide_for: ftrack
---

# Working with ftrack

Your tasks, statuses and notes stay in ftrack. AYON keeps the two in step, so what you publish shows up there without any extra work.

## Sign in once

When AYON starts, it asks for your ftrack account. Click **ftrack login**. Your browser opens, and if you're already signed in to ftrack, that's it.

![The ftrack login window](assets/ftrack/login-window.webp)

If you closed the window, click the AYON icon in the tray and choose **ftrack → Credentials**.

## Start from ftrack

You don't need the Launcher. Find your task in ftrack, open its **actions**, and click your application.

![Applications in the ftrack actions](assets/ftrack/ftrack-03.webp)

AYON has to be running on your computer, as it's the one that starts the application.

## Publish as usual

Your version, its preview and your comment appear on the ftrack task. Depending on your studio, the status changes too.

## Someone else uses this computer

Sign out in the browser **and** in AYON, under **ftrack → Credentials**. Then sign in again. If the two accounts are different, the actions in ftrack stay empty.

## When something doesn't work

**There are no actions in ftrack.** Check these, in this order: Is AYON running? Are you signed in to ftrack in the tray? Is it the same account as in the browser? If all of that is fine, the project may have no applications yet, so ask your supervisor.

**There's no ftrack menu in the tray.** Restart AYON. If it's still missing, ask your admin.

**The browser doesn't open.** Check the address in the login window. If it's wrong, your admin has to change it. If it's right, sign in with an API key instead: create one in ftrack under **System settings → API keys**, click **Advanced** in the login window, and enter it with your username.

## Learn more

- [ftrack addon](../../../reference/addons/ftrack/index.md): what the addon adds and how it is set up.
