---
title: "Set up Wrap"
sidebar_label: "Wrap"
description: "How to set up Wrap for AYON: add the Wrap addon to the production bundle, set the Wrap versions, choose the tasks that offer Wrap, add the Tray Publisher addon to the production bundle for Wrap and set a Wrap template."
icon: wrap
guide_for: wrap
---

# Set up Wrap

To use Wrap with AYON:

1. [Add the Wrap addon to the production bundle](#add-the-wrap-addon-to-the-production-bundle).
2. [Set the Wrap versions in the Applications addon](#set-the-wrap-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Wrap](#choose-the-tasks-that-offer-wrap) in the Applications Filters. By default, every task does.
4. [Add the Tray Publisher addon to the production bundle for Wrap](#add-the-tray-publisher-addon-to-the-production-bundle-for-wrap). Wrap files are published from it.
5. [Set a Wrap template](#set-a-wrap-template).

## Add the Wrap addon to the production bundle

The **Wrap** addon isn't in the Market yet. When its version is on the server, set it in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Wrap versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/wrap/variants" scope="studio" />

Wrap versions are the variants of the [Wrap entry](../../../reference/addons/applications/settings.md#wrap) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default is 2023, with the path of release 2023.10.2 on Windows.

For each Wrap version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Wrap 2024:

1. Copy this variant:

   ```json title="Wrap 2024 variant"
   {
     "name": "2024",
     "label": "2024",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Faceform\\Wrap 2024\\Wrap.exe"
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

`WrapCmd` has to be next to the Wrap executable: publishing computes the Wrap file with it. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Wrap

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Wrap variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Wrap. Without a matching profile, Wrap isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Add the Tray Publisher addon to the production bundle for Wrap

Wrap files are published with the [Tray Publisher](../../../reference/addons/traypublisher/index.md), so its addon has to be in the same bundle. It also comes with the pipeline releases.

## Set a Wrap template

<SettingLocation uri="ayon+settings://wrap/workfile_builder" scope="studio project" />

[Prepare a template](../../artists/dcc/wrap/prepare-a-template.md), add it under **Custom Templates** for the task types that use it, and turn on **Create first workfile**. Without that switch, the template isn't used. See [Workfile builder](../../../reference/addons/wrap/settings.md#workfile-builder).

## Learn more

- [Wrap addon](../../../reference/addons/wrap/index.md): what it adds to Wrap.
- [Wrap addon settings](../../../reference/addons/wrap/settings.md)
