---
title: "Set up 3ds Max"
sidebar_label: "3ds Max"
description: "How to set up 3ds Max for AYON: add the 3ds Max addon to the production bundle, set the 3ds Max versions, choose the tasks that offer 3ds Max and render 3ds Max on Deadline."
icon: 3dsmax
guide_for: 3dsmax
---

# Set up 3ds Max

To use 3ds Max with AYON:

1. [Add the 3ds Max addon to the production bundle](#add-the-3ds-max-addon-to-the-production-bundle).
2. [Set the 3ds Max versions in the Applications addon](#set-the-3ds-max-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer 3ds Max](#choose-the-tasks-that-offer-3ds-max) in the Applications Filters. By default, every task does.
4. [Render 3ds Max on Deadline](#render-3ds-max-on-deadline), if you use it.

## Add the 3ds Max addon to the production bundle

Install the **3ds Max** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the 3ds Max versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/adsk_3dsmax/variants" scope="studio" />

3ds Max versions are the variants of the [3ds Max entry](../../../reference/addons/applications/settings.md#3ds-max) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2024 and 2023, with the default install path on Windows.

For each 3ds Max version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example 3ds Max 2026:

1. Copy this variant:

   ```json title="3ds Max 2026 variant"
   {
     "name": "2026",
     "label": "2026",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Autodesk\\3ds Max 2026\\3dsmax.exe"
       ],
       "linux": [],
       "darwin": []
     },
     "arguments": {
       "windows": [],
       "linux": [],
       "darwin": []
     },
     "environment": "{\n    \"3DSMAX_VERSION\": \"2026\"\n}",
     "redirect_output": true
   }
   ```

2. Under **Variants**, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

`3DSMAX_VERSION` in the environment has to be the version of the variant. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer 3ds Max

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the 3ds Max variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use 3ds Max. Without a matching profile, 3ds Max isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Render 3ds Max on Deadline

AYON submits 3ds Max renders to Deadline's own `3dsmax` plug-in:

1. In the Deadline Monitor, open **Tools > Configure Plugins > 3dsmax** and set the 3ds Max executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

## Learn more

- [3ds Max addon](../../../reference/addons/3dsmax/index.md): what it adds to 3ds Max.
- [3ds Max addon settings](../../../reference/addons/3dsmax/settings.md)
