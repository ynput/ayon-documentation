---
title: "Install and start"
sidebar_label: "Install and start"
description: "How to install the AYON launcher, sign in, start applications from a task, and choose which work file opens."
help_article: [4678978, 6207691]
---

# Install and start

In most studios, AYON is already on your computer. Look for a green triangle in the tray, near the clock. If it's there, go straight to [Start an application](#start-an-application).

## Install AYON

You need this when you work from home, or on a new machine.

**Download it from your studio's AYON server**, and not from anywhere else, so that you get the version your studio uses. Sign in to the web app, open your user menu in the top right corner and choose **Download Launcher**.

![The Launchers page](../../../reference/web-ui/assets/account/launchers.webp)

- **Windows:** run the installer. It asks if you want to install for all users, which needs admin rights, or only for you.
- **macOS:** open the `.dmg` and drag AYON to your applications.
- **Linux:** unpack the archive and run `ayon`.

## Sign in

The first time, AYON asks for the address of your server, for example `https://mystudio.ayon.app`, and for your username and password. You can also sign in through your browser.

Then it downloads what your studio uses. That can take a few minutes the first time. After that, it updates itself whenever you start it.

:::note No icon in the tray?

On Windows, it may be hidden behind the small arrow. Drag it out to keep it visible. On Linux with GNOME, you need the AppIndicator extension to see tray icons.

:::

## Start an application

Double-click the AYON icon to open the **Launcher**.

![The Launcher window](../../../reference/pipeline/assets/tray-and-launcher-window/launcher-window.webp)

Choose the project, the shot or asset, and your task. The applications for that task appear at the bottom. Click one to start it.

A few things make this faster:

- Turn on the **my tasks** button next to the folder filter to hide everything that isn't yours.
- Pin the projects you're working on, so they stay on top.
- If there are several versions of an application, click the icon to choose one.

You can also start from the web app. Open your task, and the applications are in the panel on the right.

## Choose which file opens

Normally, your last work file opens by itself. For something else:

- **An older file:** select it in the list on the right, then click the application.
- **An empty scene:** right-click the application and turn on **Skip last workfile**.

## If AYON is yellow or another color

The color tells you which setup you're using. Green is the normal one. If yours is orange, you're in **staging**, where your studio tests updates. Unless somebody asked you to test, tell your admin.
