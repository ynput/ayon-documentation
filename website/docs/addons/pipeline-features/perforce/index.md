---
title: Perforce addon
icon: perforce
sidebar_label: Overview
description: "The AYON Perforce addon: Perforce workspaces created or switched when Unreal is launched, the changelist sync before Unreal starts, the Perforce login in the tray, the publish plugins that check the workspace and pass the changelist to Deadline renders, the farm hook, and its settings."
addon: perforce
addon_repo: ayon-perforce
addon_version: 0.1.0
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=0.4.0"}
addon_flags: []
verified: 2026-12-02
sources:
  - https://github.com/ynput/ayon-perforce/tree/0.1.0
---

# Perforce addon

<AddonInfo />

The Perforce addon connects AYON to a Perforce (Helix Core) server, for studios that keep Unreal Engine projects in Perforce. It creates or switches the Perforce workspace of an artist when Unreal is launched, lets the artist sync to a chosen changelist before Unreal starts, and passes the changelist of a publish to a Deadline render job, so that the render node syncs to the same state.

## Requirements

- The Applications addon, whose launch hook classes the addon uses, with Unreal set up as the `unreal` host.
- Unreal Engine 5.4 or newer: the addon needs Python 3.11.
- The Perforce command line client `p4` installed and on the `PATH` of workstations and render nodes. The addon calls it directly; it doesn't need the Perforce Python library.
- A Perforce server reachable from the workstations and render nodes, and a Perforce account for each artist.
- For farm renders, the [Deadline addon](../../farm-managers/deadline/index.md), and a workspace with the resolved name on each render node.

## Features

- **Perforce login**: the Perforce user and password of each machine, entered in the tray, see [Perforce login](#perforce-login).
- **Workspaces on launch**: the workspace of the context created or switched when Unreal starts, see [Launch hooks](#launch-hooks).
- **Changelist sync**: a dialog to sync the project to a changelist before Unreal starts, see [Changes Viewer](#changes-viewer).
- **Publish checks**: publishing from Unreal checks that the workspace has no pending changes, see [Publishing](#publishing).
- **Farm renders at the same changelist**: the changelist passed to the Deadline job and synced on the render node, see [Farm renders](#farm-renders).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Turn Perforce on for the project and set the server, the workspace and depot name templates and, for stream depots, the stream profiles in the [settings](settings.md).
3. Make the Unreal work template of the [project anatomy](../../../ayon/web-ui/project/anatomy.md) point to the folder the workspace should use.
4. Each artist enters their Perforce login in the tray, see [Perforce login](#perforce-login).

## Pipeline

### Perforce login

With Perforce enabled in the studio settings, the [tray menu](../../../pipeline/tray-and-launcher-window.md#tray-menu) gets a **Perforce** submenu. It shows the Perforce server (`<host>:<port>`) and an entry that opens the **AYON - Perforce Login** dialog for the Perforce user name and password. The values are saved in the secure local registry of the machine and `P4USER` is set. Clearing the user name opens the dialog again.

### Launch hooks

All hooks apply to Unreal launches of projects with Perforce enabled.

- **Workspace creation** (local launches and farm publish launches): builds the workspace name, workspace root, depot and stream from the settings and the launch context, logs in with the server of the settings and the saved login, and creates the workspace or updates the existing one. The workspace root is the `work` directory of the Unreal template of the anatomy, extended with the project file name. Without streams enabled, a classic workspace without a stream is created; with streams, the launch fails when no stream profile lists the task type. Locally, the hook syncs the workspace to the latest changelist.
- **Unreal project sync** (local launches): finds the single `.uproject` file in the workspace, sets it as the workfile and opens the [Changes Viewer](#changes-viewer) before Unreal starts. The launch fails when the workspace folder doesn't exist or doesn't contain exactly one `.uproject`.
- **Farm workspace** (farm publish launches): see [Farm renders](#farm-renders).

An existing workspace with the resolved name is reused; only its stream and options are updated, and its other fields are kept. It must be owned by the logged-in user, bound to the current host (or to none) and have the root resolved from the Unreal work template, otherwise the launch fails instead of changing it. Switching the stream of a workspace with opened files is refused on a workstation.

### Changes Viewer

A dialog titled **Changes Viewer** that lists the Perforce changelists with the columns **Change**, **Description**, **Author** and **Date submitted**. **Sync to** syncs the workspace of the launch context to the selected changelist. The dialog is modal: Unreal starts after it is closed.

<!-- screenshot: Changes Viewer with the changelist list and Sync to -->

### Publishing

The publish plugins run in Unreal, in local publishing:

- **Connection**: when Perforce is enabled for the project, the publish logs in with the settings and the saved login, and reads the stream and the folder of the workspace. Missing credentials or a missing server only log a warning.
- **Products to commit**: the [Collect Perforce Control](settings.md#collect-perforce-control) profiles, matched against the host, product base type, task name and task type, decide which products are marked for Perforce, and with which **Template name**.
- **Workspace check**: the publish fails when there is no Perforce connection, when the workspace folder is missing, when the workspace has no stream, or when it has uncommitted changes. **Repair** opens a dialog where the artist reverts selected files or submits them.
- **Farm renders**: renders sent to Deadline get the stream and the last submitted changelist in the environment of the job.

No plugin of the addon commits the marked files yet, so **Commit representations to Perforce** and **Template name** have no effect on their own. Host integrations that write pipeline data files into the workspace, such as publish context data, can have them submitted in a changelist of their own, see [Auto-submit pipeline data files](settings.md#auto-submit-pipeline-data-files).

### Farm renders

On a farm publish launch of Unreal, the farm hook reads `AYON_P4_STREAM` and `AYON_P4_CHANGELIST` from the job environment and uses the workspace named by the **Workspace Name Template** on the render node. The workspace must exist on the Perforce server; when the job names a stream, the workspace must be on that stream, as switching streams on the farm is not supported. The hook reverts all opened files and syncs to the changelist (to the head revision when the job has none), for this process only, so concurrent jobs on the node keep their workspace. It points the Deadline Unreal plugin to the project file in the synced workspace and to the command line editor of the configured Unreal.

## Settings

<SettingLocation uri="ayon+settings://perforce" scope="studio project" />

The settings turn Perforce on per project and cover the server, the workspace and depot name templates and workspace options, the stream profiles, the auto-submit of pipeline data files and the Collect Perforce Control profiles. The Perforce login is not a setting: it is entered in the tray on each machine. See the [settings page](settings.md).

## Related

- [Unreal addon](../../3d-applications/unreal/index.md)
- [Farm](../../../pipeline/farm.md)
- [Version Control addon](../version-control/index.md), which the Perforce addon replaces
