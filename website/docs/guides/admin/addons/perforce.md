---
title: "Set up Perforce"
sidebar_label: "Perforce"
description: "How to set up Perforce for Unreal projects in AYON: the p4 client, the server, workspace and stream names, the work template, and the render nodes."
icon: perforce
guide_for: perforce
---

# Set up Perforce

If your Unreal projects are in Perforce, AYON prepares the workspace of each artist and gets the files before Unreal opens.

You need the Perforce addon in your production bundle, see [Install and update addons](../install-and-update-addons.md). You also need [Unreal Engine](../applications/unreal.md), version 5.4 or newer.

**In short**

1. [Install `p4`](#1-install-p4) on workstations and render nodes.
2. [Turn Perforce on](#2-turn-it-on) for the project, and enter your server.
3. [Decide on the names](#3-decide-on-the-names) of workspaces and streams.
4. [Say where the workspace goes](#4-say-where-it-goes) on disk.
5. [Let artists sign in](#5-tell-your-artists) from the tray.

## 1. Install p4

AYON uses the Perforce command line client. Install `p4` on each machine, and make sure that it's on the `PATH`.

## 2. Turn it on

In the project settings of the Perforce addon, enable it, and enter the host and the port of your Perforce server.

To see the Perforce menu in the tray, it also has to be on in the studio settings.

## 3. Decide on the names

- **Depot:** normally the code of the project.
- **Workspace:** normally the computer, the user and the project, so nobody shares one.
- **Streams:** turn them on if you use them, and add a profile that says which task types work in which stream. A task type without a profile can't start Unreal.

## 4. Say where it goes

The workspace is created in the folder of the **Unreal work template**. Open the project's **Anatomy**, and check that it points to a folder on the artist's own disk, where a whole Unreal project fits.

In the settings of the Unreal addon, turn off **Allow project creation**, because the project comes from Perforce.

## 5. Tell your artists

They sign in once: click the AYON icon in the tray, and open the login under **Perforce**. [Working with Perforce in Unreal](../../artists/addons/perforce.md) is the page to send them.

## Rendering on the farm

You need [Deadline](deadline.md). Each render node also needs a workspace with the name from your template, on the right stream. AYON doesn't create it there.

## Learn more

- [Perforce addon](../../../reference/addons/perforce/index.md) and its [settings](../../../reference/addons/perforce/settings.md)
