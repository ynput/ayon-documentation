---
title: SiteSync addon
icon: ayon
sidebar_label: Overview
description: "The AYON SiteSync addon: sites and providers, the SiteSync project tab, the sync in the AYON launcher and as a background sync service, the Loader actions, the publish plugin and the launch hook that copies the last published workfile, the sync states it stores on the server with its endpoints, and its settings."
addon: sitesync
addon_repo: ayon-sitesync
addon_version: 1.4.4
addon_surfaces: [frontend, pipeline, server, settings]
addon_requires: {core: ">=1.10.0"}
addon_compatible: {applications: ">=0.2.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-sitesync/tree/1.4.4
  - https://github.com/ynput/ayon-sitesync/releases
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# SiteSync addon

<AddonInfo />

The SiteSync addon (Site Sync) keeps published files in step between storage locations, for studios with several locations, remote artists or cloud storage. AYON calls each storage location a **site**; artists publish to one site, and the addon copies the published files to another site so that people elsewhere can use them.

## Requirements

- AYON server 1.17.0 or newer and AYON launcher 1.4.3 or newer.
- The [Applications addon](../../essentials/applications/index.md), for the launch hook that copies the last published workfile.
- For a cloud or remote site: the credentials of its provider, and for Rclone the `rclone` command line tool, see [Sites](settings.md#sites).

## Features

- **Sites and providers**: local drives, Google Drive, Dropbox, SFTP and any storage Rclone supports, see [Sites and providers](#sites-and-providers).
- **Sync**: copies files between the active and the remote site in the AYON launcher, or with the background sync service, see [Sync](#sync).
- **Loader actions**: **Download**, **Upload** and **Remove from local** on representations, see [Loader actions](#loader-actions).
- **Sync state on publish**: the sites each published representation is on, see [Publishing](#publishing).
- **SiteSync tab**: the sync state of the representations of a project, see [SiteSync tab](sitesync-tab.md).
- **Last published workfile**: a new workfile copied from the last published one when an application starts, see [Copy last published workfile](#copy-last-published-workfile).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Define the sites and their providers in the studio settings, and enable SiteSync for the projects that use them, see [Sites](settings.md#sites).
3. Each user sets the active and remote site, and the root of the `local` site, in the [site settings](../../../ayon/web-ui/project/site-settings.md) of the project, see [Local setting](settings.md#local-setting).
4. To sync the studio storage with a remote storage, set up a sync host, see [Run sync host service](#run-sync-host-service).

## Sync

### Sites and providers

- **Site**: a named storage location, such as a physical disk, a network share, a server or a cloud storage. Each site uses one provider.
- **Active site**: the site an artist works on, publishes to and reads from.
- **Remote site**: the site the active site is synchronized with.
- **`studio`**: the default site, usually a central disk every artist can reach. It is the active site when SiteSync is disabled, or disabled for the project.
- **`local`**: the site of one workstation. Other machines see it under the site id of that machine.
- **Alternative site**: a site that exposes the same files as another site; a change on one counts as a change on the other.

The providers:

- **Local Drive**: any storage mounted as a directory: an external disk, a network share, a VPN drive. The `studio` and `local` sites use it.
- **Google Drive**: through a service account.
- **Dropbox**: with an access token.
- **SFTP**: with a user and a password or an SSH key.
- **Rclone**: any storage that the `rclone` command line tool supports; the addon runs `rclone` as a subprocess.

Only published files (representations) are synchronized, not workfiles in the work area. Provider settings and credentials are on the [settings page](settings.md#sites).

### How synchronization works

An example with a remote artist outside the studio network, an artist in the studio, and a remote storage between them, such as Google Drive, Dropbox or an SFTP server (see [Sites and providers](#sites-and-providers)):

```mermaid
flowchart LR
  server["<span class='material-symbols-outlined'>dns</span><br/>AYON server<br/>sync state of each file per site"]

  subgraph wsB["Remote artist"]
    direction LR
    launcherB["<span class='material-symbols-outlined'>rocket_launch</span><br/>AYON launcher<br/>active: local, remote: remote storage"]
    diskB[("<span class='material-symbols-outlined'>hard_drive</span><br/>Local disk")]
  end

  subgraph host["Sync host in the studio"]
    direction LR
    bg["<span class='material-symbols-outlined'>terminal</span><br/>syncservice<br/>active: studio, remote: remote storage"]
  end

  subgraph wsA["Artist in the studio"]
    direction LR
    launcherA["<span class='material-symbols-outlined'>rocket_launch</span><br/>AYON launcher<br/>active: studio"]
  end

  studio[("<span class='material-symbols-outlined'>storage</span><br/>Studio storage")]
  remote[("<span class='material-symbols-outlined'>host</span><br/>Remote storage")]

  server <-. state .-> launcherB
  launcherB <-- files --> diskB
  launcherB <-- files --> remote
  server <-. state .-> bg
  bg <-- files --> remote
  bg <-- files --> studio
  server <-. state .-> launcherA
  launcherA -- works on directly --> studio

```

The sync always copies files between two sites: the active site and the remote site of the machine it runs on. What runs it, and whether there is anything to copy, depends on the machine:

| Machine | Active site | Remote site | What runs the sync |
|---|---|---|---|
| Remote artist | `local` | the remote storage | The AYON launcher, by itself while it runs. It uploads the artist's publishes, and downloads files of others when the artist asks for them with **Download** in the Loader. |
| Sync host in the studio | `studio` | the remote storage | The `syncservice`, in both directions. It does the sync for the whole studio. See [Run sync host service](#run-sync-host-service) |
| Artist in the studio | `studio` | `studio` | Nothing: the active and the remote site are the same, so there is nothing to copy. The artist works on the studio storage directly. These are the default sites of every user. |

- **The AYON server keeps the state, not the files**: each sync asks the server which files its two sites are missing, and reports each transfer back. The files never pass through the server. The Loader and the [SiteSync tab](sitesync-tab.md) show this state, so an artist in the studio sees when the publish of a remote artist has reached the studio storage.
- **Always accessible on sites** decides what the sync host moves: with `studio` listed there, it downloads the publishes of remote artists to the studio storage; with the remote storage listed too, it uploads the publishes of the studio, so remote artists can download them.

### Run sync host service

The sync host is a dedicated machine with the AYON launcher installed that runs the sync for the whole studio, as in [How synchronization works](#how-synchronization-works). It needs access to the studio storage and to the remote storage. On it, the `syncservice` command of the AYON launcher acts as the `studio` site and copies files between the two storages. Like the sync in the launcher of an artist, it retries failed transfers up to the **Retry Count** setting and reports the state of each file to the AYON server. A provider is loaded only when a site needs it.

:::info Runs on the sync host, not on ASH
The `syncservice` command runs on the sync host through the AYON launcher. It isn't one of the addon services that the AYON Service Host (ASH) runs from the [Services](../../../ayon/web-ui/services.md) page.
:::

The launcher never starts it by itself: start it by hand, or set it up as a system service of the machine, such as a Windows service or a systemd unit, so it starts with the machine and keeps running:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
ayon_console.exe addon sitesync syncservice --active_site <site name>
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
ayon addon sitesync syncservice --active_site <site name>
```

</TabItem>
</Tabs>

Before the first run, set the machine up as that site:

1. Start the AYON launcher on the machine with the `AYON_SITE_ID` environment variable set to the site's name, for example `studio`. The launcher registers the site on the server, see [Site IDs](../../../ayon/how-ayon-works/site-ids.md).
2. In the [project site settings](../../../ayon/web-ui/project/site-settings.md) of each project, select that site and set its active and remote site in [Local setting](settings.md#local-setting). Site settings belong to the signed-in user, so use the same user the command will run as.
3. Quit the launcher, then run the command with `--active_site` set to the same name.

The sites that must eventually receive every published file are listed in **Always accessible on sites** in the [settings](settings.md#config).

### Sync states

The state of each file on each site is one of:

- **N/A**: the file is not on the site.
- **In progress**: a transfer is running.
- **Queued**: the file waits for transfer.
- **Failed**: the transfer failed; it is retried up to the **Retry Count**.
- **Paused**: the transfer is paused.
- **Synced**: the file is on the site.

The state of a representation comes from its files: synced only when all files are synced, failed when any file failed, then in progress, paused and queued, in that order.

:::info

The addon stores the sync state per project in the table `sitesync_files_status`: one row per representation and site, with the state, size, time, retries and error message of each file, the overall state and a priority.
:::

## Frontend

- [SiteSync tab](sitesync-tab.md), in the project tab row: the representations of the project with their local and remote sync status.

## Pipeline

### Loader actions

On representations in the [Loader](../../../pipeline/loader.md#site-sync), for projects with SiteSync enabled:

- **Download**: on representations that are on the remote site, marks them for download to the active site.
- **Upload**: on representations that are on the active site, marks them for upload to the remote site.
- **Remove from local**: on representations that are on the active site, removes the active site from them, files included.

For a published workfile, **Download** and **Upload** also mark the representations it references (its input links), unless they are already synced there. The transfer itself is done by the sync.

### Publishing

The publish plugin **Integrate Site Sync state** runs after integration. It records, for every published representation, which sites its files are on and which still have to be synced.

### Copy last published workfile

When an application starts for a task without a workfile in the work area, the launch hook downloads the last published workfile from the active site, copies it into the work area with the version number incremented and opens it. It does nothing when a workfile path was given, or when SiteSync is not enabled for the project. It applies to Blender, Photoshop, TVPaint, After Effects, Nuke, NukeAssist, NukeX, Nuke Studio and Hiero, Maya, Harmony, CelAction, Flame, Fusion and Houdini.

### Command line

The addon adds the command group `addon sitesync` to the [launcher command line](../../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `syncservice` | Runs the sync on the sync host, acting as one site, usually `studio`. Option: `--active_site` (`-a`, required). See [Run sync host service](#run-sync-host-service). |

## Server

### Endpoints

Under `/api/addons/sitesync/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /projects_sync_settings` | The SiteSync settings of the active projects the user can access, with the roots of the site for projects with sync enabled. Used by the sync. |
| `GET /{project_name}/get_user_sites` | The active and remote sites the user has set for the project. Used by the SiteSync tab. |
| `GET /{project_name}/params` | The representation names and their count, for the filters of the SiteSync tab. |
| `GET /{project_name}/state` | The sync state of representations for a local and a remote site, with filters and paging. Used by the SiteSync tab and the sync. |
| `GET /{project_name}/state/representations` | The sites of given representations and their state. |
| `POST /{project_name}/state/{representation_id}/{site_name}` | Sets the state of the files of a representation on a site. Called by the publish plugin and the sync. |
| `DELETE /{project_name}/state/{representation_id}/{site_name}` | Removes a site from a representation. |
| `POST /{project_name}/add_site` | Queues representations for sync to a site, optionally with the representations referenced by selected workfiles. Used by the Loader actions. |
| `POST /{project_name}/remove_site` | Removes a site from representations. Used by **Remove from local**. |

Listing states and adding or removing sites skip representations in folders the user can't read.

## Settings

<SettingLocation uri="ayon+settings://sitesync" scope="studio project" />

The settings enable SiteSync per project and cover the sync configuration and the sites with their providers. The active and remote site and the root of the `local` site are set per user and machine in the site settings, and some provider fields, such as credentials, can be set there too. See the [settings page](settings.md).

## Related

- [SiteSync tab](sitesync-tab.md)
- [Loader](../../../pipeline/loader.md#site-sync)
- [Site settings](../../../ayon/web-ui/project/site-settings.md)
- [Storage](../../../ayon/how-ayon-works/storage.md)
