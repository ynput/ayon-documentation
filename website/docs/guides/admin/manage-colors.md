---
title: "Manage colors"
sidebar_label: "Manage colors"
description: "How to turn on color management in AYON with one OCIO config for all applications, make exceptions, and handle files without color information."
help_article: 1279384
---

# Manage colors

If Maya renders in ACEScg and Nuke thinks it's sRGB, someone will *fix* it in the grade. With color management in AYON, every application uses the same OCIO config, and each published file remembers its color space.

## Turn it on

It's off at first. Open the settings of the **Core** addon and find **Color management**.

:::caution

If you turn it on for the studio, it's on for **every** project, also the ones that are halfway done. For a running studio, start with one new project.

:::

## Choose the config

AYON comes with a few configs, such as ACES. If you use your own, put it in the project's folders and enter its path with a root, not with a drive letter:

```
{root[work]}/configs/ocio/config.ocio
```

Then it works on every system.

The configs are a list, and the **first one that exists** is used. That makes exceptions easy. Put a path for the shot at the top, one for the sequence below it, and the project's at the end. If one sequence needs something special, you only have to put a file there.

**Never overwrite a config** that's been used. Published files point to it. Make a new folder with a new version instead.

## Applications that do it their own way

Most applications take the OCIO config directly. A few need help:

- **Photoshop, Flame and TVPaint** have their own color management. In their settings, you translate their names into the names of your config.
- **Tray Publisher, Web Publisher and CelAction** have none. AYON has to guess from the file name. That's what **file rules** are for, such as *every `.mp4` is Rec.709*.

An application can also use its own config instead of the studio's. Base it on the same one, so the names match.

## Check it

Publish a render from one application, and load it in Nuke. The color space of the Read node should already be right. If it isn't, look at the version's details to see which color space was saved with the file.

## Learn more

- [Color management on launch](../../reference/pipeline/color-management-on-launch.md): the config profiles, the file rules and the groups of applications.
- [Color management in publishing](../../reference/pipeline/color-management-in-publishing.md): what's stored with a published file.
