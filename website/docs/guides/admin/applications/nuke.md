---
title: "Set up Nuke"
sidebar_label: "Nuke"
description: "How to set up Nuke for AYON: add the Nuke addon to the production bundle, set the Nuke versions, choose the tasks that offer Nuke and render Nuke on Deadline."
icon: nuke
guide_for: nuke
---

# Set up Nuke

To use Nuke with AYON:

1. [Add the Nuke addon to the production bundle](#add-the-nuke-addon-to-the-production-bundle).
2. [Set the Nuke versions in the Applications addon](#set-the-nuke-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Nuke](#choose-the-tasks-that-offer-nuke) in the Applications Filters. By default, every task does.
4. [Render Nuke on Deadline](#render-nuke-on-deadline), if you use it.

## Add the Nuke addon to the production bundle

Install the **Nuke** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). It supports Nuke 14.0 and newer with a commercial license, and NukeX and Nuke Assist.

## Set the Nuke versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/nuke/variants" scope="studio" />

Nuke versions are the variants of the [Nuke entry](../../../reference/addons/applications/settings.md#nuke) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 17.0, 16.0, 15.0, 14.0 and 13.2, with the default install paths on Windows, Linux and macOS.

For each Nuke version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Nuke 17.1:

1. Copy this variant:

   ```json title="Nuke 17.1 variant"
   {
     "name": "17-1",
     "label": "17.1",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Nuke17.1v1\\Nuke17.1.exe"
       ],
       "linux": [
         "/usr/local/Nuke17.1v1/Nuke17.1"
       ],
       "darwin": [
         "/Applications/Nuke17.1v1/Nuke17.1v1.app"
       ]
     },
     "arguments": {
       "windows": [],
       "linux": [],
       "darwin": []
     },
     "environment": "{}",
     "redirect_output": true
   }
   ```

2. Under **Variants**, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

The paths contain the exact release, such as `17.1v1`. When the workstations have different releases of a version, add the path of each to the same list: AYON starts the first one that exists.

NukeX and Nuke Assist have their own entries, [Nuke X](../../../reference/addons/applications/settings.md#nuke-x) and [Nuke Assist](../../../reference/addons/applications/settings.md#nuke-assist). Their variants start Nuke with the argument `--nukex` or `--nukeassist` on Windows and Linux. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Nuke

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Nuke variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Nuke. Without a matching profile, Nuke isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Render Nuke on Deadline

AYON submits Nuke renders to Deadline's own `Nuke` plug-in:

1. In the Deadline Monitor, open **Tools > Configure Plugins > Nuke** and set the Nuke executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

Royal Render works too, see [Set up Royal Render](../addons/royal-render.md).

## Learn more

- [Nuke addon](../../../reference/addons/nuke/index.md): what it adds to Nuke.
- [Nuke addon settings](../../../reference/addons/nuke/settings.md)
