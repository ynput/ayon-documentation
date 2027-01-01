---
title: "Set up SpeedTree"
sidebar_label: "SpeedTree"
description: "How to set up SpeedTree for AYON: add the SpeedTree addon to the production bundle, set the SpeedTree versions, choose the tasks that offer SpeedTree and set the folder of the SpeedTree Pipeline SDK."
icon: speedtree
guide_for: speedtree
---

# Set up SpeedTree

To use SpeedTree with AYON:

1. [Add the SpeedTree addon to the production bundle](#add-the-speedtree-addon-to-the-production-bundle).
2. [Set the SpeedTree versions in the Applications addon](#set-the-speedtree-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer SpeedTree](#choose-the-tasks-that-offer-speedtree) in the Applications Filters. By default, every task does.
4. [Set the folder of the SpeedTree Pipeline SDK](#set-the-folder-of-the-speedtree-pipeline-sdk). The default is only a placeholder.

## Add the SpeedTree addon to the production bundle

The **SpeedTree** addon isn't in the Market yet. When its version is on the server, set it in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the SpeedTree versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/speedtree/variants" scope="studio" />

SpeedTree versions are the variants of the [SpeedTree entry](../../../reference/addons/applications/settings.md#speedtree) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default is 10.0, with the default install path on Windows.

For each SpeedTree version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example SpeedTree 10.1:

1. Copy this variant:

   ```json title="SpeedTree 10.1 variant"
   {
     "name": "10-1",
     "label": "10.1",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\SpeedTree\\SpeedTree Modeler v10.1.0\\win64\\SpeedTree_Modeler.exe"
       ],
       "linux": [],
       "darwin": []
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

The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer SpeedTree

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the SpeedTree variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use SpeedTree. Without a matching profile, SpeedTree isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Set the folder of the SpeedTree Pipeline SDK

<SettingLocation uri="ayon+settings://speedtree/sdk_directory" scope="studio project" />

The addon needs the SpeedTree Pipeline SDK 10, which SpeedTree no longer offers. Set **Pipeline SDK directory** to the folder of its Python bindings that contains `speedtree`, `bindings/python/python3.<N>` in the SDK. The AYON launcher loads the bindings, so take the ones for its Python, which is 3.11 in launcher 1.7. The workstations have to reach it: a launch hook copies the bindings from there into the addon. See [General](../../../reference/addons/speedtree/settings.md#general).

## Learn more

- [SpeedTree addon](../../../reference/addons/speedtree/index.md): what it adds to SpeedTree.
- [SpeedTree addon settings](../../../reference/addons/speedtree/settings.md)
