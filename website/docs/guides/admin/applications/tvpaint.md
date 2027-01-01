---
title: "Set up TVPaint"
sidebar_label: "TVPaint"
description: "How to set up TVPaint for AYON: add the TVPaint addon to the production bundle, set the TVPaint versions, choose the tasks that offer TVPaint and create the TVPaint user profile on macOS and Linux."
icon: tvpaint
guide_for: tvpaint
---

# Set up TVPaint

To use TVPaint with AYON:

1. [Add the TVPaint addon to the production bundle](#add-the-tvpaint-addon-to-the-production-bundle).
2. [Set the TVPaint versions in the Applications addon](#set-the-tvpaint-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer TVPaint](#choose-the-tasks-that-offer-tvpaint) in the Applications Filters. By default, every task does.
4. [Create the TVPaint user profile on macOS and Linux](#create-the-tvpaint-user-profile-on-macos-and-linux): start TVPaint once without AYON.

## Add the TVPaint addon to the production bundle

Install the **TVPaint** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the TVPaint versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/tvpaint/variants" scope="studio" />

TVPaint versions are the variants of the [TVPaint entry](../../../reference/addons/applications/settings.md#tvpaint) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 11 (64bits) and 11 (32bits), with the default install path on Windows. There is no default path for Linux and macOS.

For each TVPaint version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example TVPaint 12:

1. Copy this variant:

   ```json title="TVPaint 12 variant"
   {
     "name": "animation_12-64bits",
     "label": "12 (64bits)",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\TVPaint Developpement\\TVPaint Animation 12 (64bits)\\TVPaint Animation 12 (64bits).exe"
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

The name of the executable has to contain `64bit` or `32bit`, as in the TVPaint installation on Windows: AYON chooses its plugin by it. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer TVPaint

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the TVPaint variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use TVPaint. Without a matching profile, TVPaint isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Create the TVPaint user profile on macOS and Linux

At launch, AYON installs its plugin into TVPaint. On macOS, it goes into the user profile, which TVPaint creates at its first start. So start TVPaint once without AYON on each workstation, for each user.

On Linux, do the same when the users can't write to the TVPaint installation folder. On Windows, it isn't required, but until the user profile exists, AYON installs the plugin into the TVPaint installation folder and asks for administrator rights. See [Plugin installation](../../../reference/addons/tvpaint/pipeline.md#plugin-installation).

## Learn more

- [TVPaint addon](../../../reference/addons/tvpaint/index.md): what it adds to TVPaint.
- [TVPaint addon settings](../../../reference/addons/tvpaint/settings.md)
