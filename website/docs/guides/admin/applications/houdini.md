---
title: "Set up Houdini"
sidebar_label: "Houdini"
description: "How to set up Houdini for AYON: add the Houdini addon to the production bundle, set the Houdini versions, choose the tasks that offer Houdini and render Houdini on Deadline."
icon: houdini
guide_for: houdini
---

# Set up Houdini

To use Houdini with AYON:

1. [Add the Houdini addon to the production bundle](#add-the-houdini-addon-to-the-production-bundle).
2. [Set the Houdini versions in the Applications addon](#set-the-houdini-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Houdini](#choose-the-tasks-that-offer-houdini) in the Applications Filters. By default, every task does.
4. [Render Houdini on Deadline](#render-houdini-on-deadline), if you use it.

## Add the Houdini addon to the production bundle

Install the **Houdini** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Houdini versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/houdini/variants" scope="studio" />

Houdini versions are the variants of the [Houdini entry](../../../reference/addons/applications/settings.md#houdini) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 20.5, 19.5, 19.0 and 18.5, each with the path of one build on Windows, Linux and macOS. The addon supports Houdini 19.5 and newer.

For each Houdini version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Houdini 21.0:

1. Copy this variant:

   ```json title="Houdini 21.0 variant"
   {
     "name": "21-0",
     "label": "21.0",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Side Effects Software\\Houdini 21.0.440\\bin\\houdini.exe"
       ],
       "linux": [
         "/opt/hfs21.0.440/bin/houdini"
       ],
       "darwin": [
         "/Applications/Houdini/Houdini21.0.440/Frameworks/Houdini.framework/Versions/Current/Resources/bin/houdini"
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

The paths contain the exact build, such as `21.0.440`, so the defaults rarely match. When the workstations have different builds of a version, add the path of each to the same list: AYON starts the first one that exists. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Houdini

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Houdini variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Houdini. Without a matching profile, Houdini isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Render Houdini on Deadline

AYON submits Houdini renders to Deadline's own plug-ins, with version 0.7.6 of the [Deadline addon](../../../reference/addons/deadline/index.md) or newer:

1. In the Deadline Monitor, open **Tools > Configure Plugins** and set the executables of the render nodes for `Houdini`, and for the plug-in of the renderer when renders are exported first, such as Mantra, Arnold or Redshift.
2. For USD renders, install the `HuskStandalone` plug-in, a [separate download](https://github.com/BigRoy/HuskStandaloneSubmitter), and set the path of `husk`.
3. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

## Learn more

- [Houdini addon](../../../reference/addons/houdini/index.md): what it adds to Houdini.
- [Houdini addon settings](../../../reference/addons/houdini/settings.md)
