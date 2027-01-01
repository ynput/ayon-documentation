---
title: "Applications and tools"
sidebar_label: "Applications and tools"
description: "How to add application versions to AYON, decide which tasks offer them, set environment variables, and add plugins as tools."
help_article: 3945756
guide_for: applications
---

# Applications and tools

The Applications addon decides which applications AYON launches, for which tasks, and with which plugins. This page covers what is the same for every application; the steps for each one are in [Set up an application](applications/index.md).

1. [Add an application version](#add-an-application-version), with the path to its executable.
2. [Choose which tasks offer an application](#choose-which-tasks-offer-an-application) in the Applications Filters.
3. [Set environment variables for applications](#set-environment-variables-for-applications), for studio scripts and options.
4. [Add a plugin as a tool](#add-a-plugin-as-a-tool), such as Arnold or Redshift.
5. [Add an application that has no AYON integration](#add-an-application-that-has-no-ayon-integration).

## Add an application version

<SettingLocation uri="ayon+settings://applications/applications" scope="studio" />

Each version of an application is a **variant** of its entry. The guide of each application has one to copy, see [Set up an application](applications/index.md).

A variant can have several paths for a platform. AYON starts the first one that exists on the workstation. So when half of the workstations have Nuke 15.1v3 and the others 15.1v5, put both paths into one variant. Make two variants when the artists should choose.

## Choose which tasks offer an application

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

A profile of the **Applications Filters** lists the applications for its task types. Add a profile without a task type that allows everything the studio uses, for the tasks without a profile of their own, and then one for each department that needs another list.

When the Launcher shows no applications for a task, check these profiles first. Then check that the executable of the version exists on the workstation. See [Applications Filters](../../reference/addons/applications/settings.md#applications-filters).

## Set environment variables for applications

Studio scripts, plugins and most options of an application are set with environment variables. There are four places, from general to specific. How their values are combined is in [Environment values](../../reference/addons/applications/settings.md#environment-values):

1. **Core addon:** for everything AYON starts.
2. **The application:** for all versions of Maya.
3. **The variant:** only for Maya 2026.
4. **A tool:** only when that tool is used.

Write them as JSON:

```json
{
  "STUDIO_CONFIG": "P:/config",
  "PYTHONPATH": ["P:/scripts", "{PYTHONPATH}"]
}
```

Two rules prevent most problems:

- **Use a list for several paths**, and not one text with `;` in it. AYON puts in the right separator for each system.
- **Keep what's there.** `{PYTHONPATH}` at the end adds to the existing value. Without it, you replace everything, and AYON itself may not load anymore.

If a path is different on each system, split it:

```json
{
  "STUDIO_CONFIG": {
    "windows": "P:/config",
    "linux": "/mnt/projects/config",
    "darwin": "/Volumes/projects/config"
  }
}
```

You can do the same with `farm` and `standard`, for a value that only applies on the render farm.

## Add a plugin as a tool

<SettingLocation uri="ayon+settings://applications/tool_groups" scope="studio" />

Plugins such as Arnold or Redshift are set up as **tools**, apart from the application, since their versions change per project. A tool group has the environment variables of the plugin, and each variant adds the ones of its version. For Arnold, for example, the group sets the folder with `{MTOA_VERSION}` in it, and each variant sets only that variable.

The **Tools Filters** choose where a tool is loaded: for a task type, a project, or a single shot. So one shot can have a newer Arnold than the rest of the project.

:::note

Tools are loaded when the application launches. When an artist changes the task inside the application, the tools stay the same.

:::

## Add an application that has no AYON integration

<SettingLocation uri="ayon+settings://applications/applications/additional_apps" scope="studio" />

Add it under **Additional Applications**, with a name, a variant and its executable. It then launches from AYON with the environment of the task, but it has no AYON menu. See [Additional Applications](../../reference/addons/applications/settings.md#additional-applications).

## Learn more

- [Applications settings](../../reference/addons/applications/settings.md): every field, and the full syntax of the environments.
