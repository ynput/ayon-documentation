---
title: "Set up Perforce"
sidebar_label: "Perforce"
description: "How to set up Perforce for Unreal projects in AYON: the Perforce addon, the p4 client, the Perforce server, the names of depots, workspaces and streams, the work template of Unreal, the sign-in of the artists, and the render nodes."
icon: perforce
guide_for: perforce
---

# Set up Perforce

With the addon, AYON creates the Perforce workspace of the artist and syncs the Unreal project before Unreal opens. To set it up:

1. [Add the Perforce addon to the production bundle](#add-the-perforce-addon-to-the-production-bundle).
2. [Install the p4 client for AYON](#install-the-p4-client-for-ayon) on the workstations and render nodes.
3. [Turn on Perforce and set the server](#turn-on-perforce-and-set-the-server).
4. [Set the names of the Perforce workspaces and depots](#set-the-names-of-the-perforce-workspaces-and-depots).
5. [Set the Perforce stream of each task type](#set-the-perforce-stream-of-each-task-type), if you use streams.
6. [Set where the Perforce workspace is on disk](#set-where-the-perforce-workspace-is-on-disk).
7. [Let artists sign in to Perforce from the tray](#let-artists-sign-in-to-perforce-from-the-tray).
8. [Prepare the render nodes for Perforce](#prepare-the-render-nodes-for-perforce), if Unreal renders on the farm.

## Add the Perforce addon to the production bundle

Install the **Perforce** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). It works with [Unreal Engine](../applications/unreal.md) 5.4 and newer.

## Install the p4 client for AYON

AYON runs the Perforce command line client. Install `p4` on every workstation and render node, and add it to the `PATH`.

## Turn on Perforce and set the server

<SettingLocation uri="ayon+settings://perforce" scope="studio project" />

Turn on **Enabled**, and set **Host name** and **Port** of the Perforce server. Do it in the project settings when only some projects use Perforce. The **Perforce** menu in the tray is shown only when it's also on in the studio settings.

## Set the names of the Perforce workspaces and depots

<SettingLocation uri="ayon+settings://perforce/workspace" scope="studio project" />

- **Depot Name Template**: `{project[code]}` by default.
- **Workspace Name Template**: the computer, the user and the project by default, so that nobody shares one.

Keep `allwrite` and `clobber` in **Workspace Options**, since Unreal has to write to the files.

## Set the Perforce stream of each task type

<SettingLocation uri="ayon+settings://perforce/stream" scope="studio project" />

Streams are off by default, and the workspace is a classic one. With streams, turn on **Enabled**, and add a profile for every task type that uses Unreal, with its **Stream Name Template**. Unreal doesn't launch for a task type without a profile.

## Set where the Perforce workspace is on disk

The workspace is created in the work folder of the Unreal template in the **Anatomy** of the project. Set it to a folder on the disk of the workstation, with enough space for the whole Unreal project.

In the settings of the Unreal addon, turn off **Allow project creation**, since the project comes from Perforce, see [Choose how Unreal projects are created](../applications/unreal.md#choose-how-unreal-projects-are-created). The workspace has to hold exactly one `.uproject` file.

## Let artists sign in to Perforce from the tray

Each artist signs in once, with **Perforce** in the tray menu of the AYON launcher. The guide for them is [Working with Perforce in Unreal](../../artists/addons/perforce.md).

## Prepare the render nodes for Perforce

Unreal renders on [Deadline](deadline.md). On each render node, sign in to Perforce with `p4 login`, as the user that runs the jobs. The job creates the workspace from the **Workspace Name Template** when it's missing, reverts files that are open in it, and syncs it to the changelist of the submission.

A workspace with this name that exists already has to belong to this Perforce user and this machine, and to be in the work folder of the Unreal template. Otherwise the job fails.

## Learn more

- [Perforce addon](../../../reference/addons/perforce/index.md)
- [Perforce addon settings](../../../reference/addons/perforce/settings.md)
