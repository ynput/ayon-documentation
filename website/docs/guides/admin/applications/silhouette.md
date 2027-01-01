---
title: "Set up Silhouette"
sidebar_label: "Silhouette"
description: "How to set up Silhouette for AYON: add the Silhouette addon to the production bundle, set the Silhouette versions and choose the tasks that offer Silhouette."
icon: silhouette
guide_for: silhouette
---

# Set up Silhouette

To use Silhouette with AYON:

1. [Add the Silhouette addon to the production bundle](#add-the-silhouette-addon-to-the-production-bundle).
2. [Set the Silhouette versions in the Applications addon](#set-the-silhouette-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Silhouette](#choose-the-tasks-that-offer-silhouette) in the Applications Filters. By default, every task does.

## Add the Silhouette addon to the production bundle

Install the **Silhouette** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Silhouette versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/silhouette/variants" scope="studio" />

Silhouette versions are the variants of the [Silhouette entry](../../../reference/addons/applications/settings.md#borisfx-silhouette) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default is 2024.5, with the default install path on Windows. The addon needs Silhouette 2023.5 or newer. Versions 2024.5.0 to 2024.5.3 crash at startup because of a Qt bug, so use 2024.5.4 or newer.

For each Silhouette version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Silhouette 2025:

1. Copy this variant:

   ```json title="Silhouette 2025 variant"
   {
     "name": "2025",
     "label": "2025",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\BorisFX\\Silhouette 2025\\Silhouette.exe"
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

## Choose the tasks that offer Silhouette

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Silhouette variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Silhouette. Without a matching profile, Silhouette isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Learn more

- [Silhouette addon](../../../reference/addons/silhouette/index.md): what it adds to Silhouette.
- [Silhouette addon settings](../../../reference/addons/silhouette/settings.md)
