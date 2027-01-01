---
title: "Set up Harmony"
sidebar_label: "Harmony"
description: "How to set up Harmony for AYON: add the Harmony addon to the production bundle, set the Harmony versions, choose the tasks that offer Harmony, check the Harmony startup scripts of the studio and render Harmony on Deadline."
icon: harmony
guide_for: harmony
---

# Set up Harmony

To use Harmony with AYON:

1. [Add the Harmony addon to the production bundle](#add-the-harmony-addon-to-the-production-bundle).
2. [Set the Harmony versions in the Applications addon](#set-the-harmony-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Harmony](#choose-the-tasks-that-offer-harmony) in the Applications Filters. By default, every task does.
4. [Check the Harmony startup scripts of the studio](#check-the-harmony-startup-scripts-of-the-studio), if you have any.
5. [Render Harmony on Deadline](#render-harmony-on-deadline), if you use it.

## Add the Harmony addon to the production bundle

Install the **Harmony** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Harmony versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/harmony/variants" scope="studio" />

Harmony versions are the variants of the [Harmony entry](../../../reference/addons/applications/settings.md#harmony) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 22 and 21, with the default install path of the Premium edition on Windows and macOS.

For each Harmony version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Harmony 24:

1. Copy this variant:

   ```json title="Harmony 24 variant"
   {
     "name": "24",
     "label": "24",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files (x86)\\Toon Boom Animation\\Toon Boom Harmony 24 Premium\\win64\\bin\\HarmonyPremium.exe"
       ],
       "linux": [],
       "darwin": [
         "/Applications/Toon Boom Harmony 24 Premium/Harmony Premium.app/Contents/MacOS/Harmony Premium"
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

## Choose the tasks that offer Harmony

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Harmony variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Harmony. Without a matching profile, Harmony isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check the Harmony startup scripts of the studio

When the studio sets `TOONBOOM_GLOBAL_SCRIPT_LOCATION`, the launch copies AYON's `TB_sceneOpened.js` into that folder and replaces a script of the same name. Keep the scripts of the studio in a Harmony package or in `TB_sceneOpenedUI.js`, see [Harmony pipeline](../../../reference/addons/harmony/pipeline.md).

## Render Harmony on Deadline

AYON submits Harmony renders to its own Deadline plug-in, `HarmonyAYON`:

1. Copy the plug-ins of the Deadline addon into the Deadline repository, see [Set up Deadline](../addons/deadline.md#copy-the-ayon-plug-ins-into-the-deadline-repository).
2. In the Deadline Monitor, open **Tools > Configure Plugins > HarmonyAYON** and set the Harmony executables of the render nodes.

## Learn more

- [Harmony addon](../../../reference/addons/harmony/index.md): what it adds to Harmony.
- [Harmony addon settings](../../../reference/addons/harmony/settings.md)
