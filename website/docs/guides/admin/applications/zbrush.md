---
title: "Set up ZBrush"
sidebar_label: "ZBrush"
description: "How to set up ZBrush for AYON: add the ZBrush addon to the production bundle, set the ZBrush versions and choose the tasks that offer ZBrush."
icon: zbrush
guide_for: zbrush
---

# Set up ZBrush

To use ZBrush with AYON:

1. [Add the ZBrush addon to the production bundle](#add-the-zbrush-addon-to-the-production-bundle).
2. [Set the ZBrush versions in the Applications addon](#set-the-zbrush-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer ZBrush](#choose-the-tasks-that-offer-zbrush) in the Applications Filters. By default, every task does.

## Add the ZBrush addon to the production bundle

Install the **ZBrush** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the ZBrush versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/zbrush/variants" scope="studio" />

ZBrush versions are the variants of the [ZBrush entry](../../../reference/addons/applications/settings.md#zbrush) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default is 2024, with the default install path on Windows.

For each ZBrush version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example ZBrush 2025:

1. Copy this variant:

   ```json title="ZBrush 2025 variant"
   {
     "name": "2025",
     "label": "2025",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Maxon ZBrush 2025\\ZBrush.exe"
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

## Choose the tasks that offer ZBrush

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the ZBrush variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use ZBrush. Without a matching profile, ZBrush isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Learn more

- [ZBrush addon](../../../reference/addons/zbrush/index.md): what it adds to ZBrush.
- [ZBrush addon settings](../../../reference/addons/zbrush/settings.md)
