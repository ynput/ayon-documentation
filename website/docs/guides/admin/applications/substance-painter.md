---
title: "Set up Substance Painter"
sidebar_label: "Substance Painter"
description: "How to set up Substance Painter for AYON: add the Substance Painter addon to the production bundle, set the Substance Painter executable, choose the tasks that offer Substance Painter and add the Substance Painter shelves and project templates of the studio."
icon: substance-painter
guide_for: substance-painter
---

# Set up Substance Painter

To use Substance Painter with AYON:

1. [Add the Substance Painter addon to the production bundle](#add-the-substance-painter-addon-to-the-production-bundle).
2. [Set the Substance Painter executable in the Applications addon](#set-the-substance-painter-executable-in-the-applications-addon).
3. [Choose the tasks that offer Substance Painter](#choose-the-tasks-that-offer-substance-painter) in the Applications Filters. By default, every task does.
4. [Add the Substance Painter shelves and project templates of the studio](#add-the-substance-painter-shelves-and-project-templates-of-the-studio), if you have any.

## Add the Substance Painter addon to the production bundle

Install the **Substance Painter** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Substance Painter executable in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/substancepainter/variants" scope="studio" />

The [Substance Painter entry](../../../reference/addons/applications/settings.md#substance-painter) in the settings of the Applications addon has one variant, `stable`. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default is:

```text title="Executables > Windows"
C:\Program Files\Adobe\Adobe Substance 3D Painter\Adobe Substance 3D Painter.exe
```

Check that this path exists on the workstations, and change it if yours is different. The path has no version in it, so a new release of Substance Painter needs no new variant.

## Choose the tasks that offer Substance Painter

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Substance Painter variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Substance Painter. Without a matching profile, Substance Painter isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Add the Substance Painter shelves and project templates of the studio

<SettingLocation uri="ayon+settings://substancepainter/shelves" scope="studio project" />

- **Shelves**: add a name and a folder for each shelf, see [Shelves](../../../reference/addons/substance-painter/settings.md#shelves).
- **Project templates**: the presets that artists choose from when they load a mesh, under **Project Templates** at `ayon+settings://substancepainter/load`, see [Load Mesh](../../../reference/addons/substance-painter/settings.md#load-mesh).

## Learn more

- [Substance Painter addon](../../../reference/addons/substance-painter/index.md): what it adds to Substance Painter.
- [Substance Painter addon settings](../../../reference/addons/substance-painter/settings.md)
