---
title: Web Publisher addon
icon: web-publisher
sidebar_label: Overview
description: "The AYON Web Publisher addon: what it needs, the Web Publisher project tab and web action, how the studio service processes uploaded batches, the publish plugins, the launcher commands, the server endpoints and events, and its settings."
addon: webpublisher
addon_repo: ayon-webpublisher
addon_category: pipeline-features
addon_version: 1.2.6
addon_surfaces: [frontend, pipeline, services, server, settings]
addon_requires: {server: ">=1.8.4", core: ">=1.8.0", applications: ">=0.2.0"}
addon_compatible: {tvpaint: ">=0.2.0"}
addon_flags: [licensed]
addon_private: true
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-webpublisher/tree/1.2.6
---

# Web Publisher addon

<AddonInfo />

The Web Publisher addon lets users publish files from the AYON web app, without the AYON launcher or access to the studio storage, for freelancers, vendors and clients. A user picks a task, adds files and uploads them to the AYON server as a batch; a service inside the studio network downloads the batch, publishes it and writes the result to the project storage.

## Requirements

- A subscription that includes the addon, linked to the server on [Ynput Cloud](../../ynput-cloud/index.md). Without it, the Web Publisher tab can't list or create batches, and the server answers with "Webpublisher is unlicensed."
- An [ASH worker hosted in the studio network](../../../guides/admin/set-up-ayon/service-host.md#run-the-ayon-service-host-in-a-separate-stack), with the studio storage mounted, to run the `Webpublisher` service, also when the AYON server is on Ynput Cloud. See [Services](#services).
- The TVPaint [publish plugins](#publish-plugins) require the [TVPaint addon](../tvpaint/index.md).

## Features

- **Publishing from the web app**: batches of files uploaded for a task, see [Web Publisher tab](web-publisher-tab.md).
- **Studio-side processing**: the service downloads each batch and publishes it headless, see [Processing](#processing).
- **Upload boxes per task type**: the files a task type accepts and the products they become, see [Collect published files](settings.md#collect-published-files).
- **Cleanup**: old uploads and batch records removed after the retention time, see [Processing](#processing).
- **Batch statistics**: a CSV of the files, sizes and durations of the batches, see [Command line](#command-line).

## Frontend

- [Web Publisher tab](web-publisher-tab.md), in the project tab row: the batch form and the list of published batches.
- **Publish to Web Publisher**: a web action on one task, in the category `server`. It opens the Web Publisher tab with that task selected.

## Pipeline

### Processing

For each finished upload, the service downloads the files into the **Upload directory**, checking their sizes, and starts a launcher process with the `publish` command. The publish runs with the targets `filespublish` and `webpublish` under the host `webpublisher`, as the user who uploaded. A batch can also carry a `studio_processing` flag, which switches to a TVPaint (`.tvpp` files) or Photoshop (`.psd`, `.psb` files) processing path; the web form doesn't set it.

The service also cleans up: uploaded files and batch records older than the **Retention time** are removed, uploads left unfinished for eight hours are marked failed, with the number of missing files, and the files of successfully published batches are deleted from the server storage. Logs of failed publishes can be copied to a studio folder with **Copy failed logs to studio drive**.

### Publish plugins

For every batch:

- **Collect batch data**: loads the batch information from the batch folder.
- **Collect uploaded files**: creates an instance per uploaded job from the task type mapping, with its product base type, families and tags. A job with several image sequences creates one instance per sequence, with the variant taken from the file name (`beauty.####.exr` gives `beauty`); sequences that differ only in their extension stay in one product and must have the same frame range. With **Sync next publish version**, all products get the same next version. See [Collect published files](settings.md#collect-published-files).
- **Collect fps**: copies the fps of the context to each instance, for the review.
- **Clean Up Job Root**: removes the staging folder of the job after a successful publish. Optional, on by default.

For TVPaint workfiles processed in the studio (the `.tvpp` processing path, see [Processing](#processing)):

- **Collect TVPaint Workfile data**: reads the layer and scene data of the workfile.
- **Collect TVPaint Instances**: creates workfile, review, render layer and render pass instances from the TVPaint layers, with the **Layer name regex**. See [Collect TVPaint instances](settings.md#collect-tvpaint-instances).
- **Validate Workfile Data**: fails when the mark in and mark out range of the workfile doesn't match the expected frame count, the frame range plus handles.
- **Extract TVPaint Sequences**: renders the TVPaint layers to image sequences for the review, render layer and render pass instances.

### Command line

The addon adds the command group `addon webpublisher` to the [launcher command line](../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `listen` | Listens for uploads and processes them; this is what the `Webpublisher` service runs. Options: `--upload_dir` (`-u`), `--topics` (`-to`, repeatable). |
| `publish <path>` | Publishes a batch. Options: `--project`, `--user`, `--targets`. `listen` starts it for each upload; not meant for direct use. |
| `publishfromapp <path>` | Publishes a batch through an application. Options: `--project`, `--host`, `--user`, `--targets`. Internal. |
| `batches-stats <path>` | Writes a CSV file with statistics per batch: number of files, size, and upload and processing durations. |

## Services

### `Webpublisher`

:::caution Run it on an ASH worker in the studio
The service publishes to the studio storage, so it needs an [ASH worker](../../../guides/admin/set-up-ayon/service-host.md) hosted in the studio network, with that storage mounted. A server on Ynput Cloud comes with an ASH worker in the cloud, but that worker can't reach the studio storage, so it can't run this service: select the studio's own worker as **Host**.
:::

<Columns widths="55 45">
<Column>

Started on the [Services](../../web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**, on the studio's ASH worker: addon **Webpublisher**, the addon version of the production bundle, and service **Webpublisher** (image `ynput/ayon-webpublisher:1.1.0`). It runs the `listen` command: it takes each uploaded batch, publishes it and cleans up, see [Processing](#processing).

:::info Mount the studio storage
In the advanced settings, **Storages** mounts the studio storage into the container, as `<path on the worker>:<path in the container>`. The service runs on Linux, so the path in the container is the Linux path of the project roots, for example `/mnt/share/projects:/mnt/share/projects` on a Linux worker, or `//c/projects:/mnt/share/projects` on a Windows worker with WSL.
:::

</Column>
<Column>

![The Spawn a new service dialog with host worker, addon Webpublisher, service Webpublisher, the Production settings variant, and a storage mapping in Storages](assets/spawn-service.png "Spawn a new service")

</Column>
</Columns>

When it starts, the service checks that at least one project directory can be found, and stops with an error otherwise. It downloads the Linux AYON launcher of the bundle of its settings variant into `/etc/ayon_launcher` in the container, so that launcher version needs a Linux installer on the server; without one, the service stops. The addons and the dependency package are downloaded to `/root/.local/share/AYON` in the container.

The log of each publish is written in the container to `<Upload directory>/<batch id>.log`, where the batch id is the id of the `webpublisher.upload` event in the [Event Viewer](../../web-ui/event-viewer.md). To read it, open a shell in the container on the worker with `docker exec -it aysvc_webpublisher bash`, or copy the logs of failed publishes to a studio folder with **Copy failed logs to studio drive** in the [settings](settings.md#general).

## Server

### Endpoints

Under `/api/addons/webpublisher/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /batches/{project_name}` | Lists the batches of the user with their upload and processing status; with `all`, the batches of all users, for managers. |
| `POST /create_batch` | Creates a batch for a task, with its files and jobs. |
| `POST /upload` | Uploads one file of a batch, named by `X-Ayon-Publishing-*` headers, and checks its size. |
| `GET /download/{batch_id}/{job_id}/{file_name}` | Downloads an uploaded file, for a service without direct access to the upload storage. |
| `POST /batches/{project_name}/{batch_id}/upload_failed` | Marks an unfinished upload as failed, with the reason; called by the web page. Users report their own batches, managers any batch. |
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
- [Addon services](../../server/services.md)
- [Publishing](../../pipeline/publishing.md)
