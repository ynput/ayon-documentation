---
title: "Set up Deadline"
sidebar_label: "Deadline"
description: "How to set up Thinkbox Deadline for AYON: the Deadline addon, the AYON launcher on the render nodes, the AYON plug-in in the Deadline repository, the web service address, the default job parameters, and what to check when a job fails."
icon: deadline
help_article: 5372986
guide_for: deadline
---

# Set up Deadline

To render on Deadline from AYON:

1. [Add the Deadline addon to the production bundle](#add-the-deadline-addon-to-the-production-bundle).
2. [Install the AYON launcher on the Deadline render nodes](#install-the-ayon-launcher-on-the-deadline-render-nodes). They publish the rendered frames with it.
3. [Copy the AYON plug-ins into the Deadline repository](#copy-the-ayon-plug-ins-into-the-deadline-repository), and again when an addon update changes them.
4. [Configure the AYON plug-in in the Deadline Monitor](#configure-the-ayon-plug-in-in-the-deadline-monitor): the launcher, the AYON server and an API key.
5. [Set the address of the Deadline web service in AYON](#set-the-address-of-the-deadline-web-service-in-ayon).
6. [Configure the Deadline plug-ins of the applications](#configure-the-deadline-plug-ins-of-the-applications) that the farm renders.
7. [Set the default job parameters for Deadline](#set-the-default-job-parameters-for-deadline): pools, groups and priority. The defaults work for a first test.

## Add the Deadline addon to the production bundle

Install the **Deadline** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Install the AYON launcher on the Deadline render nodes

A farm publish from AYON makes two jobs: the render, and a publish job that registers the frames in AYON. The publish job runs the AYON launcher, so it has to be installed on every render node, with access to the project storage. See [Render nodes](../set-up-ayon/workstations.md#set-up-render-nodes-for-ayon).

On a large farm, give all render nodes the same `AYON_SITE_ID`, see [Share one site ID across render nodes](../set-up-ayon/workstations.md#share-one-ayon-site-id-across-render-nodes).

## Copy the AYON plug-ins into the Deadline repository

Copy the content of the folder `ayon_deadline/repository` of the addon into the Deadline repository. On a workstation with AYON, the addon is in the addons folder of the launcher, on Windows:

```text
%LOCALAPPDATA%\Ynput\AYON\addons\deadline_<version>\ayon_deadline\repository
```

It holds `GlobalJobPreLoad.py`, which gives each job the environment of its task, and the plug-ins `Ayon`, `CelAction` and `HarmonyAYON`. If the repository already has a `GlobalJobPreLoad.py` of the studio, merge the two instead of replacing yours.

Updating the addon in the bundle doesn't update these files. Copy them again when they have changed. What each file does is in [Deadline repository plug-ins](../../../reference/addons/deadline/index.md#deadline-repository-plug-ins).

## Configure the AYON plug-in in the Deadline Monitor

In the Deadline Monitor, turn on **Super User Mode**, open **Tools > Configure Plugins** and choose **Ayon**:

![The AYON plugin in Deadline](assets/deadline/deadline-02.webp)

- **AYON Executable**: the path of the launcher on the render nodes, one line for each path. On Windows, use `ayon_console.exe` rather than `ayon.exe`, which has no console output for the job log. On Linux and macOS, it's `ayon`.
- **AYON Server Url**: the address of the AYON server, as the render nodes reach it.
- **AYON API key**: the key of a [service user](../service-users-and-secrets.md).
- **Additional AYON Servers**: only when more than one AYON server uses this Deadline, one line for each, as `<server url>@<API key>`.

## Set the address of the Deadline web service in AYON

<SettingLocation uri="ayon+settings://deadline/deadline_urls" scope="studio" />

AYON submits jobs through the Deadline web service, so it has to run and be reachable from the workstations. Set its address in **Url** of the entry `default`, for example `http://deadline:8082`. To test it, open the address in a browser on a workstation.

- **The web service needs a password**: turn on **Require authentication**, and set **Default user name** and **Default password**. Artists can use their own instead, in the [site settings](../../../reference/addons/deadline/settings.md#site-settings).
- **More than one Deadline**: add an entry for each, and choose the one of a project in its project settings, under [Selected Deadline server name](../../../reference/addons/deadline/settings.md#selected-deadline-server-name).

## Configure the Deadline plug-ins of the applications

The render job uses the Deadline plug-in of the application. In the Deadline Monitor, open **Tools > Configure Plugins** and set the executables of the render nodes for each application you use:

| Applications | Deadline plug-in |
|---|---|
| After Effects, Blender, Cinema 4D, Fusion, 3ds Max, Maya, Nuke, Houdini | Deadline's own |
| Unreal Engine | Deadline's own `UnrealEngine5` |
| CelAction, Harmony | `CelAction` and `HarmonyAYON`, copied from the addon |
| Houdini USD renders | `HuskStandalone`, a [separate download](https://github.com/BigRoy/HuskStandaloneSubmitter) |

## Set the default job parameters for Deadline

<SettingLocation uri="ayon+settings://deadline/publish/CollectJobInfo" scope="studio project" />

Profiles set the priority, pools, group and frames per task of the render jobs, by application and task type. Add a profile for the applications that need other values, for example a Houdini profile with the group of the machines that have Houdini.

**Exposed Overrides** lists what artists can change in the Publisher. The parameters are described in [Render Job Settings](../../../reference/addons/deadline/settings.md#render-job-settings). The publish job has its own priority, group and pool, in [Publish Job Settings](../../../reference/addons/deadline/settings.md#publish-job-settings).

## Test Deadline with a small render

Publish a few frames from one application with the farm as the render target. Deadline shows two jobs, the render and the publish job, and when both are done, the new version is in AYON.

## When a Deadline job fails

| What you see | What to check |
|---|---|
| The publish fails before a job is in Deadline | Whether the workstation reaches the web service. |
| *AYON executable was not found* | The launcher on that render node, and **AYON Executable** in the `Ayon` plug-in. |
| *Invalid API key* | **AYON API key** in the `Ayon` plug-in. With Deadline's secrets management, the render node also needs access to the secret. |
| The render is done, but there is no version in AYON | The log of the publish job. |
| The jobs stay queued | Whether a Worker belongs to the group and pool of the job. |
| *FFmpeg 'ffmpeg' tool not found or failed to run* | The settings of the [3rd party binaries addon](../../../reference/addons/3rd-party-binaries/index.md). |

## Learn more

- [Deadline addon](../../../reference/addons/deadline/index.md): what it submits, from which applications.
- [Deadline addon settings](../../../reference/addons/deadline/settings.md)
- [Rendering on the farm](../../artists/addons/deadline.md): the guide for artists.
