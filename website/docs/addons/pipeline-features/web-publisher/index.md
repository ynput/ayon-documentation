---
title: Web Publisher addon
icon: web-publisher
sidebar_label: Overview
description: "The AYON Web Publisher addon: what it needs, the Web Publisher project tab and web action, how the studio service processes uploaded batches, the publish plugins, the launcher commands, the server endpoints and events, and its settings."
addon: webpublisher
addon_repo: ayon-webpublisher
addon_version: 1.2.5
addon_surfaces: [frontend, pipeline, services, server, settings]
addon_requires: {core: ">=1.8.0", applications: ">=0.2.0"}
addon_compatible: {tvpaint: ">=0.2.0"}
addon_flags: [licensed]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-webpublisher/tree/1.2.5
---

# Web Publisher addon

<AddonInfo />

The Web Publisher addon lets users publish files from the AYON web app, without the AYON launcher or access to the studio storage, for freelancers, vendors and clients. A user picks a task, adds files and uploads them to the AYON server as a batch; a service inside the studio network downloads the batch, publishes it and writes the result to the project storage.

## Requirements

- AYON server 1.8.4 or newer.
- A license that includes Web Publisher. Without it, the server rejects batch requests.
- The `Webpublisher` service with direct access to the studio storage that holds the project roots, best on an on-premises [AYON Service Host](../../../ayon/how-ayon-works/services.md) worker with the storages mapped in the service settings. When it starts, the service checks that at least one project directory can be found and stops with an error otherwise.
- The [TVPaint addon](../../2d-drawing-applications/tvpaint/index.md), only for the TVPaint plugins.

## Features

- **Publishing from the web app**: batches of files uploaded for a task, see [Web Publisher tab](web-publisher-tab.md).
- **Studio-side processing**: the service downloads each batch and publishes it headless, see [Processing](#processing).
- **Upload boxes per task type**: the files a task type accepts and the products they become, see [Collect published files](settings.md#collect-published-files).
- **Cleanup**: old uploads and batch records removed after the retention time, see [Processing](#processing).
- **Batch statistics**: a CSV of the files, sizes and durations of the batches, see [Command line](#command-line).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set the upload directory, the retention time and the task type mapping in the [settings](settings.md).
3. Start the `Webpublisher` service on a worker with access to the studio storage, see [Services](#services).

## Frontend

- [Web Publisher tab](web-publisher-tab.md), in the project tab row: the batch form and the list of published batches.
- **Publish to Web Publisher**: a web action on one task, in the category `server`. It opens the Web Publisher tab with that task selected.

## Pipeline

### Processing

For each finished upload, the service downloads the files into the **Upload directory**, checking their sizes, and starts a launcher process with the `publish` command. The publish runs with the targets `filespublish` and `webpublish` under the host `webpublisher`, as the user who uploaded. A batch can also carry a `studio_processing` flag, which switches to a TVPaint (`.tvpp` files) or Photoshop (`.psd`, `.psb` files) processing path; the web form doesn't set it.

The service also cleans up: uploaded files and batch records older than the **Retention time** are removed, uploads left unfinished for eight hours are marked failed, and the files of successfully published batches are deleted from the server storage. Logs of failed publishes can be copied to a studio folder with **Copy failed logs to studio drive**.

### Publish plugins

| Plugin | Type | What it does |
|---|---|---|
| Collect batch data | Collector | Loads the batch information from the batch folder. |
| Collect uploaded files | Collector | Creates an instance per uploaded job from the task type mapping: product base type, families and tags. With **Sync next publish version**, all products get the same next version. Target `filespublish`. |
| Collect fps | Collector | Copies the fps of the context to each instance, for the review extractor. |
| Collect TVPaint Workfile data | Collector | Reads layer and scene data of a TVPaint workfile. Target `tvpaint_worker`. |
| Collect TVPaint Instances | Collector | Creates workfile, review, render layer and render pass instances from TVPaint layers, with the **Layer name regex**. Target `tvpaint_worker`. |
| Extract TVPaint Sequences | Extractor | Renders TVPaint layers to image sequences for the review, render pass and render layer instances. Target `tvpaint_worker`. |
| Validate Workfile Data | Validator | Fails when the TVPaint mark in and out range doesn't equal the expected frame count (frame range plus handles). Target `tvpaint_worker`. |
| Clean Up Job Root | Integrator | Removes the staging folder of the job after a successful publish. Optional, active by default. |

### Command line

The addon adds the command group `addon webpublisher` to the [launcher command line](../../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `listen` | Listens for uploads and processes them; this is what the `Webpublisher` service runs. Options: `--upload_dir` (`-u`), `--topics` (`-to`, repeatable). |
| `publish <path>` | Publishes a batch. Options: `--project`, `--user`, `--targets`. `listen` starts it for each upload; not meant for direct use. |
| `publishfromapp <path>` | Publishes a batch through an application. Options: `--project`, `--host`, `--user`, `--targets`. Internal. |
| `batches-stats <path>` | Writes a CSV file with statistics per batch: number of files, size, and upload and processing durations. |

## Services

### `Webpublisher`

Started on the [Services](../../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **Webpublisher**, the addon version of the production bundle, and service **Webpublisher** (image `ynput/ayon-webpublisher:1.1.0`). It runs the `listen` command: it takes each uploaded batch, publishes it and cleans up, see [Processing](#processing).

## Server

### Endpoints

Under `/api/addons/webpublisher/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /batches/{project_name}` | Lists the batches of the user with their upload and processing status; with `all`, the batches of all users, for managers. |
| `POST /create_batch` | Creates a batch for a task, with its files and jobs. |
| `POST /upload` | Uploads one file of a batch, named by `X-Ayon-Publishing-*` headers, and checks its size. |
| `GET /download/{batch_id}/{job_id}/{file_name}` | Downloads an uploaded file, for a service without direct access to the upload storage. |
| `DELETE /batches/{project_name}/{batch_id}` | Deletes a batch and its uploaded files. Users delete their own batches, managers any batch and its processing events. |
| `DELETE /batches/{project_name}/{batch_id}/files` | Deletes the uploaded files of a successfully published batch and keeps its record. For managers and services. |

The endpoints need a signed-in user.

### Events

| Event | When | Used by |
|---|---|---|
| `webpublisher.upload` | A batch is created; it is finished when all files are uploaded. | The `Webpublisher` service, which enrolls it as a `webpublisher.process` event that tracks the publish. The Web Publisher tab shows the status of both. |

## Settings

<SettingLocation uri="ayon+settings://webpublisher" scope="studio project" />

The settings cover the upload directory, the copy of failed logs and the retention time, which are studio only, and the maintenance mode, the OCIO config, timeout profiles and the publish plugins with the task type mapping, which can be overridden per project. See the [settings page](settings.md).

## Related

- [Web Publisher tab](web-publisher-tab.md)
- [Addon services](../../../ayon/how-ayon-works/services.md)
- [Publishing](../../../pipeline/publishing.md)
