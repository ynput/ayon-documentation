---
title: Core addon
icon: ayon-black
sidebar_label: Overview
description: "The AYON core addon, the base of the pipeline: what it needs besides its declared addons, the web actions it adds, a map of the pipeline tools and features it provides on workstations, its server endpoint, and its studio-wide settings."
addon: core
addon_repo: ayon-core
addon_category: essentials
addon_version: 1.11.0
addon_surfaces: [frontend, pipeline, server, settings]
addon_requires: {server: ">=1.14.0,<2.0.0", launcher: ">=1.5.4"}
addon_compatible: {aftereffects: ">=0.3.0", ayon_third_party: ">=1.3.0", ayon_ocio: ">=1.2.1", applications: ">=1.1.2", batchdelivery: ">=0.4.1", batchingest: ">=0.2.0", blender: ">=1.1.0", celaction: ">=0.2.4", cinema4d: ">=0.2.0", deadline: ">=0.7.0", djv: ">=1.1.3", equalizer: ">=0.2.0", flame: ">=1.4.0", fusion: ">=0.4.0", harmony: ">=0.5.0", hiero: ">=0.6.0", houdini: ">=0.10.0", ftrack: ">=1.5.0", kitsu: ">=1.2.7", marvelous_designer: ">=1.1.0", max: ">=0.4.0", maya: ">=0.6.0", mocha: ">=1.1.0", motionbuilder: ">=0.2.0", nuke: ">=0.4.0", openrv: ">=1.2.0", photoshop: ">=0.4.0", premiere: ">=0.2.0", premium_burnins: ">=0.2.2", review_desktop: ">0.0.5", resolve: ">=0.6.0", royalrender: ">=0.4.0", shotgrid: ">=0.6.16", silhouette: ">=0.2.0", sitesync: ">=1.2.0", speedtree: ">=0.2.0", substancedesigner: ">=0.2.0", substancepainter: ">=0.3.0", slack: ">=1.3.0", slater: ">=1.0.2", traypublisher: ">=0.4.0", tvpaint: ">=0.4.0", unreal: ">=0.3.0", webpublisher: ">=1.2.0", workflow: ">=0.2.2", zbrush: ">=0.4.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-core/tree/1.11.0
  - https://github.com/ynput/ayon-core/releases/tag/1.11.0
---

# Core addon

<AddonInfo />

The core addon is the base of the AYON pipeline. Every pipeline bundle needs it: the integrations for specific applications, such as Blender or Maya, and almost every other pipeline addon are built on top of it.

## Requirements

Core expects these two addons in the bundle. It lists them only as compatible, so a bundle without them is accepted, but the errors then appear at publish time:

- **[3rd party binaries](../3rd-party-binaries/index.md)** (`ayon_third_party`) provides FFmpeg and OpenImageIO for review media, thumbnails, burn-ins, slates, OTIO and transcoding. Without it the log shows `!!! Failed to import 'ayon_third_party' addon.`, and Core looks for the tools in the folders of the `AYON_FFMPEG_PATHS` or `AYON_OIIO_PATHS` environment variables and then on the system `PATH`. If none is found, the plugins that need them fail.
- **[OCIO configs](../ocio/index.md)** (`ayon_ocio`) sets `BUILTIN_OCIO_ROOT`, which the default color management profile and every built-in config path use. Without it the path cannot be solved (`TemplateUnsolved ... Missing keys: "BUILTIN_OCIO_ROOT"`). A custom config path, a published `ocioconfig` product or disabled color management avoid the variable, but the settings have to be changed for that.

## Features

- **Pipeline tools**: the Launcher, Workfiles, Publisher, Loader and Browser, Scene Inventory and the templated workfile builder that artists use on their workstations, see [Artist tools](pipeline.md#artist-tools).
- **Loader actions**: open, copy, deliver, push, delete and hero versions from the Loader, see [Loader actions](pipeline.md#loader-actions).
- **Publishing**: the publish framework and the plugins every application shares, including review media, burn-ins, OpenUSD contributions, editorial and farm publishing, see [Publishing](pipeline.md#publishing).
- **Launch hooks**: what happens when the launcher starts an application, see [Launch hooks](pipeline.md#launch-hooks).
- **Color management**: OCIO configs and colorspaces per context, see [Color management](pipeline.md#color-management).
- **Paths and naming**: workfile, publish and delivery paths from the anatomy, see [Paths and naming](pipeline.md#paths-and-naming).
- **Command line**: the commands of the AYON launcher, see [Command line](pipeline.md#command-line).
- **Web actions**: project folder structure and deliveries from the web app, see [Frontend](#frontend).

## Frontend

Core adds web actions to the [details panel](../../web-ui/details-panel.md#header) of the web app. Both run on the workstation of the user who starts them, through the AYON launcher (see [Web app actions run on the workstation](../../pipeline/launcher.md#web-app-actions-run-on-the-workstation)):

- **Create Project Folder Structure** (on a project) creates the directories of the **Project folder structure** setting under the project root. See [Storage](../../server/storage.md#when-directories-and-files-are-written).
- **Deliver versions (launcher action)** (on selected versions, or on a review session or generic list of versions) opens the Delivery tool for them. See [Prepare deliveries](../../../guides/production/deliver-the-work.md).

## Pipeline

What Core provides on workstations, from the artist tools to publishing, launch hooks and color management, is mapped on [Core pipeline](pipeline.md).

## Server

### Endpoints

Under `/api/addons/core/<version>`:

| Endpoint | What it does |
|---|---|
| `POST /cleanupFolderThumbnails/{project_name}` | Clears the thumbnail of the given folders where it still points to a version thumbnail, so those folders show the thumbnail of their latest version. Called by the publish. |

The endpoint needs access to the project, and publish or update access to the folders; managers can always use it.

### Events

| Event | When | Used by |
|---|---|---|
| `delivery.requested` | The **Deliver versions** web action runs, with the selected versions or list. | The Delivery tool on the workstation, which reads the versions from it. |

## Settings

Core holds the studio-wide pipeline settings: tools, version start, color management, publish plugins, workfile actions, project folder structure, environments and farm environment filtering. Most can be overridden per project; a few, such as the studio name and the global environment variables, are studio only. All settings and their defaults are on the [settings page](settings.md).

<SettingLocation uri="ayon+settings://core" scope="studio project" />

## Related

- [Pipeline](../../pipeline/index.md)
- [Pipeline tools](../../pipeline/pipeline-tools.md)
- [Applications addon](../applications/index.md)
- [Tray Publisher addon](../traypublisher/index.md)
- [Host integration and pipeline plugins](../../../developer/addon-development/host-integration.md)
- [Core UI library](../../../developer/addons/core-ui.md) (developer)
