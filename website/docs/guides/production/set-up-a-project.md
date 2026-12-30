---
title: "Set up a project"
sidebar_label: "Set up a project"
description: "How to set up a project in AYON: departments, statuses, frame rate and resolution, presets, folders and archiving."
help_article: 4902206
---

# Set up a project

Creating a project takes a minute. What's worth thinking about is the list of departments and statuses, because everything you track later is counted with them.

## Create it

Go to **Home → Projects** and click **Create new project**.

![The dialog for a new project](../../reference/web-ui/assets/project/new-project.png)

The **code** is short and ends up in file names, so choose it well. The **anatomy preset** decides what the project starts with. If your studio has its own, it's already selected.

## Decide how you'll track

Open the project settings, by pressing `P` twice, and go to **Anatomy**.

**Task types are your departments.** Each one becomes a column on the Task progress page. Remove the ones you don't need, so you don't look at empty columns for a year.

**Statuses are the steps of your work.** Each has a **state**: not started, in progress, done or blocked. AYON counts the state and not the name. So you can call a status *Client loves it*, as long as its state is *done*.

![The statuses of a project](assets/setting-up-a-production/statuses.webp)

**The order matters.** A new task gets the first status in the list, so put **Not ready** or **Ready to start** at the top.

## Set what every shot inherits

Frame rate, resolution, handles and the first frame are set once for the project. Every shot takes them over, unless you give it its own value.

A slow-motion sequence at 48 FPS? Set it on the sequence, and all its shots follow.

## What you can change later

| Change | Is it safe? |
|---|---|
| Add a status, a task type or a tag | Yes, at any time. |
| Rename one | Yes, it's renamed everywhere. Tell your admin, since pipeline settings may use the old name. |
| Remove one | Only if nothing uses it. |
| Change the state of a status | Your progress figures change with it. |
| Change where files are saved or how they're named | Avoid it. Existing files don't move. |

## Do it once for all projects

If you make the same changes for every project, save them as an **anatomy preset** and mark it as primary. New projects start with it. Projects that already exist don't change, because a preset is copied and not linked.

## Keep the list tidy

After a few years, there are many projects:

- **Pin** the ones you work on, so they stay at the top.
- **Group them in folders**, for example by client. It's part of the Power Pack, and only changes the list, not the projects.
- **Archive** what's finished. Right-click the project and choose **Archive**. Nobody can work in it anymore, but everything is still there.

![Projects grouped by folder](../../reference/web-ui/assets/home-projects/group-by-folder.webp)

:::danger Deleting is forever

You can only delete a project after archiving it, and it can't be undone. All its tasks, comments and versions go. Your files on the storage stay, but AYON no longer knows them. Keep it for test projects.

:::

## A project for shared things

Trees, textures, light rigs: some work is used in every show. Create a project for it and turn on **Library**. Artists in every project can then load from it.
