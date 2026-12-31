---
title: "Applications and tools"
sidebar_label: "Applications and tools"
description: "How to add application versions to AYON, decide which tasks offer them, set environment variables, and add plugins as tools."
help_article: 3945756
guide_for: applications
---

# Applications and tools

When an artist clicks on Maya, AYON has to know where Maya is, which plugins it needs, and if this task should have Maya at all. You decide that in the **Applications** addon.

The addon is part of every pipeline release, so you already have it in your bundle if you installed one.

**In short**

1. [Add your versions](#add-a-version) with the path to their executable.
2. [Decide who gets them](#decide-who-gets-it), by task type.
3. [Set environment variables](#set-the-environment), if you need any.
4. [Add plugins as tools](#add-a-plugin-as-a-tool), such as Arnold or Redshift.

## Add a version

Open the studio settings, choose **Applications**, and find your application under the definitions. Each version is a **variant**. Click **+**, name it like the others, for example `2026`, and enter the path to its executable for each system you use.

**Paths can be a list.** AYON takes the first one that exists. So if half your machines have Nuke 15.1v3 and the other half have 15.1v5, put both in the same variant, and nobody has to choose.

Make it a separate variant when artists should decide which one they start.

## Decide who gets it

A compositor doesn't need ZBrush. Under **Applications Filters**, you say which applications are offered for which **task type**.

Start with one profile **without** a task type that allows everything. It catches all the tasks you haven't thought of. Then add profiles for single departments above it.

If the Launcher shows no applications for a task, this is the first place to look.

## Set the environment

Most of what you can do to an application is done with environment variables. There are four places, from general to specific:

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

Plugins such as Arnold or Redshift come and go with the project. That's why they're **tools**, and not part of the application.

A tool has a group with the general variables, and variants for its versions. For Arnold, the group sets the folder with `{MTOA_VERSION}` in it, and each variant only sets that one number.

Under **Tools Filters**, you say where it's used. It can be very precise: a task type, one project, or even a single shot. You could give one difficult shot a newer Arnold, and leave the rest of the film alone.

:::note

Tools are loaded when the application starts. If an artist switches to another shot from inside Maya, they keep the tools they started with.

:::

## Add something that AYON doesn't know

Do you want to start your own viewer from AYON? Add it under **Additional applications**. It opens with the right environment, but it has no AYON menu, since there's no integration for it.

## Learn more

- [Applications settings](../../reference/addons/applications/settings.md): every field, and the full syntax of the environments.
