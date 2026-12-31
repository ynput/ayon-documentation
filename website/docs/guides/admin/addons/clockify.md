---
title: "Connect Clockify"
sidebar_label: "Clockify"
description: "How to track time in Clockify from AYON: the Clockify addon, the name of the workspace, the projects and tags in Clockify, the API key of each artist, and timers that start with the application."
icon: clockify
guide_for: clockify
---

# Connect Clockify

To track the time of AYON tasks in Clockify:

1. [Add the Clockify addon to the production bundle](#add-the-clockify-addon-to-the-production-bundle).
2. [Set the Clockify workspace in AYON](#set-the-clockify-workspace-in-ayon). The addon is off until then.
3. [Create the AYON projects in Clockify](#create-the-ayon-projects-in-clockify). Timers need a project with the same name.
4. [Let artists enter their Clockify API key](#let-artists-enter-their-clockify-api-key) in the tray.
5. [Start Clockify timers automatically](#start-clockify-timers-automatically), with the Timers Manager addon.

## Add the Clockify addon to the production bundle

Install the **Clockify** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Clockify workspace in AYON

<SettingLocation uri="ayon+settings://clockify/workspace_name" scope="studio" />

Set **Workspace name** to the exact name of the Clockify workspace.

## Create the AYON projects in Clockify

In the Launcher, select a project and run **Sync to Clockify**. It creates the project in Clockify, with a tag for each task type. Without a selected project, it does that for all projects. Your Clockify user has to be an owner or admin of the workspace.

It only adds what is missing, so run it again for new projects.

## Let artists enter their Clockify API key

Each artist creates an API key in their Clockify profile, and enters it once with **Clockify > Settings** in the tray menu of the AYON launcher. The key stays on their computer.

## Start Clockify timers automatically

With the [Timers Manager](timers-manager.md) in the same bundle, a timer starts when an artist launches an application, and changes with the task. Without it, they start it with the action **Clockify - Start Timer** in the Launcher.

## Learn more

- [Clockify addon](../../../reference/addons/clockify/index.md)
- [Clockify addon settings](../../../reference/addons/clockify/settings.md)
