---
title: Batch delivery addon
icon: batch-delivery
sidebar_label: Overview
description: "The AYON Batch delivery addon: what it needs, the Batch Delivery Submit and Batch Transcode Submit web actions, the delivery and transcoding presets, the publish plugins and template keys, the ftrack action, the launcher command, the DeadlineSubmitter service, its server endpoint and events, and its settings."
addon: batchdelivery
addon_repo: ayon-batch-delivery
addon_category: pipeline-features
addon_version: 0.5.0
addon_surfaces: [frontend, pipeline, services, server, settings]
addon_requires: {core: ">=1.9.11", ayon_third_party: ">=1.1.0", applications: ">=1.1.0", deadline: ">=0.5.10", nuke: ">=0.3.4"}
addon_compatible: {ftrack: ">1.2.0", hiero: ">=0.5.2"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-batch-delivery/tree/0.5.0
---

# Batch delivery addon

<AddonInfo />

The Batch delivery addon prepares published versions for hand-off to clients and vendors. A user selects versions in AYON and starts an action; a service submits the request as a job to a Deadline farm, where Nuke re-processes the published files (for example a color transform, a resize or a new file format), and the result is published back into the project, as a new delivery version or as an extra representation of the source version.

## Requirements

- AYON server 1.8.0 or newer and AYON launcher 1.3.0 or newer.
- A Deadline farm, set up in the [Deadline addon](../deadline/index.md). The farm processing is Deadline only; the Deadline addon gives the connection to the Deadline web service, and the Nuke and Applications addons give the Nuke executable the farm job starts.
- The `DeadlineSubmitter` service running, see [Services](#services).
- A delivery template in the [project anatomy](../../ayon/web-ui/project/anatomy.md) for the delivery presets.

## Features

- **Delivery**: versions re-processed and published as new delivery versions in a target folder and task, see [Delivery presets](#delivery-presets).
- **Transcoding**: new representations added to the source versions, see [Transcoding presets](#transcoding-presets).
- **Web actions**: **Batch Delivery Submit** and **Batch Transcode Submit** on selected versions, see [Frontend](#frontend).
- **Transcoding on publish**: a transcode request sent automatically from a local publish, see [Publish plugins](#publish-plugins).
- **OCIO configs from effects**: an OCIO config representation published with effect and OCIO look products, see [Publish plugins](#publish-plugins).
- **ftrack action**: delivery started from ftrack, see [ftrack](#ftrack).
- **Template keys**: keys for naming deliverables in delivery templates, see [Template keys](#template-keys).

## Setting up

[Setting up Batch Delivery](../../guides/admin/addons/batch-delivery.md) goes through it step by step. This is where each part is set:

| Part | Where |
|---|---|
| Paths and names of the delivered files | The delivery templates of the [project anatomy](../../ayon/web-ui/project/anatomy.md) |
| How the files are converted | [Transcoding presets](settings.md#transcoding-presets) |
| Which versions are delivered, and with which template | [Delivery presets](settings.md#delivery-presets) |
| The Nuke the farm uses | **Extract Offloaded Transcoding** in the [publish plugins](settings.md#publish-plugins) |
| Deadline job parameters | [Deadline submitter](settings.md#deadline-submitter) |
| `DeadlineSubmitter` | [Services](#services) |

## Frontend

Both web actions are offered on versions, with several versions selected, where the web app lists versions, for example in the details panel of the Products and Lists pages. The server handles them; nothing runs on the workstation.

- **Batch Delivery Submit**: asks for a [delivery preset](settings.md#delivery-presets) and submits one request for the selected versions. The result is a new version at the folder and task that the preset defines.
- **Batch Transcode Submit**: asks for a [transcoding preset](settings.md#transcoding-presets) and, for each selected version, one source representation. The result is new representations on the source versions.

Both actions send the user name, the settings variant (production, staging or a development bundle) and the `comment` and `intent` attributes of the versions with the request.

## Pipeline

### Delivery presets

A delivery preset lists delivery jobs; each runs as its own Deadline job. A delivery job names an anatomy delivery template, a version distribution and a job type. The only job type is **Reprocessing published data**, which defines:

- **Reprocessing jobs**: filters (product name, representation name and extension, with regex or anatomy template support) that pick the published files, and the transcoding preset applied to them.
- **Hierarchy options**: where the delivered version is published: a new folder with parent folders, a unique task, and a fallback task when the source product has no task. By default the delivered version goes to the folder and task of the source.
- **Version distribution**: separated (delivery versions have their own numbering, locked or continuous) or aligned (the delivery version has the number of the production version), and the link type between the source and the delivered version (default `generative|version|version`).

### Transcoding presets

A transcoding preset holds input source overrides (an input colorspace and metadata overrides) and a list of job definitions. All job definitions of one preset run in the same Deadline job. Each job definition has a processing backend:

- **Via Nuke - transcoder**: the addon builds a Nuke script from the settings: a root working colorspace, an ordered effect chain (published effects loaded through a Nuke loader plugin, and an explicit resize), knobs of the Write node and a target colorspace.
- **Via Nuke - template builder**: runs an existing Nuke script set by a template path.
- **Passing through**: no conversion; the files of the source representation are copied and published as they are.

The Nuke version is chosen with a regular expression over the application name and variant, such as `nuke/.*`, in the **Extract Offloaded Transcoding** settings; when it is empty, the highest Nuke version is used.

### Publish plugins

- **Delivery and transcoding results**: published by a publish run on the farm, with the publish logic of the Core addon. It builds the publish from the selected versions, restores the paths of the sources, runs the transcoding jobs with their colorspace handling and effect chains, publishes the results, and links each output version to its source version with the link name `Offloaded Processing`. For MOV and MXF outputs it keeps the frame rate of the Nuke Write node.
- **Transcoding on publish**: when a version is published from an application, its representations that match a profile are sent for transcoding.
- **OCIO config publishing**: an `effect` or `ociolook` product whose name matches the settings is also published as an OCIO config file, with the configured environment variables and context values. The publish checks that the config data is complete, that the target view space exists when that check is on, and that the context name template resolves.

### Template keys

The addon adds keys for delivery anatomy templates and for the settings fields that support anatomy formatting:

- `deliveryPresetName`, `deliveryJobType`, `deliveryReprJobName`: the delivery preset, its job type and the reprocessing job.
- `targetTaskType`, `targetFolderType`: the target task type and folder type of the delivery.
- `sourceFolderName`, `sourceParentFolderName`, `sourceTaskName`, `sourceTaskType`: the folder, its parent and the task of the source version.
- `sourceFolderPath`: the path of the source folder with `/` replaced by `_`, for a flat delivery structure.
- `transcodingName`, `transcodingJobName`: the transcoding preset and its job definition.
- `ext`: the output extension of the job definition.

The delivery template itself is defined in the project anatomy.

### ftrack

With the [ftrack addon](../ftrack/index.md) in the bundle, the addon ships an ftrack event handler package (served from its private files) that adds a **Batch Delivery Submit** action to ftrack, for asset versions, review sessions and asset version lists. The [Ftrack delivery action](settings.md#ftrack-delivery-action) settings define which note label marks a client comment and how ftrack labels map to the `intent` value available to templates.

### Command line

The addon adds the command group `addon batchdelivery` to the [launcher command line](../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `offload-process` | Processes an offloaded delivery or transcode job. Options: `--event-id` and `--event-created-at` (both required). The Deadline job submitted by the `DeadlineSubmitter` service runs it on a farm worker; it is not meant for direct use. |

## Services

### `DeadlineSubmitter`

Started on the [Services](../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **Batch delivery**, the addon version of the production bundle, and service **DeadlineSubmitter** (image `ynput/ayon-batchdelivery-deadline-submitter:<addon version>`). It:

- takes each request, reads the Deadline connection of the project from the Deadline addon settings, and submits a job of the Deadline plugin `Ayon` with the parameters of the [Deadline submitter](settings.md#deadline-submitter) settings;
- dispatches a job event that tracks the Deadline job.

The service needs network access to the Deadline web service. When requests are submitted but no job appears in Deadline, check the service state, its connection to the Deadline web service and its log.

## Server

### Endpoints

Under `/api/addons/batchdelivery/<version>`:

| Endpoint | What it does |
|---|---|
| `POST /request_offloaded_process` | Records a delivery or transcoding request as an event for the service. Called by the web actions, the ftrack action and the **Integrate Enroll Offloaded Transcode** plugin. |

The endpoint needs a signed-in user.

### Events

| Event | When | Used by |
|---|---|---|
| `ayon.batchdelivery.offload_process.request` | A web action, the ftrack action or a local publish requests a delivery or a transcoding. | The `DeadlineSubmitter` service, which enrolls it as `ayon.batchdelivery.offload_process.enroll`. |
| `ayon.batchdelivery.offload_process.job` | The service submitted the Deadline job. | Tracking the state of the farm job, in the [Event viewer](../../ayon/web-ui/event-viewer.md). |

## Settings

<SettingLocation uri="ayon+settings://batchdelivery" scope="studio project" />

The settings cover the transcoding and delivery presets, the publish plugins, the ftrack delivery action and the Deadline job parameters; all can be overridden per project. The delivery template and the Deadline connection are not addon settings. See the [settings page](settings.md).

## Related

- [Prepare deliveries](../../guides/production/deliver-the-work.md)
- [Deadline addon](../deadline/index.md)
- [Project anatomy](../../ayon/web-ui/project/anatomy.md)
- [Farm](../../pipeline/farm.md)
