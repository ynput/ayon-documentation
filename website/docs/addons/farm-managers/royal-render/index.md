---
title: Royal Render addon
icon: royal-render
sidebar_label: Overview
description: "The AYON integration for the Royal Render farm manager: its requirements and setup, the render, cache and publish jobs it creates from Maya and Nuke, its publish plugins and job attributes in the Publisher, the files it ships for RR_ROOT, and its settings."
addon: royalrender
addon_repo: ayon-royalrender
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
- The AYON launcher on the render nodes, with `AYON_EXECUTABLE`, `AYON_SERVER_URL` and `AYON_API_KEY` set in their environment, see [Render nodes](../../../ayon/workstation-setup.md#render-nodes).

## Features

- **Farm rendering from Maya and Nuke**: render jobs, Maya cache jobs and a publish job that waits for them, see [What it submits](#what-it-submits).
- **Job attributes in the Publisher**: priority, chunk size, concurrency and other options per instance, see [Job attributes in the Publisher](#job-attributes-in-the-publisher).
- **Reviews from rendered sequences**: reviews made in the publish job, see [Publish plugins](#publish-plugins).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Turn the addon on in [Enable addon](settings.md#enable-addon); it ships disabled.
3. Add the RR root folders per operating system to [Royal Render Root Paths](settings.md#royal-render-root-paths), and select the ones of each project in [Selected Royal Render Paths](settings.md#selected-royal-render-paths).
4. Copy the folder `client/ayon_royalrender/rr_root` of the addon into `RR_ROOT`.
5. Install the AYON launcher on the render nodes and set its environment variables, see [Requirements](#requirements).

## Pipeline

How a farm publish works in general is described in [Farm](../../../pipeline/farm.md#royal-render).

### What it connects

| Part | Role |
|---|---|
| Royal Render server | Jobs are submitted through the RR root path, chosen per operating system in the settings. |
| `RR_ROOT` overlay | The folder `client/ayon_royalrender/rr_root`, copied into `RR_ROOT`. It adds the AYON render application configs, install paths and scripts. |
| AYON launcher | Started on the render nodes to run the publish command. |

### What it submits

| Job | Created by | Content |
|---|---|---|
| Maya render job | `CreateMayaRoyalRenderJob` ("Create Maya Render job in RR") | Renders `renderlayer` instances. |
| Maya cache job | `CreateMayaCacheRoyalRenderJob` ("Create Maya Cache job in RR") | Exports `pointcache` instances on the farm. |
| Nuke render job | `CreateNukeRoyalRenderJob` ("Create Nuke Render job in RR") | Renders `render` and `prerender` instances. Optional. |
| Publish job | `CreatePublishRoyalRenderJob` ("Create publish job in RR") | Waits for the render jobs, then publishes the rendered files from a JSON metadata file. |

The submit plugin gives each job an ID and makes each job wait for the previous one.

### Publish plugins

| Plugin | What it does |
|---|---|
| RoyalRender Farm Environment Variables | Passes `AYON_APP_NAME` and `PYBLISHPLUGINPATH` to the jobs, and `AYON_USE_STAGING` when the launcher runs in staging mode. |
| Collect Royal Render path name from the Instance | For `render`, `prerender`, `renderlayer` and `pointcache` instances, sets the RR root: the first selected RR path that exists on this machine. |
| Create Maya Render job in RR, Create Maya Cache job in RR, Create Nuke Render job in RR | Create the render jobs listed above. |
| Create publish job in RR | Creates the publish job for `fusion`, `maya`, `nuke`, `celaction`, `aftereffects` and `harmony` instances. |
| Submit jobs to RoyalRender | Collects all jobs of the publish session, writes the submission XML and submits it. Fails when no RR root is known. |
| Collect Rendered Frames | Collects file sequences from the job folder or from the metadata JSON files named in `AYON_PUBLISH_DATA`, and can generate reviews, see [Publish plugins](settings.md#publish-plugins). Runs for the `rr_control` publish target. |

### Job attributes in the Publisher

The render job plugins give the artist these options.

| Attribute | Default | Description |
|---|---|---|
| Priority | 50 | Job priority. |
| Frames Per Task | 1 | Chunk size, 1 to 1000. |
| Concurrency | 1 | Concurrent tasks, 1 to 10. |
| Use GPU | On | Use the GPU for rendering. |
| Suspend publish | Off | Create the publish job suspended. |
| Use published workfile | On | Render the published workfile. |
| Cleanup temp renderfolder | On | Delete the temporary render folder afterwards. |

### Files for RR_ROOT

| Item | Purpose |
|---|---|
| `E05__Ayon__GenericJob.cfg` | Render application `Ayon` of type Generic. Runs the launcher with the job's environment but without the publish arguments. |
| `E05__Ayon__PublishJob.cfg` | Render application `Ayon` of type Execute. Runs `publish` headless with the targets `royalrender` and `farm`. |
| `E02__AYON_RemotePublish__global__inhouse.cfg` | In-house job for remote publishing from Maya. |
| `Ayon.cfg` | Default install paths of the launcher executable (`ayon_console` on Windows and Linux, `ayon` on macOS). |
| `ayon_inject_envvar.py` | Builds an environment file for a job from its metadata, because the environment list of RR is limited to 2000 characters. |
| `ayon_remote_publish.py` | Opens a Maya scene in standalone mode and publishes it. |

## Settings

<SettingLocation uri="ayon+settings://royalrender" scope="studio project" />

The settings turn the addon on, list the RR root paths per operating system and select those of a project, and set the review generation of the publish job. The root path list is a studio setting, and the addon reads its on switch from the studio settings only. See the [settings page](settings.md).

## Related

- [Farm](../../../pipeline/farm.md)
- [Deadline addon](../deadline/index.md)
