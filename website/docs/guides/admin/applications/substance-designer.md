---
title: "Set up Substance Designer"
sidebar_label: "Substance Designer"
description: "How to set up Substance Designer for AYON: add the Substance Designer addon to the production bundle, set the Substance Designer executable, choose the tasks that offer Substance Designer and add the Substance Designer templates of the studio."
icon: substance-designer
guide_for: substance-designer
---

# Set up Substance Designer

To use Substance Designer with AYON:

1. [Add the Substance Designer addon to the production bundle](#add-the-substance-designer-addon-to-the-production-bundle).
2. [Set the Substance Designer executable in the Applications addon](#set-the-substance-designer-executable-in-the-applications-addon).
3. [Choose the tasks that offer Substance Designer](#choose-the-tasks-that-offer-substance-designer) in the Applications Filters. By default, every task does.
4. [Add the Substance Designer templates of the studio](#add-the-substance-designer-templates-of-the-studio), if you have any.

## Add the Substance Designer addon to the production bundle

Install the **Substance Designer** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Substance Designer executable in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/substancedesigner/variants" scope="studio" />

The [Substance Designer entry](../../../reference/addons/applications/settings.md#substance-designer) in the settings of the Applications addon has one variant, `2025`. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default is:

```text title="Executables > Windows"
C:\Program Files\Adobe\Adobe Substance 3D Designer\Adobe Substance 3D Designer.exe
```

Check that this path exists on the workstations, and change it if yours is different. The path has no version in it, so a new release of Substance Designer needs no new variant.

## Choose the tasks that offer Substance Designer

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Substance Designer variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Substance Designer. Without a matching profile, Substance Designer isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Add the Substance Designer templates of the studio

<SettingLocation uri="ayon+settings://substancedesigner/project_creation" scope="studio project" />

Under **Project Templates**, choose the graph templates that a new package starts with, by task type. They can be templates of Substance Designer or your own files, see [Project creation](../../../reference/addons/substance-designer/settings.md#project-creation).

## Learn more

- [Substance Designer addon](../../../reference/addons/substance-designer/index.md): what it adds to Substance Designer.
- [Substance Designer addon settings](../../../reference/addons/substance-designer/settings.md)
