---
title: "Set up MotionBuilder"
sidebar_label: "MotionBuilder"
description: "How to set up MotionBuilder for AYON: add the MotionBuilder addon to the production bundle, set the MotionBuilder versions, choose the tasks that offer MotionBuilder and check the MotionBuilder startup scripts of the studio."
icon: motionbuilder
guide_for: motionbuilder
---

# Set up MotionBuilder

To use MotionBuilder with AYON:

1. [Add the MotionBuilder addon to the production bundle](#add-the-motionbuilder-addon-to-the-production-bundle).
2. [Set the MotionBuilder versions in the Applications addon](#set-the-motionbuilder-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer MotionBuilder](#choose-the-tasks-that-offer-motionbuilder) in the Applications Filters. By default, every task does.
4. [Check the MotionBuilder startup scripts of the studio](#check-the-motionbuilder-startup-scripts-of-the-studio), if you have any.

## Add the MotionBuilder addon to the production bundle

Install the **MotionBuilder** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the MotionBuilder versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/motionbuilder/variants" scope="studio" />

MotionBuilder versions are the variants of the [MotionBuilder entry](../../../reference/addons/applications/settings.md#motion-builder) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2025 and 2024, with the default install path on Windows.

For each MotionBuilder version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example MotionBuilder 2026:

1. Copy this variant:

   ```json title="MotionBuilder 2026 variant"
   {
     "name": "2026",
     "label": "2026",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Autodesk\\MotionBuilder 2026\\bin\\x64\\motionbuilder.exe"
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

## Choose the tasks that offer MotionBuilder

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the MotionBuilder variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use MotionBuilder. Without a matching profile, MotionBuilder isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check the MotionBuilder startup scripts of the studio

The AYON menu is added at launch through `MOTIONBUILDER_PYTHON_STARTUP`, which replaces a value set by the studio. Load your own startup scripts in another way, see [Troubleshooting](../../../reference/addons/motionbuilder/pipeline.md#troubleshooting).

## Learn more

- [MotionBuilder addon](../../../reference/addons/motionbuilder/index.md): what it adds to MotionBuilder.
- [MotionBuilder addon settings](../../../reference/addons/motionbuilder/settings.md)
