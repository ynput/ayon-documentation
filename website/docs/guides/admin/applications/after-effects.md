---
title: "Set up After Effects"
sidebar_label: "After Effects"
description: "How to set up After Effects for AYON: add the After Effects addon to the production bundle, set the After Effects versions, choose the tasks that offer After Effects, check the AYON extension in After Effects and render After Effects on Deadline."
icon: after-effects
guide_for: after-effects
---

# Set up After Effects

To use After Effects with AYON:

1. [Add the After Effects addon to the production bundle](#add-the-after-effects-addon-to-the-production-bundle).
2. [Set the After Effects versions in the Applications addon](#set-the-after-effects-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer After Effects](#choose-the-tasks-that-offer-after-effects) in the Applications Filters. By default, every task does.
4. [Check the AYON extension in After Effects](#check-the-ayon-extension-in-after-effects). It's installed at launch.
5. [Render After Effects on Deadline](#render-after-effects-on-deadline), if you use it.

## Add the After Effects addon to the production bundle

Install the **After Effects** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the After Effects versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/aftereffects/variants" scope="studio" />

After Effects versions are the variants of the [After Effects entry](../../../reference/addons/applications/settings.md#after-effects) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2026, 2025, 2024 and 2023, with the default install path on Windows and macOS.

For each After Effects version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example After Effects 2027:

1. Copy this variant:

   ```json title="After Effects 2027 variant"
   {
     "name": "2027",
     "label": "2027",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Adobe\\Adobe After Effects 2027\\Support Files\\AfterFX.exe"
       ],
       "linux": [],
       "darwin": [
         "/Applications/Adobe After Effects 2027/Adobe After Effects 2027.app"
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

## Choose the tasks that offer After Effects

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the After Effects variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use After Effects. Without a matching profile, After Effects isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check the AYON extension in After Effects

<SettingLocation uri="ayon+settings://aftereffects" scope="studio project" />

The AYON tools in After Effects open from a panel, which is an Adobe extension. When After Effects is launched from AYON, a launch hook installs the extension for the user, and replaces it when the addon has another version. The panel then opens at every launch, unless **Auto-open AYON Panel** is off.

To deploy the extension in another way, turn off **Install AYON Extension**. It's the file `extension.zxp` in the addon, see [the After Effects settings](../../../reference/addons/after-effects/settings.md#general).

## Render After Effects on Deadline

AYON submits After Effects renders to Deadline's own `AfterEffects` plug-in:

1. In the Deadline Monitor, open **Tools > Configure Plugins > AfterEffects** and set the After Effects executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

## Learn more

- [After Effects addon](../../../reference/addons/after-effects/index.md): what it adds to After Effects.
- [After Effects addon settings](../../../reference/addons/after-effects/settings.md)
