---
title: 3rd party binaries addon
icon: ayon
sidebar_label: Overview
description: "The 3rd party binaries addon (ayon_third_party): the FFmpeg and OpenImageIO tools it distributes from the AYON server to workstations or takes from studio installs, how workstations resolve and download them, its server endpoint, and its settings."
addon: ayon_third_party
addon_repo: ayon-third-party
addon_version: 1.4.1
addon_surfaces: [pipeline, server, settings]
addon_requires: {core: ">=1.1.6"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-third-party/tree/1.4.1
  - https://github.com/ynput/ayon-third-party/releases
---

# 3rd party binaries addon

<AddonInfo />

The 3rd party binaries addon (`ayon_third_party`, shown as **3rd Party Distribution**) supplies the [FFmpeg](https://ffmpeg.org/) and [OpenImageIO](https://openimageio.readthedocs.io/) command-line tools that the core addon uses for review media, thumbnails, burn-ins and transcoding. The tools are stored in the addon package on the AYON server and downloaded to each workstation, or taken from installs of the studio's own.

## Features

- **FFmpeg and OpenImageIO on every workstation**: builds stored on the server and downloaded when needed, see [Tools it supplies](#tools-it-supplies).
- **Studio builds**: custom command lines or folders instead of the downloaded builds, see [Download options](#download-options).
- **Download on tray start**: missing tools fetched when the tray starts, see [Download options](#download-options).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production). A [pipeline release](../../../ayon/web-ui/studio/bundles.md#pipeline-releases) already includes it.
2. To use the studio's own builds, turn off **Download from server** and set the custom arguments or roots in the [settings](settings.md).

## Pipeline

### Tools it supplies

| Tool set | Tools | Version in 1.4.1 | Platforms |
|---|---|---|---|
| FFmpeg | `ffmpeg`, `ffprobe` | 7.1 | Windows, Linux, macOS (Intel build) |
| OpenImageIO | `oiiotool`, `maketx`, `iv`, `iinfo`, `igrep`, `idiff`, `iconvert` | 3.0.6.1 | Windows, Linux (built on Rocky 8), macOS (Intel build) |

:::tip

The FFmpeg and OpenImageIO builds are bundled with the addon. The addon version, and with it the builds, can be set per project in a [project bundle](../../../ayon/how-ayon-works/bundles.md#project-bundles).
:::

### Download options

The **Download from server** setting of each tool set chooses where the tools come from:

| Option | Where the tools come from |
|---|---|
| Download from server (default) | The builds stored in the addon on the AYON server. A workstation downloads them when the tray starts, or the first time a tool is needed, and keeps them in the `addons_resources/ayon_third_party` folder of the [launcher storage](../../../ayon/workstation-setup.md#ayon-launcher). The `AYON_ADDONS_RESOURCES_DIR` environment variable moves that folder elsewhere. |
| Studio builds (download off) | The studio's own installs: the **Custom arguments** are tried first, then the **Custom root** folders are searched for the tool. A root can use environment variables as `{VARIABLE}`. |

### Used by other addons

The core addon uses the tools for review media, thumbnails, burn-ins and transcoding. Without this addon it looks for them in the `AYON_FFMPEG_PATHS` and `AYON_OIIO_PATHS` environment variables and the system `PATH`, see [Core requirements](../core/index.md#requirements). The [Batch Delivery addon](../../pipeline-features/batch-delivery/index.md) requires this addon.

## Server

### Endpoints

Under `/api/addons/ayon_third_party/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /files_info` | Lists the builds in the addon package. Called by workstations before a download. |

The endpoint needs a signed-in user.

## Settings

<SettingLocation uri="ayon+settings://ayon_third_party" scope="studio project" />

The settings choose, per tool group, between the builds downloaded from the server and the studio's own command lines or folders. Project values have no effect. See the [settings page](settings.md).

## Related

- [Core addon](../core/index.md)
- [Review media](../../../pipeline/publishing.md#review-media)
- [OCIO configs addon](../ocio/index.md)
