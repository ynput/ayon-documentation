---
title: "Set up Premiere Pro"
sidebar_label: "Premiere Pro"
description: "How to set up Premiere Pro for AYON: add the Premiere Pro addon to the production bundle, set the Premiere Pro versions, choose the tasks that offer Premiere Pro and check the AYON extension in Premiere Pro."
icon: premiere-pro
guide_for: premiere-pro
---

# Set up Premiere Pro

To use Premiere Pro with AYON:

1. [Add the Premiere Pro addon to the production bundle](#add-the-premiere-pro-addon-to-the-production-bundle).
2. [Set the Premiere Pro versions in the Applications addon](#set-the-premiere-pro-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Premiere Pro](#choose-the-tasks-that-offer-premiere-pro) in the Applications Filters. By default, every task does.
4. [Check the AYON extension in Premiere Pro](#check-the-ayon-extension-in-premiere-pro). It's installed at launch.

## Add the Premiere Pro addon to the production bundle

Install the **Premiere Pro** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Premiere Pro versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/premiere/variants" scope="studio" />

Premiere Pro versions are the variants of the [Premiere Pro entry](../../../reference/addons/applications/settings.md#premiere) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2025, 2024 and 2023, with the default install path on Windows and macOS.

For each Premiere Pro version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Premiere Pro 2026:

1. Copy this variant:

   ```json title="Premiere Pro 2026 variant"
   {
     "name": "2026",
     "label": "2026",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Adobe\\Adobe Premiere Pro 2026\\Adobe Premiere Pro.exe"
       ],
       "linux": [],
       "darwin": [
         "/Applications/Adobe Premiere Pro 2026/Adobe Premiere Pro.app"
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

## Choose the tasks that offer Premiere Pro

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Premiere Pro variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Premiere Pro. Without a matching profile, Premiere Pro isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check the AYON extension in Premiere Pro

<SettingLocation uri="ayon+settings://premiere/auto_install_extension" scope="studio project" />

The AYON tools in Premiere Pro open from a panel, which is an Adobe extension. When Premiere Pro is launched from AYON, a launch hook installs the extension for the user, and replaces it when the addon has another version.

To deploy the extension in another way, turn off **Install AYON Extension**. It's the file `extension.zxp` in the addon, see [the Premiere Pro settings](../../../reference/addons/premiere-pro/settings.md#extension-installation).

## Learn more

- [Premiere Pro addon](../../../reference/addons/premiere-pro/index.md): what it adds to Premiere Pro.
- [Premiere Pro addon settings](../../../reference/addons/premiere-pro/settings.md)
