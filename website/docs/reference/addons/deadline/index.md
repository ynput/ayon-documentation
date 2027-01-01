---
title: Deadline addon
icon: deadline
sidebar_label: Overview
description: "The AYON integration for the Deadline render farm manager: its requirements, the render and publish jobs it submits from each application, the job parameters in the Publisher, its publish plugins and validators, the Deadline repository plug-ins and the task environment on Workers, and its settings."
addon: deadline
addon_repo: ayon-deadline
addon_category: farm-managers
addon_version: 0.8.2
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">1.6.4", applications: ">=1.0.0"}
addon_compatible: {ftrack: ">=1.3.0", kitsu: ">=1.2.5"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-deadline/tree/0.8.2
  - https://github.com/ynput/ayon-deadline/releases
---

# Deadline addon

<AddonInfo />

The Deadline addon connects AYON to the AWS Thinkbox Deadline render farm manager, for studios that render on a Deadline farm. When an artist publishes an instance set to render on the farm, the addon submits a render job and a dependent AYON publish job to Deadline, and its Deadline repository plug-ins let the Workers run them in the task environment.

## Requirements

- A Deadline web service reachable from the artist workstations.
- The Deadline repository plug-ins: the addon's repository overlay, with the AYON executable, the AYON server URL and an API key set in its `AYON` plug-in; the `HuskStandalone` plug-in for Houdini USD renders; and Deadline's own `UnrealEngine5` plug-in for Unreal. See [Deadline repository plug-ins](#deadline-repository-plug-ins).
- The AYON launcher on every Deadline Worker, see [Render nodes](../../../guides/admin/set-up-ayon/workstations.md#set-up-render-nodes-for-ayon).
- Custom frame ranges need Core 1.10.0 or newer, see [Rendering only some frames](../../pipeline/farm.md#rendering-only-some-frames).

## Features

- **Farm rendering from the applications**: render and publish jobs from After Effects, Blender, CelAction, Cinema 4D, Fusion, Harmony, Houdini, 3ds Max, Maya, Nuke and Unreal, see [Submit plugins per application](#submit-plugins-per-application).
- **Job parameters in the Publisher**: pools, groups, priority and other job options per host and task, some exposed to the artist, see [Job parameters in the Publisher](#job-parameters-in-the-publisher).
- **Custom frames**: rendering only some frames, or re-rendering frames of the last version, see [Job parameters in the Publisher](#job-parameters-in-the-publisher).
- **Task environment on Workers**: each job gets the environment of its task from AYON, see [Deadline repository plug-ins](#deadline-repository-plug-ins).
- **Several Deadline servers**: named servers, one selected per project, with per-user credentials, see [What it connects](#what-it-connects).

## Deadline repository plug-ins

The Workers run AYON jobs through plug-ins in the Deadline repository. Some ship inside the addon, others come from outside it.

### Inside the addon
The folder `client/ayon_deadline/repository` of the addon is an overlay: its content is copied into the Deadline repository.

| File | What it is |
|---|---|
| `GlobalJobPreLoad.py` | Runs for every AYON job on the Worker. It reads the AYON executable from the `AYON` plug-in settings, asks it for the environment of the job's context and injects that environment into the render process, see below. |
| `Ayon` plug-in | Runs AYON on a Worker, used by the publish jobs. Its settings, in **Tools > Configure Plugins** of the Deadline Monitor, hold the AYON executable locations (one per operating system), the AYON server URL and the API key. |
| `CelAction` plug-in | Required for CelAction submissions. |
| `HarmonyAYON` plug-in | Required for Harmony submissions. |

When the Workers share an `AYON_SITE_ID`, one Worker extracts the environment of a job and the others reuse it from a cache file in an `.ayon_env_cache` folder next to the render output. The others wait for it up to 60 seconds, which the job environment variable `AYON_EXTRACT_ENVIRONMENT_TIMEOUT` can change, and then extract it for themselves; a problem with the cache never fails the job.

Some errors end the retries early:

- **The whole job fails** when the job or the `AYON` plug-in is misconfigured: no AYON executable path set, no server URL or API key, or missing bundle or context variables in the job.
- **The Worker is marked bad for the job**, so that other Workers take the task, when none of the configured AYON executables exists on it.

Other errors, such as a server timeout, requeue the task.

For jobs submitted with Perforce data, `GlobalJobPreLoad.py` syncs the Perforce workspace of the Worker to the changelist of the submission before the render. It needs the `p4` executable on the `PATH` of the task environment, and the workspace of the Worker set by the Perforce launch hook.

### Outside the addon

- **`HuskStandalone`**: needed for Houdini `usdrender` submissions. It comes from the [Husk Standalone Submitter](https://github.com/BigRoy/HuskStandaloneSubmitter), a separate project: copy it into the Deadline repository and set the path of `husk` in **Tools > Configure Plugin > HuskStandalone** in the Deadline Monitor.
- **`UnrealEngine5`**: Deadline's own plug-in, which Unreal jobs render with. The addon doesn't ship a copy of it; the Perforce sync of Unreal jobs runs in `GlobalJobPreLoad.py`. Perforce is optional: without it, the Worker renders the Unreal project as it is.

## Pipeline

How a farm publish works in general, with the render and publish jobs and the task environment, is described in [Farm](../../pipeline/farm.md#deadline).

### What it connects

- **Deadline web service**: the addon submits jobs and reads pools, groups, limit groups, Workers and job information through it. Several servers can be defined by name, and each project selects one. When no server is set in the settings, the addon disables itself.
- **Deadline repository overlay**: the folder `client/ayon_deadline/repository` of the addon, copied into the Deadline repository. It holds the custom plug-ins and the `GlobalJobPreLoad.py` script, see [Deadline repository plug-ins](#deadline-repository-plug-ins).
- **AYON server**: Workers authenticate against it with an API key set in the Deadline `AYON` plug-in. Additional servers can be listed there as `{server url}@{token}`.

### What it submits

A farm publish produces a render job and a publish job. The publish job depends on the render job and starts after it finishes.

- **Render job**: renders the scene, created by the submit plugin of the application, see [Submit plugins per application](#submit-plugins-per-application). Blender and Fusion submit one render job for all farm render instances of the scene, the other applications one per instance.
- **Nuke baking jobs**: render the review files that Nuke bakes, one job per file, after the render job. The publish job waits for them.
- **Publish job** (**Submit Image Publishing job to Deadline**): runs AYON on a Worker to publish the rendered files, from a JSON metadata file that lists the expected files. With Core 1.10.11 or newer and the `Ayon` plug-in of this version in the repository, the task shows the progress of the publish and the publish plugin that runs.
- **Houdini export job**: exports an intermediate render scene before the render job, when the Houdini export-and-render target is used. The job order is export, render, publish. A render that writes a single file, such as a USD file without a frame token, is exported in one task.
- **Houdini cache publish job** (**Submit cache jobs to Deadline**): publishes caches that were exported on the farm.
- **Tile jobs**: tile rendering from Maya, assembled by the configured tile assembler plugin, and from Houdini, for a USD Render ROP with **Tiled Render** on and the split export and render target. With **Render All Tiles and Stitch Final Image** on, one task renders and stitches all tiles of a frame; otherwise the tiles are separate farm tasks, and a stitch job per render product assembles them before the publish job.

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

Nuke renders with a single output file, such as a movie, are submitted as one task, whatever **Frames per Task** is. Cinema 4D always submits the full frame range of the instance, so custom frames have no effect there. Harmony always renders the published scene, unpacked into the work folder. 3ds Max renders a multi-camera submission from the work file instead of the published scene, and with frames to fix it renders only those frames and reuses the others from the last version. Unreal jobs render with Deadline's own `UnrealEngine5` plug-in in a single task. With the [Perforce addon](../perforce/index.md), an Unreal job carries the stream and changelist of the submission, and its tasks don't run concurrently on one Worker.

### What a publish does

How a publish runs is described in [Publishing](../../pipeline/publishing.md). For every host, the Deadline addon adds:

- **Collect**:
  - **Default Deadline Webservice** collects the web service URL of the server selected in the project settings; **Deadline Webservice from the Instance** takes it from the instance when a host sets one there.
  - **Collect Deadline User Credentials** collects the user name and password when the server requires authentication. Site settings override the studio default.
  - **Collect Deadline JobInfo** builds the Deadline job info from the matching profile and the values the artist set in the Publisher. It adds the `deadline` family and, for most instances, the family that triggers the publish job.
  - **Deadline Farm Environment Variables** passes `AYON_APP_NAME` and `PYBLISHPLUGINPATH` to the job; the tracker addons, such as ftrack and Kitsu, pass their own variables. **Add AYON Server URL to farm job**, off by default, passes `AYON_SERVER_URL`.
  - **Collect Environment File** marks the environment file extracted for the job to be deleted, and **Collect Scene Render Clean Up** collects temporary render files and folders (files whose name ends in `_tmp`, Blender `tmp` folders) for cleanup.
  - **Copy Last Version Files** copies frames of the previous version to fill gaps when the artist chose to reuse the last version.
- **Validate**: see [Validators](#validators).
- **Submit**: the submit plugin of the application creates the render job, and **Submit Image Publishing job to Deadline** the publish job, see [What it submits](#what-it-submits).

:::note ftrack and Kitsu on the farm
The ftrack and Kitsu addons pass their own credentials to farm jobs. A project that uses one of them needs ftrack 1.3.0 or Kitsu 1.2.5 or newer for its farm jobs.
:::

### Job parameters in the Publisher

The profiles in [Render Job Settings](settings.md#render-job-settings) supply the default job parameters. The **Exposed Overrides** list of the matching profile decides which of them the artist can change in the Publisher: **Department**, **Priority**, **Frames per Task**, **Group**, **Limit groups**, **Primary pool**, **Secondary pool**, **Machine List**, **Machine List is a Deny**, **Number of Concurrent Tasks**, **Publish Job State** and **Delay job** (format `dd:hh:mm:ss`). The group, pool, limit group and machine choices are read from the Deadline web service.

With Core 1.10.0 or newer, render instances offer custom frames. The Deadline addon uses them as the frame list of the job and can reuse frames of the last published version, see [Rendering only some frames](../../pipeline/farm.md#rendering-only-some-frames).

### Validators

The [shared validators](../core/pipeline.md#shared-validators) of the core addon run too. The Deadline addon adds:

- **Validate Deadline Web Service**: fails when the web service doesn't answer, or when authentication is required and the credentials are missing or refused.
- **Validate Deadline Pools**: fails when the primary or secondary pool doesn't exist on the Deadline server.
- **Validate Deadline JobInfo**: fails when the priority is outside 0 to 100, or custom frames lie outside the frame range of the instance.
- **Validate rendered files from Deadline**: fails when an expected file is missing after the render job. When the user changed the frame range in Deadline, the frame list of the finished job is used. It runs for `render` instances in the publish job, where the `deadline` target is active.
- **Validate Frame Token (USD Render)**: Houdini only. Fails for `usdrender` instances with custom frames when the output path has no frame token such as `$F4`. The repair action adds `$F4` to the `lopoutput` parameter.

## Settings

<SettingLocation uri="ayon+settings://deadline" scope="studio project" />

The settings cover the Deadline servers, the job parameters of the render and publish jobs, host-specific submission options and the validators. The server list is a studio setting, the server a project submits to can also be chosen per site, and the user credentials are site settings. See the [settings page](settings.md).

## Related

- [Farm](../../pipeline/farm.md)
- [Royal Render addon](../royal-render/index.md)
- [AWS Deadline Cloud addon](../deadline-cloud/index.md)
- The applications that submit through this addon have their own pages, for example the [Blender addon](../blender/index.md).
