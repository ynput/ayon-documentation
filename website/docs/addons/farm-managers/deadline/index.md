---
title: Deadline addon
icon: deadline
sidebar_label: Overview
description: "The AYON integration for the Deadline render farm manager: its requirements and setup, the render and publish jobs it submits from each application, the job parameters in the Publisher, its publish plugins and validators, the Deadline repository plug-ins and the task environment on Workers, and its settings."
addon: deadline
addon_repo: ayon-deadline
addon_version: 0.8.0
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">1.6.4", applications: ">=1.0.0"}
addon_compatible: {ftrack: ">=1.3.0", kitsu: ">=1.2.5"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-deadline/tree/0.8.0
  - https://github.com/ynput/ayon-deadline/releases
---

# Deadline addon

<AddonInfo />

The Deadline addon connects AYON to the AWS Thinkbox Deadline render farm manager, for studios that render on a Deadline farm. When an artist publishes an instance set to render on the farm, the addon submits a render job and a dependent AYON publish job to Deadline, and its Deadline repository plug-ins let the Workers run them in the task environment.

## Requirements

- A Deadline web service reachable from the artist workstations, and a Deadline repository with the addon's repository overlay, see [Deadline repository plug-ins](#deadline-repository-plug-ins).
- The AYON launcher on every Deadline Worker, with its executable, the AYON server URL and an API key set in the Deadline `AYON` plug-in, see [Render nodes](../../../ayon/workstation-setup.md#render-nodes).
- Custom frame ranges need Core 1.10.0 or newer, see [Rendering only some frames](../../../pipeline/farm.md#rendering-only-some-frames).
- Houdini `usdrender` submissions need the Husk Standalone Deadline plug-in, a separate project that is not part of this addon.
- The ftrack and Kitsu addons, when used, need ftrack 1.3.0 or Kitsu 1.2.5 or newer, which pass their own credentials to farm jobs.

## Features

- **Farm rendering from the applications**: render and publish jobs from After Effects, Blender, CelAction, Cinema 4D, Fusion, Harmony, Houdini, 3ds Max, Maya, Nuke and Unreal, see [Submit plugins per application](#submit-plugins-per-application).
- **Job parameters in the Publisher**: pools, groups, priority and other job options per host and task, some exposed to the artist, see [Job parameters in the Publisher](#job-parameters-in-the-publisher).
- **Custom frames**: rendering only some frames, or re-rendering frames of the last version, see [Job parameters in the Publisher](#job-parameters-in-the-publisher).
- **Task environment on Workers**: each job gets the environment of its task from AYON, see [Deadline repository plug-ins](#deadline-repository-plug-ins).
- **Several Deadline servers**: named servers, one selected per project, with per-user credentials, see [What it connects](#what-it-connects).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Add the Deadline web service URL to [System Deadline Webservice Info](settings.md#system-deadline-webservice-info), and select the server of each project in [Selected Deadline server name](settings.md#selected-deadline-server-name).
3. Copy the folder `client/ayon_deadline/repository` of the addon into the Deadline repository, and set the AYON executable, server URL and API key in the `AYON` plug-in configuration in the Deadline Monitor.
4. Install the AYON launcher on the Workers, see [Render nodes](../../../ayon/workstation-setup.md#render-nodes).
5. When the Deadline web service needs authentication, turn on **Require authentication** for the server and have users enter their credentials in the [site settings](settings.md#site-settings).
6. Set the default job parameters in the [Render Job Settings](settings.md#render-job-settings).

## Pipeline

How a farm publish works in general, with the render and publish jobs and the task environment, is described in [Farm](../../../pipeline/farm.md#deadline).

### What it connects

| Part | Role |
|---|---|
| Deadline web service | The addon submits jobs and reads pools, groups, limit groups, Workers and job information through it. Several servers can be defined by name, and each project selects one. When no server is set in the settings, the addon disables itself. |
| Deadline repository overlay | The folder `client/ayon_deadline/repository` of the addon, copied into the Deadline repository. It holds the custom plug-ins and the `GlobalJobPreLoad.py` script. |
| AYON server | Workers authenticate against it with an API key set in the Deadline `AYON` plug-in. Additional servers can be listed there as `{server url}@{token}`. |

### What it submits

A farm publish produces a render job and a publish job. The publish job depends on the render job and starts after it finishes.

| Job | Created by | Content |
|---|---|---|
| Render job | The submit plugin of the application (see below) | Renders the scene. |
| Publish job | `ProcessSubmittedJobOnFarm` ("Submit Image Publishing job to Deadline") | Runs AYON on a Worker to publish the rendered files, from a JSON metadata file that lists the expected files. |
| Houdini export job | `HoudiniSubmitDeadline` | Exports an intermediate render scene before the render job, when the Houdini export-and-render target is used. The job order is export, render, publish. A render that writes a single file, such as a USD file without a frame token, is exported in one task. |
| Houdini cache publish job | `ProcessSubmittedCacheJobOnFarm` ("Submit cache jobs to Deadline") | Publishes caches that were exported on the farm. |
| Tile jobs | `MayaSubmitDeadline` | Tile rendering from Maya, assembled by the configured tile assembler plugin. |

Jobs of different instances don't depend on each other when published from AYON. Dependencies between, for example, a Houdini cache and a render job have to be set in Deadline.

### Submit plugins per application

The submit plugins of the supported applications are part of the Deadline addon, not of the application addons.

| Application | Plugin label | Instance families |
|---|---|---|
| After Effects | Submit AE to Deadline | `render.farm` |
| Blender | Submit Render to Deadline | `render` |
| CelAction | Submit CelAction to Deadline | `render.farm` |
| Cinema 4D | Submit Render to Deadline | `render` |
| Fusion | Submit Fusion to Deadline | `render`, `image` |
| Harmony | Submit to Deadline | `render.farm` |
| Houdini | Submit Render to Deadline | `redshift_rop`, `arnold_rop`, `mantra_rop`, `karma_rop`, `vray_rop` |
| Houdini | Submit Render to Deadline (USD) | `usdrender` |
| Houdini | Submit Scene to Deadline | `publish.hou` (publishes the scene on the farm) |
| 3ds Max | Submit Render to Deadline | `maxrender` |
| Maya | Submit Render to Deadline | `renderlayer` |
| Maya | Submit Scene to Deadline (Maya) | `remote_publish_on_farm` (publishes the scene on the farm) |
| Nuke | Submit Nuke to Deadline | `render`, `prerender` |
| Unreal | Submit Unreal to Deadline | `render.farm` |

3ds Max renders a multi-camera submission from the work file instead of the published scene. Unreal jobs render with Deadline's own `UnrealEngine5` plug-in in a single task. With the [Perforce addon](../../pipeline-features/perforce/index.md), an Unreal job carries the stream and changelist of the submission, and its tasks don't run concurrently on one Worker.

### Collectors and other publish plugins

These plugins run for every host.

| Plugin | What it does |
|---|---|
| Default Deadline Webservice | Collects the web service URL of the server selected in the project settings. |
| Deadline Webservice from the Instance | Takes the URL from the instance when a host sets one there. |
| Collect Deadline User Credentials | Collects the user name and password when the server requires authentication. Site settings override the studio default. |
| Collect Deadline JobInfo | Builds the Deadline job info from the matching profile and the values the artist set in the Publisher. Adds the `deadline` family and, for most instances, the family that triggers the publish job. |
| Deadline Farm Environment Variables | Passes `AYON_APP_NAME` and `PYBLISHPLUGINPATH` to the job. The tracker addons, such as ftrack and Kitsu, pass their own variables. |
| Add AYON Server URL to farm job | Passes `AYON_SERVER_URL` to the job. Off by default. |
| Collect Environment File | Marks the environment file that was extracted for the job to be deleted. |
| Collect Scene Render Clean Up | Collects temporary render files and folders (files whose name ends in `_tmp`, Blender `tmp` folders) for cleanup. |
| Copy Last Version Files | Copies frames of the previous version to fill gaps when the artist chose to reuse the last version. |

### Job parameters in the Publisher

The profiles in [Render Job Settings](settings.md#render-job-settings) supply the default job parameters. The **Exposed Overrides** list of the matching profile decides which of them the artist can change in the Publisher.

| Override | Notes |
|---|---|
| Department, Priority, Frames per Task, Group, Limit groups, Primary pool, Secondary pool, Machine List, Machine List is a Deny, Number of Concurrent Tasks, Publish Job State | Group, pool, limit group and machine choices are read from the Deadline web service. |
| Delay job | Format `dd:hh:mm:ss`. |

With Core 1.10.0 or newer, render instances offer custom frames. The Deadline addon uses them as the frame list of the job and can reuse frames of the last published version, see [Rendering only some frames](../../../pipeline/farm.md#rendering-only-some-frames). **Validate Deadline JobInfo** rejects custom frames outside the frame range of the instance.

### Validators

The [shared validators](../../essentials/core/pipeline.md#shared-validators) of the core addon run too. The Deadline addon adds:

| Validator | What it checks |
|---|---|
| Validate Deadline Web Service | The web service answers, and credentials are set and accepted when authentication is required. |
| Validate Deadline Pools | The primary and secondary pools exist on the Deadline server. |
| Validate Deadline JobInfo | The priority is between 0 and 100, and custom frames lie inside the instance frame range. |
| Validate rendered files from Deadline | All expected files exist after the render job. When the user changed the frame range in Deadline, the frame list of the finished job is used. Runs for `render` instances when the `deadline` target is active, which is the case in the publish job. |
| Validate Frame Token (USD Render) | Houdini only. For `usdrender` instances with custom frames, the output path needs a frame token such as `$F4`. A repair action adds `$F4` to the `lopoutput` parameter. |

### Deadline repository plug-ins

| Item | Purpose |
|---|---|
| `GlobalJobPreLoad.py` | Runs for every AYON job on the Worker. It reads the AYON executable from the `AYON` plug-in settings, asks it for the environment of the job's context and injects that environment into the render process, see below. |
| `Ayon` plug-in | Runs AYON on a Worker, used by the publish jobs. Its settings hold the AYON executable locations (one per operating system), the AYON server URL and the API key. |
| `CelAction` plug-in | Required for CelAction submissions. |
| `HarmonyAYON` plug-in | Required for Harmony submissions. |

When the Workers share an `AYON_SITE_ID`, one Worker extracts the environment of a job and the others reuse it from a cache file in an `.ayon_env_cache` folder next to the render output. The others wait for it up to 60 seconds, which the job environment variable `AYON_EXTRACT_ENVIRONMENT_TIMEOUT` can change, and then extract it for themselves; a problem with the cache never fails the job.

For jobs submitted with Perforce data, `GlobalJobPreLoad.py` syncs the Perforce workspace of the Worker to the changelist of the submission before the render. It needs the `p4` executable on the `PATH` of the task environment, and the workspace of the Worker set by the Perforce launch hook.

## Settings

<SettingLocation uri="ayon+settings://deadline" scope="studio project" />

The settings cover the Deadline servers, the job parameters of the render and publish jobs, host-specific submission options and the validators. The server list is a studio setting, the server a project submits to can also be chosen per site, and the user credentials are site settings. See the [settings page](settings.md).

## Related

- [Farm](../../../pipeline/farm.md)
- [Royal Render addon](../royal-render/index.md)
- [AWS Deadline Cloud addon](../deadline-cloud/index.md)
- The applications that submit through this addon have their own pages, for example the [Blender addon](../../3d-applications/blender/index.md).
