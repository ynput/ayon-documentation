---
title: "Set up Photoshop"
sidebar_label: "Photoshop"
description: "How to set up Photoshop for AYON: add the Photoshop addon to the production bundle, set the Photoshop versions, choose the tasks that offer Photoshop and check the AYON extension in Photoshop."
icon: photoshop
guide_for: photoshop
---

# Set up Photoshop

To use Photoshop with AYON:

1. [Add the Photoshop addon to the production bundle](#add-the-photoshop-addon-to-the-production-bundle).
2. [Set the Photoshop versions in the Applications addon](#set-the-photoshop-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Photoshop](#choose-the-tasks-that-offer-photoshop) in the Applications Filters. By default, every task does.
4. [Check the AYON extension in Photoshop](#check-the-ayon-extension-in-photoshop). It's installed at launch.

## Add the Photoshop addon to the production bundle

Install the **Photoshop** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Photoshop versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/photoshop/variants" scope="studio" />

Photoshop versions are the variants of the [Photoshop entry](../../../reference/addons/applications/settings.md#photoshop) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2025, 2024 and 2023, with the default install path on Windows and macOS.

For each Photoshop version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Photoshop 2026:

1. Copy this variant:

   ```json title="Photoshop 2026 variant"
   {
     "name": "2026",
     "label": "2026",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Adobe\\Adobe Photoshop 2026\\Photoshop.exe"
       ],
       "linux": [],
       "darwin": [
         "/Applications/Adobe Photoshop 2026/Adobe Photoshop 2026.app"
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

The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Photoshop

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Photoshop variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Photoshop. Without a matching profile, Photoshop isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check the AYON extension in Photoshop

<SettingLocation uri="ayon+settings://photoshop" scope="studio project" />

The AYON tools in Photoshop open from a panel, which is an Adobe extension. When Photoshop is launched from AYON, a launch hook installs the extension for the user, and replaces it when the addon has another version.

To deploy the extension in another way, turn off **Install AYON Extension**. It's the file `extension.zxp` in the addon, see [the Photoshop settings](../../../reference/addons/photoshop/settings.md#general).

## Learn more

- [Photoshop addon](../../../reference/addons/photoshop/index.md): what it adds to Photoshop.
- [Photoshop addon settings](../../../reference/addons/photoshop/settings.md)
