---
title: "Build the shots and assets"
sidebar_label: "Build the shots and assets"
description: "How to fill an AYON project: numbered shots, templates, shots from the edit, and links that say which asset is in which shot."
help_article: [2451163, 1802697]
---

# Build the shots and assets

Before anyone can start, the project needs a folder for every sequence, shot and asset, and a task for every piece of work. This list is called the breakdown, and you rarely have to type it.

## Choose your way

- **There's a shot list?** [Import it from a spreadsheet](import-shots-from-a-spreadsheet.md).
- **There's an edit?** Let editorial [create the shots from the timeline](#let-the-edit-do-it).
- **You're starting from nothing?** Read on.

## Create shots in runs

On the **Overview** page, select the sequence, open **Create** and choose **Folder sequence**.

Give the first two names, `sh010` and `sh020`, and AYON understands the rest. Say how many you need, and check the preview.

![Creating a run of shots](assets/breaking-down-the-work/folder-sequence.png)

Then select all the shots, press `T` and add a task. It's added to each of them. The steps of ten leave room for the shot that the director adds later.

## Use a template

Every character needs concept, modeling, rigging and look development. Set that up once, and reuse it. Templates are part of the Power Pack.

**Make one:** build a character with its tasks, select it and run **Create template** from its actions. Turn on **Children only**, so the template has the tasks but not the character's name.

**Use it:** select the new characters, run **Apply template** and choose yours. If a folder already has some of the tasks, you can skip, merge or replace them.

It works for a whole project too. Save the folders of a good project, and apply them to the next one.

## Say which asset is in which shot

A shot list tells you that shot 40 exists. It doesn't tell you that there are three crates and a cat in it. **Links** do.

Add the **Breakdown (in)** column on the Overview page. Double-click the cell of a shot, and search for the assets that are in it.

![The assets of a shot](assets/breaking-down-the-work/breakdown-links.png)

The number next to each one says how many times it's there. For similar shots, copy the cell and paste it. **Ctrl+V** replaces what's there, and **Shift+Ctrl+V** adds to it.

This pays off quickly:

- You see which assets have to be finished before a sequence can start.
- When the cat changes, you know which shots it's in.
- A layout artist can start with a scene where [the linked assets are already loaded](../artists/dcc/houdini/initialize-the-workfile.md#load-the-right-things).

## Let the edit do it

When there's a cut, editorial can create the shots from it in [Hiero](../artists/dcc/hiero/turn-a-timeline-into-shots.md), [Resolve](../artists/dcc/resolve/turn-a-timeline-into-shots.md) or [Flame](../artists/dcc/flame/turn-a-sequence-into-shots.md). The shots come with their frame ranges, handles and plates. When the cut changes, they publish it again, and the shots are updated.

Without an editing application, the [Tray Publisher](../artists/addons/tray-publisher/shots-from-an-edit.md) does the same from an EDL.
