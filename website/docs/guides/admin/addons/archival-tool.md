---
title: "Archiving projects"
sidebar_label: "ArchivalTool"
description: "How to free up storage with the AYON ArchivalTool: decide what to keep, analyze a project, check the report, and delete safely."
icon: archival-tool
help_article: 7924402
guide_for: archival-tool
---

# Archiving projects

A shot with a hundred versions of its render uses a hundred times the space, and you'll never look at ninety of them again. The ArchivalTool finds them and removes them.

:::note

The ArchivalTool needs a subscription that includes it. Then add it to your production bundle, see [Install and update addons](../install-and-update-addons.md).

:::

:::danger

It deletes files from your storage, and there's no undo. Try it on a test project first, and have a backup.

:::

**In short**

1. [Decide what stays](#1-decide-what-stays). Change the default profiles first, because they delete.
2. [Analyze a project](#2-analyze). Nothing is deleted yet.
3. [Read the report](#3-read-the-report), and adjust it.
4. [Delete](#4-delete).

## 1. Decide what stays

In the addon's settings, there are profiles for two areas. Each already has one, called `default`. It matches **everything**, and it deletes. So change these two before you do anything else.

**Published files:** which products, and how many of the **last versions** to keep. A good start is `render` with two. Then decide if only the **files** go, or also the entries in AYON. If you keep the entries, you can still see that the version existed.

**Work files:** which folders, and whether to delete only what AYON has made, or also what artists put there. Be careful with the second one. There may be references in it that nobody has a copy of.

![A profile for published files](assets/archival-tool/archival-tool-06.webp)

If you want to keep the remaining files somewhere else, turn on **Copy kept files** and enter a folder. That gives you a small archive of the project.

## 2. Analyze

Nothing is deleted in this step.

In the web app, select the project's folder, or just one sequence, and run **Analyse in Archival Tool** from its actions. It runs on your computer, so the AYON launcher has to be running.

## 3. Read the report

Open the **Archival Tool** page of the project. When the report says `analyse_finished`, click **Details**.

![A report](assets/archival-tool/archival-tool-04.webp)

Look at what it would remove, and how much space you'd get. If it's too much, or too little, click **Update config** and change it for this report only.

## 4. Delete

Click **Run**. When it's done, the report says `delete_finished`.

It doesn't run by itself. Put it in your calendar, for example after each delivery. If you'd rather use a script, the [commands](../../../reference/addons/archival-tool/index.md) do the same two steps.

## Learn more

- [ArchivalTool settings](../../../reference/addons/archival-tool/settings.md): every option of the profiles.
