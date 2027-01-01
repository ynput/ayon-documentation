---
title: "Work file templates"
sidebar_label: "Work file templates"
description: "How to set up work file templates in AYON so new scenes start with the right products loaded, and how to assign them to tasks."
help_article: 0354338
---

# Work file templates

The first hour of a shot is the same every time: load the animation, load the set, add the light rig, set up the render. A template does it in a minute.

## What's in a template

It's a normal scene, saved in a place that everyone can read. Inside, there are three things:

- **What's always there:** groups, cameras, render settings.
- **Load placeholders:** *here goes the animation of this shot*.
- **Create placeholders:** *this will be published*, so the artist doesn't forget the review.

An artist or a TD can build it. The guides of [Houdini](../artists/dcc/houdini/initialize-the-workfile.md), [Maya](../artists/dcc/maya/initialize-the-workfile.md), [Nuke](../artists/dcc/nuke/initialize-the-workfile.md) and [After Effects](../artists/dcc/after-effects/initialize-the-workfile.md) show how. Your part is to say when it's used.

## Assign it to a task

Let's give every lighting task in Maya the same start.

1. Open the project settings, and choose the **Maya** addon.
2. Find the **Templated workfile build settings**, and add a profile.
3. Choose the task type **Lighting**.
4. Enter the path of the template. Use a root, such as `{root[work]}/templates/lighting.ma`, so it works on every system.

You can be more precise with task names, folder types or folder paths. The first profile that fits is used, so put special cases at the top.

## Decide when it's built

An artist can always build it by hand, with **AYON → Template Builder → Build Workfile from template**.

It can also happen by itself. Turn on the creation of the first work file in the profile. Then, if a task has no scene yet, AYON builds one before the application opens. Existing scenes are never touched.

## One template for every shot

A placeholder can load what's **linked** to a shot. If production has noted [which assets are in which shot](../production/build-the-shots-and-assets.md#say-which-asset-is-in-which-shot), a single layout template loads the right characters and sets for each of them.

In the placeholder, choose **Linked folders** as the builder type, and the link type your studio uses.

Test it with a shot that has links **and** with one that has none.

## Learn more

- [Template builder](../../reference/pipeline/template-builder.md): every placeholder option.
