---
title: "Set up Mocha Pro"
sidebar_label: "Mocha Pro"
description: "How to set up Mocha Pro for AYON: add the Mocha Pro addon to the production bundle, set the Mocha Pro versions and choose the tasks that offer Mocha Pro."
icon: mocha-pro
guide_for: mocha-pro
---

# Set up Mocha Pro

To use Mocha Pro with AYON:

1. [Add the Mocha Pro addon to the production bundle](#add-the-mocha-pro-addon-to-the-production-bundle).
2. [Set the Mocha Pro versions in the Applications addon](#set-the-mocha-pro-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Mocha Pro](#choose-the-tasks-that-offer-mocha-pro) in the Applications Filters. By default, every task does.

## Add the Mocha Pro addon to the production bundle

Install the **Mocha Pro** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Mocha Pro versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/mochapro/variants" scope="studio" />

Mocha Pro versions are the variants of the [Mocha Pro entry](../../../reference/addons/applications/settings.md#mocha-pro) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2025, 2024.5 and 2021, with the default install path on Windows. Only the standalone application works with AYON, not the Mocha Pro plug-ins of other applications.

For each Mocha Pro version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Mocha Pro 2026:

1. Copy this variant:

   ```json title="Mocha Pro 2026 variant"
   {
     "name": "2026",
     "label": "2026",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\BorisFX\\Mocha Pro 2026\\bin\\mochapro.exe"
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

## Choose the tasks that offer Mocha Pro

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Mocha Pro variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Mocha Pro. Without a matching profile, Mocha Pro isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Learn more

- [Mocha Pro addon](../../../reference/addons/mocha-pro/index.md): what it adds to Mocha Pro.
- [Mocha Pro addon settings](../../../reference/addons/mocha-pro/settings.md)
