---
title: "Connect Clockify"
sidebar_label: "Clockify"
description: "How to track time in Clockify from AYON: the workspace, the projects, an API key for each person, and timers that start by themselves."
icon: clockify
guide_for: clockify
---

# Connect Clockify

Artists start their work in AYON, and the time is counted in Clockify.

You need the Clockify addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

**In short**

1. [Enter the name of your workspace](#1-enter-your-workspace).
2. [Create the projects in Clockify](#2-create-the-projects).
3. [Let everyone enter their key](#3-tell-your-artists).
4. [Add the Timers Manager](#start-timers-automatically), if timers should start by themselves.

## 1. Enter your workspace

Write the name of your Clockify workspace in the settings of the addon. As long as it's empty, nothing happens.

## 2. Create the projects

A timer only starts if Clockify has a project with the **same name**. In the Launcher, select a project and run **Sync to Clockify**. It creates the project, and a tag for each task type. Without a selected project, it does that for all of them.

You have to be an owner or an admin of the Clockify workspace for it.

## 3. Tell your artists

Everyone needs an API key from their own Clockify profile. They enter it once: click the AYON icon in the tray, and choose **Clockify > Settings**.

## Start timers automatically

With the **Timers Manager** addon in the bundle, a timer starts when an artist opens an application, and changes with their task. Without it, they start it themselves with **Clockify - Start Timer** in the Launcher.

## Learn more

- [Clockify addon](../../../reference/addons/clockify/index.md): what's written to Clockify.
