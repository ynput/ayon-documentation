---
title: "Set up Hiero and Nuke Studio"
sidebar_label: "Hiero and Nuke Studio"
description: "How to set up Hiero and Nuke Studio for AYON: add the Hiero addon to the production bundle, set the Hiero and Nuke Studio versions and choose the tasks that offer Hiero and Nuke Studio."
icon: hiero
guide_for: hiero
---

# Set up Hiero and Nuke Studio

To use Hiero and Nuke Studio with AYON:

1. [Add the Hiero addon to the production bundle](#add-the-hiero-addon-to-the-production-bundle).
2. [Set the Hiero and Nuke Studio versions in the Applications addon](#set-the-hiero-and-nuke-studio-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Hiero and Nuke Studio](#choose-the-tasks-that-offer-hiero-and-nuke-studio) in the Applications Filters. By default, every task does.
4. [Open the Workfiles tool when Hiero or Nuke Studio starts](#open-the-workfiles-tool-when-hiero-or-nuke-studio-starts), if you want that. It's off by default.

## Add the Hiero addon to the production bundle

Install the **Hiero** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Hiero and Nuke Studio versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/hiero/variants" scope="studio" />

Hiero and Nuke Studio versions are the variants of the [Hiero and Nuke Studio entry](../../../reference/addons/applications/settings.md#hiero) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. Nuke Studio has [its own entry](../../../reference/addons/applications/settings.md#nuke-studio), at `ayon+settings://applications/applications/nukestudio/variants`. The defaults of both are 15.0, 14.0 and 13.2, with the default install paths on Windows, Linux and macOS.

For each Hiero and Nuke Studio version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Hiero 16.0:

1. Copy this variant:

   ```json title="Hiero 16.0 variant"
   {
     "name": "16-0",
     "label": "16.0",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Nuke16.0v1\\Nuke16.0.exe"
       ],
       "linux": [
         "/usr/local/Nuke16.0v1/Nuke16.0"
       ],
       "darwin": [
         "/Applications/Nuke16.0v1/Hiero16.0v1.app"
       ]
     },
     "arguments": {
       "windows": [
         "--hiero"
       ],
       "linux": [
         "--hiero"
       ],
       "darwin": []
     },
     "environment": "{}",
     "redirect_output": true
   }
   ```

2. Under **Variants**, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

On Windows and Linux, the argument makes Nuke start as Hiero. For Nuke Studio, use `--studio` instead of `--hiero`, and `NukeStudio16.0v1.app` on macOS. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Hiero and Nuke Studio

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Hiero and Nuke Studio variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Hiero and Nuke Studio. Without a matching profile, Hiero and Nuke Studio aren't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Open the Workfiles tool when Hiero or Nuke Studio starts

<SettingLocation uri="ayon+settings://applications/applications/hiero/environment" scope="studio" />

Set `WORKFILES_STARTUP` to `1` in the environment of the application. For Nuke Studio, the location is `ayon+settings://applications/applications/nukestudio/environment`.

```json title="Environment"
{
    "WORKFILES_STARTUP": "1",
    "TAG_ASSETBUILD_STARTUP": "0"
}
```

## Learn more

- [Hiero addon](../../../reference/addons/hiero/index.md): what it adds to Hiero and Nuke Studio.
- [Hiero addon settings](../../../reference/addons/hiero/settings.md)
