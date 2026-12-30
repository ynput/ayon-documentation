---
title: Royal Render addon
icon: royal-render
sidebar_label: Overview
description: "The AYON integration for the Royal Render farm manager: its requirements and setup, the render, cache and publish jobs it creates from Maya and Nuke, what a publish does, the job attributes in the Publisher, the files it ships for RR_ROOT, and its settings."
addon: royalrender
addon_repo: ayon-royalrender
addon_category: farm-managers
addon_version: 0.4.1
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">1.6.4", applications: ">=1.0.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-royalrender/tree/0.4.1
  - https://github.com/ynput/ayon-royalrender/releases
---

# Royal Render addon

<AddonInfo />

The Royal Render addon connects AYON to the Royal Render (RR) render farm manager, for studios that render on an RR farm. For instances set to render on the farm, it creates render and publish jobs, writes an RR submission file and sends it to the RR server, and it ships the job configuration and scripts that are copied into the studio's `RR_ROOT`.

## Requirements

- A Royal Render installation whose `RR_ROOT` contains the files of the addon's `rr_root` folder, see [Files for RR_ROOT](#files-for-rr_root).
- The AYON launcher on the render nodes, with `AYON_EXECUTABLE`, `AYON_SERVER_URL` and `AYON_API_KEY` set in their environment, see [Render nodes](../../../guides/admin/set-up-ayon/workstations.md#render-nodes).

## Features

- **Farm rendering from Maya and Nuke**: render jobs, Maya cache jobs and a publish job that waits for them, see [What it submits](#what-it-submits).
- **Job attributes in the Publisher**: priority, chunk size, concurrency and other options per instance, see [Job attributes in the Publisher](#job-attributes-in-the-publisher).
- **Reviews from rendered sequences**: reviews made in the publish job, see [What a publish does](#what-a-publish-does).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../server/bundles.md#adding-an-addon-to-production).
2. Turn the addon on in [Enable addon](settings.md#enable-addon); it ships disabled.
3. Add the RR root folders per operating system to [Royal Render Root Paths](settings.md#royal-render-root-paths), and select the ones of each project in [Selected Royal Render Paths](settings.md#selected-royal-render-paths).
4. Copy the folder `client/ayon_royalrender/rr_root` of the addon into `RR_ROOT`.
5. Install the AYON launcher on the render nodes and set its environment variables, see [Requirements](#requirements).

## Files for RR_ROOT

The Royal Render render nodes run AYON jobs through files in `RR_ROOT`, the studio-wide Royal Render installation. They ship inside the addon, in the folder `client/ayon_royalrender/rr_root`, which is an overlay: its content is copied into `RR_ROOT`.

| File | What it is |
|---|---|
| `E05__Ayon__GenericJob.cfg` | Render application `Ayon` of type Generic. Runs the launcher with the job's environment but without the publish arguments. |
| `E05__Ayon__PublishJob.cfg` | Render application `Ayon` of type Execute. Runs `publish` headless with the targets `royalrender` and `farm`. |
| `E02__AYON_RemotePublish__global__inhouse.cfg` | In-house job for remote publishing from Maya. |
| `Ayon.cfg` | Default install paths of the launcher executable (`ayon_console` on Windows and Linux, `ayon` on macOS). |
| `ayon_inject_envvar.py` | Builds an environment file for a job from its metadata, because the environment list of RR is limited to 2000 characters. |
| `ayon_remote_publish.py` | Opens a Maya scene in standalone mode and publishes it. |

## Pipeline

How a farm publish works in general is described in [Farm](../../pipeline/farm.md#royal-render).

### What it connects

- **Royal Render server**: jobs are submitted through the RR root path, chosen per operating system in the settings.
- **`RR_ROOT` overlay**: the folder `client/ayon_royalrender/rr_root` of the addon, copied into `RR_ROOT`. It adds the AYON render application configs, install paths and scripts, see [Files for RR_ROOT](#files-for-rr_root).
- **AYON launcher**: started on the render nodes to run the publish command.

### What it submits

- **Maya render job** (**Create Maya Render job in RR**): renders `renderlayer` instances.
- **Maya cache job** (**Create Maya Cache job in RR**): exports `pointcache` instances on the farm.
- **Nuke render job** (**Create Nuke Render job in RR**, optional): renders `render` and `prerender` instances.
- **Publish job** (**Create publish job in RR**): waits for the render jobs, then publishes the rendered files from a JSON metadata file. It is created for instances from Fusion, Maya, Nuke, CelAction, After Effects and Harmony.

Each job gets an ID and waits for the previous one.

### What a publish does

- **Collect**: **RoyalRender Farm Environment Variables** passes `AYON_APP_NAME` and `PYBLISHPLUGINPATH` to the jobs, and `AYON_USE_STAGING` when the launcher runs in staging mode. **Collect Royal Render path name from the Instance** sets the RR root of `render`, `prerender`, `renderlayer` and `pointcache` instances: the first selected RR path that exists on the machine.
- **Submit**: the job plugins create the jobs listed in [What it submits](#what-it-submits). **Submit jobs to RoyalRender** collects all jobs of the publish session, writes the submission XML and submits it; it fails when no RR root is known.
- **On the farm**: the publish job runs with the `rr_control` target. **Collect Rendered Frames** collects the file sequences from the job folder, or from the metadata JSON files named in `AYON_PUBLISH_DATA`, and can generate reviews from them, see [Publish plugins](settings.md#publish-plugins).

### Job attributes in the Publisher

The render job plugins add these options to the instances in the [Publisher](../../pipeline/publisher.md):

- **Priority** (50): the job priority.
- **Frames Per Task** (1): the chunk size, 1 to 1000.
- **Concurrency** (1): concurrent tasks, 1 to 10.
- **Use GPU** (on): renders on the GPU.
- **Suspend publish** (off): creates the publish job suspended.
- **Use published workfile** (on): renders the published workfile.
- **Cleanup temp renderfolder** (on): deletes the temporary render folder afterwards.

## Settings

<SettingLocation uri="ayon+settings://royalrender" scope="studio project" />

The settings turn the addon on, list the RR root paths per operating system and select those of a project, and set the review generation of the publish job. The root path list is a studio setting, and the addon reads its on switch from the studio settings only. See the [settings page](settings.md).

## Related

- [Farm](../../pipeline/farm.md)
- [Deadline addon](../deadline/index.md)
