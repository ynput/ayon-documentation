---
title: "Set up slates with the Slate Editor"
sidebar_label: "Slate Editor"
description: "How to add slates to reviews with the AYON Slater addon: designing a slate in the Slate Editor with template keys, uploading it to the server, the profiles that use it, and the tag of the review outputs."
icon: slater
help_article: 2723500
guide_for: slater
---

# Set up slates with the Slate Editor

A slate is the first frame of a review, with the name, version and other data of the shot. To add slates with AYON:

1. [Add the Slater addon to the production bundle](#add-the-slater-addon-to-the-production-bundle).
2. [Design a slate in the Slate Editor](#design-a-slate-in-the-slate-editor), or use the default one, `ayon_default`.
3. [Upload the slate to the AYON server](#upload-the-slate-to-the-ayon-server). Only uploaded slates can be used.
4. [Choose which publishes get the slate](#choose-which-publishes-get-the-slate). By default, only those of the Tray Publisher.
5. [Tag the review outputs that get the slate](#tag-the-review-outputs-that-get-the-slate) with `slate-frame`.

## Add the Slater addon to the production bundle

Install the **Slater** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Design a slate in the Slate Editor

Select a shot in the web app or the Launcher, and run the action **Slate Editor**. It opens on your workstation, so the AYON launcher has to be running. The preview uses the data of this shot, so choose one with a long name.

![The Slate Editor](assets/slate-editor/slate-editor-01.webp)

Start from the slate on the server, with **File > Download Layout...**. Add texts, images, lines, rectangles and color bars from the toolbar.

A text can have template keys, which are filled from the shot:

```text
{project[name]}  {folder[name]}
{task[name]}, {user}
{fps} fps
```

The editor suggests keys while you type, and **Preview** shows the result. A key that can't be filled stays as it is.

![Suggestions while typing](assets/slate-editor/slate-editor-04.webp)

For images, **Apply Colorspace** converts the image together with the slate. Turn it on for a logo, and off for a thumbnail, which already has the right colors.

The shortcuts are in [Slate Editor](../../../reference/addons/slater/slate-editor.md).

## Upload the slate to the AYON server

Use **File > Upload Layout...**. The slate can then be chosen in the settings.

## Choose which publishes get the slate

<SettingLocation uri="ayon+settings://slater/publish/ExtractGeneratedSlates" scope="studio project" />

The default profile applies to the host `traypublisher` only. For the applications, change its **Host names**, or add a profile. In the profile, add a slate under **Slates**, with a name and your **Slate template**.

**Representation Flow** decides whether the slate is added to the review itself or to a copy of it, see [Slate definition](../../../reference/addons/slater/settings.md#slate-definition).

## Tag the review outputs that get the slate

In the Core settings, open [Extract Review](../../../reference/addons/core/settings.md#extract-review) and add the tag `slate-frame` to the outputs that get a slate. Without the tag, there is none. Then publish one shot, and check the first frame of its review.

## Learn more

- [Slater addon](../../../reference/addons/slater/index.md)
- [Slater addon settings](../../../reference/addons/slater/settings.md)
