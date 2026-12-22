---
title: TrayPublisher addon
icon: ayon
sidebar_label: Overview
description: "The TrayPublisher addon (traypublisher): the standalone Tray Publisher that publishes existing files to AYON without an application, its web action, the simple, editorial and CSV ingest workflows, its command line and its settings."
addon: traypublisher
addon_repo: ayon-traypublisher
addon_version: 0.4.9
addon_surfaces: [frontend, pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-traypublisher/tree/0.4.9
  - https://github.com/ynput/ayon-traypublisher/releases
---

# TrayPublisher addon

<AddonInfo />

The TrayPublisher addon (`traypublisher`) adds the Tray Publisher, a standalone [Publisher](../../../pipeline/publisher.md) that publishes files already on disk, such as renders, plates, models, caches, textures, audio and edit files, to a project without an application. Coordinators, editors and artists use it to ingest client material, plates and outsourced work, and it can create the shots and tasks it publishes into.

## Requirements

- OpenTimelineIO 0.16.0 or newer, for editorial publishing. It comes with the [dependency package](../../../ayon/web-ui/studio/bundles.md#dependency-packages) of the bundle, so use a recent one.
- The [3rd party binaries addon](../3rd-party-binaries/index.md), for FFmpeg.

## Features

- **Simple creators**: one creator per product type, set up in the settings, for files dropped into the Publisher, see [Simple creators](pipeline.md#simple-creators).
- **Editorial**: shots and their products created from an EDL, XML, AAF or FCPXML edit file, see [Editorial workflows](pipeline.md#editorial-workflows).
- **CSV ingest**: many products published from one CSV file, in the Publisher or on the command line, see [CSV ingest](pipeline.md#csv-ingest).
- **Other creators**: batch movies, online files, textures, PSD workfiles, color looks and editorial packages, see [Products](pipeline.md#products).
- **Tray Publisher web action**: the Tray Publisher opened in the context of a project, folder or task from the web app, see [Frontend](#frontend).
- **Command line**: launch and headless CSV ingest commands, see [Command line](pipeline.md#command-line).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production). A [pipeline release](../../../ayon/web-ui/studio/bundles.md#pipeline-releases) already includes it.
2. Adjust the [simple creators](settings.md#simple-create-plugins) to the product types and file extensions of the studio.
3. For editorial or CSV ingest, set the shot hierarchy and the product presets of the [editorial creators](settings.md#editorial-creators), or the column presets of [Ingest CSV](settings.md#ingest-csv).

## Frontend

- **Tray Publisher** web action, in the **Desktop tools** category on a project, folder or task, for example in the [details panel](../../../ayon/web-ui/details-panel.md#header): starts the Tray Publisher on the workstation in that context, through the AYON launcher (see [Web app actions run on the workstation](../../../pipeline/launcher.md#web-app-actions-run-on-the-workstation)).

## Pipeline

How the Tray Publisher opens, the products it creates, its publish plugins and its command line are described on [TrayPublisher pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://traypublisher" scope="studio project" />

The settings cover color management, the simple, editorial and other creators, the CSV ingest presets and the publish plugins, all studio settings with project overrides. See the [settings page](settings.md).

## Related

- [Editorial publishing](../../../pipeline/editorial-publishing.md)
- [Publisher](../../../pipeline/publisher.md)
- [Core addon](../core/index.md)
- [Batch Ingest addon](../../pipeline-features/batch-ingest/index.md)
