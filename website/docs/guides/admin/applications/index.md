---
title: "Set up an application"
sidebar_label: "Overview"
description: "How to set up an application for AYON, such as Maya, Nuke, Houdini or Photoshop: its addon, its versions in the Applications addon, the tasks that offer it and rendering on the farm, with links to the guide of each application."
---

# Set up an application

To use an application such as Maya, Nuke, Houdini or Photoshop with AYON:

1. [Add the addon of the application to the production bundle](#add-the-addon-of-the-application-to-the-production-bundle).
2. [Set the versions of the application in the Applications addon](#set-the-versions-of-the-application-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer the application](#choose-the-tasks-that-offer-the-application) in the Applications Filters. By default, every task does.
4. [Render the application on the farm](#render-the-application-on-the-farm), if you use one.

Each application has a guide of its own, with its default versions and what else it needs:

[3DEqualizer](3dequalizer.md) · [3ds Max](3dsmax.md) · [After Effects](after-effects.md) · [Blender](blender.md) · [CelAction](celaction.md) · [Cinema 4D](cinema4d.md) · [ComfyUI](comfyui.md) · [DaVinci Resolve](resolve.md) · [Desktop Review](review-desktop.md) · [DJV](djv.md) · [Flame](flame.md) · [Fusion](fusion.md) · [Harmony](harmony.md) · [Hiero and Nuke Studio](hiero.md) · [Houdini](houdini.md) · [Marvelous Designer](marvelous-designer.md) · [Maya](maya.md) · [Mocha Pro](mocha-pro.md) · [MotionBuilder](motionbuilder.md) · [Nuke](nuke.md) · [Open RV](open-rv.md) · [Photoshop](photoshop.md) · [Premiere Pro](premiere-pro.md) · [PureRef](pureref.md) · [Silhouette](silhouette.md) · [SpeedTree](speedtree.md) · [Substance Designer](substance-designer.md) · [Substance Painter](substance-painter.md) · [TVPaint](tvpaint.md) · [Unreal Engine](unreal.md) · [Wrap](wrap.md) · [xStudio](xstudio.md) · [ZBrush](zbrush.md)

The steps below are the same for all of them.

## Add the addon of the application to the production bundle

Each application has its own addon, with the name of the application. Install it from the Market; most of them also come with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the versions of the application in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications" scope="studio" />

The versions of an application are the variants of its entry in the settings of the Applications addon. To open them, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default variants and paths of each application are listed in [Applications settings](../../../reference/addons/applications/settings.md).

For each version in the studio, check that there is a variant and that its executable path exists on the workstations. The launcher shows only the applications whose executable it finds, unless **Show only available applications** is off.

To add a version, for example Maya 2027:

1. Right-click the title of an existing variant of the application and choose **Copy**. This is what it looks like for Maya:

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

2. Under **Variants** of the same application, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

Change the version in the environment too. Maya, for example, has `MAYA_VERSION` there. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer the application

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. To offer an application only for some task types, add its variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for these task types. Without a matching profile, an application isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Render the application on the farm

Farm rendering needs the addon of the farm manager, such as [Deadline](../addons/deadline.md), which is set up once for all applications. Which applications it can submit is in [Submit plugins per application](../../../reference/addons/deadline/index.md#submit-plugins-per-application).

## Learn more

- [Applications and tools](../applications-and-tools.md): environments, plugins and precise filters.
- [Applications settings](../../../reference/addons/applications/settings.md): every field, and the defaults of each application.
