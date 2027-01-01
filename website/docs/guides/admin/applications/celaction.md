---
title: "Set up CelAction"
sidebar_label: "CelAction"
description: "How to set up CelAction for AYON: add the CelAction addon to the production bundle, set the CelAction executable, choose the tasks that offer CelAction, add a publish window and render CelAction on Deadline."
icon: celaction
guide_for: celaction
---

# Set up CelAction

To use CelAction with AYON:

1. [Add the CelAction addon to the production bundle](#add-the-celaction-addon-to-the-production-bundle).
2. [Set the CelAction executable in the Applications addon](#set-the-celaction-executable-in-the-applications-addon). There is no default path.
3. [Choose the tasks that offer CelAction](#choose-the-tasks-that-offer-celaction) in the Applications Filters. By default, every task does.
4. [Add a publish window for CelAction](#add-a-publish-window-for-celaction). Without one, nothing can be submitted.
5. [Render CelAction on Deadline](#render-celaction-on-deadline).

## Add the CelAction addon to the production bundle

Install the **CelAction** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the CelAction executable in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/celaction/variants" scope="studio" />

The [CelAction entry](../../../reference/addons/applications/settings.md#celaction-2d) in the settings of the Applications addon has one variant, `local`. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. There is no default path: set the executable for Windows, the only platform that CelAction runs on.

## Choose the tasks that offer CelAction

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the CelAction variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use CelAction. Without a matching profile, CelAction isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Add a publish window for CelAction

The submit command of CelAction opens a Pyblish GUI, which is no longer part of AYON. Without it, submitting stops with the error **No Pyblish GUI found**. To use it, make a Pyblish GUI module available to the Python of the AYON launcher, and set its name in the environment variable `PYBLISH_GUI`. See [Publishing](../../../reference/addons/celaction/pipeline.md#publishing).

## Render CelAction on Deadline

CelAction always renders on the farm. AYON submits the renders to its own Deadline plug-in, `CelAction`:

1. Copy the plug-ins of the Deadline addon into the Deadline repository, see [Set up Deadline](../addons/deadline.md#copy-the-ayon-plug-ins-into-the-deadline-repository).
2. In the Deadline Monitor, open **Tools > Configure Plugins > CelAction** and set the CelAction executables of the render nodes.

## Learn more

- [CelAction addon](../../../reference/addons/celaction/index.md): what it adds to CelAction.
- [CelAction addon settings](../../../reference/addons/celaction/settings.md)
