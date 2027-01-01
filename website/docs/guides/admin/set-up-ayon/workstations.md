---
title: Set up the workstations for AYON
sidebar_label: "3. Workstations"
description: "Setting up artist workstations and render nodes for AYON: site IDs, root paths per machine, DCC application paths, AYON launcher installs and folders, shared site IDs on render nodes, and remote artists."
verified: 2026-12-31
sources:
  - https://community.ynput.io/t/use-shared-location-for-ayon-launcher-and-addons/1175
  - https://github.com/ynput/ayon-launcher/blob/develop/common/ayon_common/utils.py
  - https://github.com/ynput/ayon-backend/blob/develop/api/system/info.py
  - https://support.google.com/drive/answer/13401938
  - https://blogs.windows.com/windows-insider/2017/06/13/onedrive-files-demand-now-available-windows-insiders/
---

# Set up the workstations for AYON

To open applications and publish from AYON on a workstation:

1. [Give the workstation access to the AYON server](#give-the-workstation-access-to-the-ayon-server), also when it's outside the studio.
2. [Install the applications where AYON finds them](#install-the-applications-where-ayon-finds-them).
3. [Install the AYON launcher](#install-the-ayon-launcher), and sign in.
4. [Give the workstation access to the studio storage](#give-the-workstation-access-to-the-studio-storage), at the paths of the project roots.
5. [Set up render nodes for AYON](#set-up-render-nodes-for-ayon), if you have a farm.
6. [Set up remote artists for AYON](#set-up-remote-artists-for-ayon), if someone works outside the studio.

## Give the workstation access to the AYON server

The launcher is downloaded from the AYON server, and every AYON tool reads and writes the data of the studio through it. So the workstation has to reach the address of the server, in the studio and from outside.

When the certificate of the server is signed by the studio's own certificate authority, set the environment variable `AYON_CA_FILE` on the workstation to the CA certificate file, before the launcher starts. It needs launcher 1.7.0 or newer.

## Install the applications where AYON finds them

The application settings hold one list of executable paths per application and operating system, for the whole studio. There is no override per machine. A studio therefore keeps applications in their **default install location**, or in a **location agreed across the studio**, so that the same settings fit every machine. Several paths can be listed for one application. At launch, they are checked in the order of the list, and the application starts from the first path that exists on the machine.

Read more: [Applications addon](../../../reference/addons/applications/index.md).

## Install the AYON launcher

The launcher is downloaded from the studio's AYON Server and can be installed in different ways:

- **For all users** of a machine. This needs administrative privileges.
- **For one user only.**
- In a **shared location**, so that machines use the same installation.

:::note Supported platforms

The official AYON launcher releases are made for:

- **Windows:** `win-setup.exe`
- **macOS:** `.dmg`, for Apple silicon (M1 or newer) since launcher 1.5.0, with a dependency package built for `arm64` as well. A bundle has one launcher and one dependency package for macOS, so a studio with Intel Macs uses Intel builds on all its Macs, see [Intel and Apple silicon Macs](../../../developer/launcher/index.md#intel-and-apple-silicon-macs).
- **Linux:** `.tar.gz` for Ubuntu 20.04, Debian 12, Rocky Linux 8 and Rocky Linux 9. Rocky Linux is the choice for RHEL-compatible distributions.

:::

:::caution Linux: the xcb cursor library

The launcher's Qt needs the xcb cursor library, which the launcher does not include. Without it the launcher cannot open its windows. Install it on each Linux workstation:

- **Rocky Linux and other RHEL-based distributions:** `sudo dnf install xcb-util-cursor`
- **Ubuntu and Debian:** `sudo apt install libxcb-cursor0`

:::

The launcher keeps its files in two folders, the **launcher storage** and the **launcher local folder**, set with `AYON_LAUNCHER_STORAGE_DIR` and `AYON_LAUNCHER_LOCAL_DIR`. By default both are the same folder: `%LOCALAPPDATA%\Ynput\AYON` on Windows, `~/.local/share/AYON` on Linux and `~/Library/Application Support/AYON` on macOS.

A simplified layout:

```
AYON
├── addons/                 launcher storage
├── addons_resources/       launcher storage
├── dependency_packages/    launcher storage
├── app/                    launcher versions installed for one user (Windows)
├── site_id                 launcher local folder: a file with the site ID
└── ...                     launcher local folder: tool settings, thumbnails, logs
```

The **launcher storage** can be shared between machines of the same operating system. The **launcher local folder** is never shared: each user on each machine has their own.

The launcher updates itself to the version the studio's bundle specifies every time it starts. The environment variables are described in the [launcher developer docs](../../../developer/launcher/index.md#environment-variables).

Read more: [AYON launcher](../../../reference/pipeline/launcher.md) and the community guide [Use a shared location for the launcher and addons](https://community.ynput.io/t/use-shared-location-for-ayon-launcher-and-addons/1175).

## Give the workstation access to the studio storage

The project anatomy sets the root paths of the studio storage for each operating system. When a machine reaches the storage at another path, for example under another drive letter or mount point, the path is set for that machine on the [Roots](../../../reference/web-ui/project/roots.md) tab of the Projects Manager: one panel per site ID, with one field per root. An empty field uses the path of the anatomy.

![The Roots tab of the Projects Manager with a panel per site, each with its work and configs root paths](./assets/workstations/roots.png)

When files must exist in more than one storage location, see [Set up remote artists for AYON](#set-up-remote-artists-for-ayon).

## Set up render nodes for AYON

Render nodes run the launcher too, for example for publishing jobs on the farm, and each gets its own site ID like any other machine.

### Share one AYON site ID across render nodes

Dedicated render nodes can be given the **same site ID** by setting the `AYON_SITE_ID` environment variable to one value on all of them. This speeds up their communication with the server and reduces the load of requests on it during publishing jobs. It is meant for dedicated farm machines of the same operating system only, never for artist workstations.

## Set up remote artists for AYON

An artist who works outside the studio network, without access to the studio storage, still needs a way to reach the project files. Two known ways are below, and the admin can pick either of them:

- **Mounted storage:** the studio storage, or a cloud storage, is mounted on the artist's machine with a third-party storage client, usually as a drive or a mount point. When the mounted path differs from the anatomy roots, the root override is set for the artist's site ID on the [Roots](../../../reference/web-ui/project/roots.md) tab, as described in [Give the workstation access to the studio storage](#give-the-workstation-access-to-the-studio-storage).
- **Local storage with Site Sync:** the artist works on their own disk. The project's roots are mapped to local folders for the artist's site, and the [Site Sync](../../../reference/addons/sitesync/index.md) addon downloads published files on demand and uploads what the artist publishes.

## The AYON site ID of a workstation

Every machine that runs the AYON launcher, an artist workstation or a render node, gets a **site ID**: three random words such as `military-mouse-of-jest`, created at the first start. Its purpose is to match settings that differ per machine, the *site settings*, such as root paths, to the machine they belong to.

The site ID is stored in the launcher's local folder, which belongs to the operating system user. Two operating system users on one machine therefore get two site IDs, while AYON users who log in under the same operating system user share one. The `AYON_SITE_ID` environment variable overrides the stored value. See [Site IDs](../../../reference/server/site-ids.md).

## How a workstation works with the AYON server

```mermaid
flowchart TB
  subgraph STUDIO["Studio"]
    S["<span class='material-symbols-outlined'>dns</span><br/>AYON Server<br/>projects, tasks, versions,<br/>bundles, settings"]
    P["<span class='material-symbols-outlined'>folder_open</span><br/>Studio storage<br/>work files, published files"]
  end
  subgraph WS["Artist workstation"]
    L["<span class='material-symbols-outlined'>rocket_launch</span><br/>AYON launcher<br/>with its site ID"]
    A["<span class='material-symbols-outlined'>palette</span><br/>Applications<br/>Maya, Houdini, Nuke, ..."]
  end
  S -->|"bundle and settings"| L
  L -->|launches| A
  S <-->|"publish: write records<br/>load: read records, file paths"| A
  P <-->|"save, publish: write files<br/>load: read files"| A
  classDef main stroke-width:3px
  class L,P main
```

The studio side has the AYON Server, which holds the project data such as projects, tasks and versions, along with the bundles and settings, and the studio storage with the work files and published files. On the artist workstation, the AYON launcher downloads the addons and the dependency package of the bundle from the server and reads the studio, project and site settings. It launches the applications, which work with both sides:

- **Saving and publishing:** the files are written to the studio storage, and their records to the AYON Server.
- **Loading:** the record and its file path are read from the AYON Server, the path is resolved, and the file is opened from the studio storage.

## Learn more

- [Studio setups](../../../reference/server/index.md#studio-setups)
- [AYON launcher](../../../reference/pipeline/launcher.md)
- [Roots](../../../reference/web-ui/project/roots.md)
- [What a new project gets](../../../reference/server/creating-a-project.md)
- [Site Sync addon](../../../reference/addons/sitesync/index.md)
