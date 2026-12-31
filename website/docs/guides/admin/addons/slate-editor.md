---
title: "Making slates"
sidebar_label: "Slate Editor"
description: "How to design a slate in the AYON Slate Editor, fill it with data from the shot, add thumbnails and logos, and use it when publishing."
icon: slater
help_article: 2723500
guide_for: slater
---

# Making slates

A slate is the card before the shot: name, version, date, a small picture. You design it once, and AYON fills it in for every publish.

You need the Slater addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

![The Slate Editor](assets/slate-editor/slate-editor-01.webp)

**In short**

1. [Design the slate](#design-it) with the data of a real shot.
2. [Upload it](#use-it) to the server.
3. Choose it under **Extract Slates**, and tag the reviews that get it with `slate-frame`. Both are in [Use it](#use-it).

## Open the editor

Select a shot in the web app and run **Slate Editor** from its actions, or start it from the Launcher.

Choose a **real shot**. The editor uses its data for the preview, so you see right away if a long name fits.

## Design it

Add texts, images, lines, rectangles and color bars from the toolbar, and move them where you want them. Select one to change its font, size and position on the right.

Don't start with an empty page. Use **File → Download Layout** to open one that's already on the server.

## Let AYON fill it in

Write a **key** in curly brackets instead of the real text:

```
{project[name]}  {folder[name]}
{task[name]}, {user}
{fps} fps
```

While you type, the editor suggests keys. Turn on **Preview** to see the result. A key that AYON can't fill stays as it is, so you notice typos.

![Suggestions while typing](assets/slate-editor/slate-editor-04.webp)

It works for images too. That's how you get a thumbnail of the shot on it.

## Colors of images

Each image has the option **Apply Colorspace**. Turn it on for your logo, so it looks right after the conversion. Turn it off for thumbnails, as they already have the right colors.

## Use it

**File → Upload Layout** puts it on the server. Only then can you choose it in the addon's settings, under **Extract Slates**, where you say which publishes get this slate.

Then say which reviews it goes on. In the **Core** settings, open **Extract Review**, and add the tag `slate-frame` to those outputs. Without the tag, there's no slate.

Publish one shot, and look at the first frame.

## Useful keys

| Key | What it does |
|---|---|
| `Ctrl+D` | Duplicate |
| `G` | Show the grid |
| `F` | Zoom to the selection |
| `A` | Show everything |
| `Ctrl+Z` | Undo |

## Learn more

- [Slater addon](../../../reference/addons/slater/index.md) and its [settings](../../../reference/addons/slater/settings.md)
