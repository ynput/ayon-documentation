---
title: "Set up Maya"
sidebar_label: "Maya"
description: "How to set up Maya for AYON: add the Maya addon to the production bundle, set the Maya versions, choose the tasks that offer Maya, check the Maya render settings and render Maya on Deadline."
icon: maya
guide_for: maya
---

# Set up Maya

To use Maya with AYON:

1. [Add the Maya addon to the production bundle](#add-the-maya-addon-to-the-production-bundle).
2. [Set the Maya versions in the Applications addon](#set-the-maya-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Maya](#choose-the-tasks-that-offer-maya) in the Applications Filters. By default, every task does.
4. [Check the Maya render settings](#check-the-maya-render-settings) of the renderer that the studio uses.
5. [Render Maya on Deadline](#render-maya-on-deadline), if you use it.

## Add the Maya addon to the production bundle

Install the **Maya** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Maya versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/maya/variants" scope="studio" />

Maya versions are the variants of the [Maya entry](../../../reference/addons/applications/settings.md#maya) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2026, 2025, 2024 and 2023, with the default install paths on Windows, Linux and macOS.

For each Maya version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Maya 2027:

1. Copy this variant:

   ```json title="Maya 2027 variant"
   {
     "name": "2027",
     "label": "2027",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Autodesk\\Maya2027\\bin\\maya.exe"
       ],
       "linux": [
         "/usr/autodesk/maya2027/bin/maya"
       ],
       "darwin": [
         "/Applications/Autodesk/maya2027/Maya.app"
       ]
     },
     "arguments": {
       "windows": [],
       "linux": [],
       "darwin": []
     },
     "environment": "{\n    \"MAYA_VERSION\": \"2027\"\n}",
     "redirect_output": true
   }
   ```

2. Under **Variants**, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

`MAYA_VERSION` in the environment has to be the version of the variant. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Maya

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Maya variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Maya. Without a matching profile, Maya isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check the Maya render settings

<SettingLocation uri="ayon+settings://maya/render_settings" scope="studio project" />

AYON applies these settings to the scene when an artist creates its first render instance, for example the image format and the AOVs. Check the ones of your renderer, see [Render settings](../../../reference/addons/maya/settings.md#render-settings).

## Render Maya on Deadline

AYON submits Maya renders to Deadline's own `MayaBatch` plug-in:

1. In the Deadline Monitor, open **Tools > Configure Plugins > MayaBatch** and set the Maya executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

Royal Render works too, see [Set up Royal Render](../addons/royal-render.md).

## Learn more

- [Maya addon](../../../reference/addons/maya/index.md): what it adds to Maya.
- [Maya addon settings](../../../reference/addons/maya/settings.md)
