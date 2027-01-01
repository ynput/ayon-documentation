---
title: "Control access"
sidebar_label: "Control access"
description: "How to control who sees and changes what in AYON: access levels, access groups, freelancers, coordinators and exceptions per project."
help_article: 2635883
---

# Control access

AYON asks two questions about everyone: *what kind of user is this?* and *which group are they in, in this project?*

## The kind of user

- **Admins** can do everything, including addons, bundles and the server.
- **Managers** run productions. They see all the projects and can add people, but can't touch bundles or admins.
- **Users** can only do what their group allows, in the projects where they have one.

So groups only matter for users. If a restriction doesn't work, check first that the person isn't a manager.

## The groups you start with

- `supervisor` has no restrictions.
- `artist` can't create or delete folders, so your shot list stays the way production made it.
- `freelancer` only sees folders with a task assigned to them.

You find them in the studio settings under **Permissions**. Change them, or make your own.

![The freelancer group](assets/access/freelancer-group.webp)

## How a restriction works

Every restriction is a **list of what's allowed**. Turn it on, and everything that isn't on the list is forbidden. With an empty list, nothing is allowed.

For folders, you can say **Assigned** for *where they have a task*, or give a path, such as `/assets/props`.

Let's do some common ones.

**A vendor who only works on props.** Copy `artist`, turn on **Restrict folder read** and allow `/assets/props`. They don't even know the rest exists.

**Artists who shouldn't move deadlines.** Turn on **Restrict attribute update** and only allow what they may change, for example status and tags. Then test it with a publish, because some publishes write attributes too.

**A coordinator who cleans up the project.** AYON refuses to delete a folder that already has published products. To let a group do it anyway, turn on **Allow force delete folders** under **Project permissions**. The products and versions are deleted with the folder.

**A coordinator who can staff projects, but isn't a manager.** Make a group where **Project access** is set to **Read & Write**, and turn on **List all users**.

:::caution

*List all users* and *Create projects* aren't about a single project. AYON takes them from the group in the user's **Default projects access**, on the Users page. If the coordinator can't see anybody to add, that's why.

:::

## An exception for one project

The client of one show has strict rules. Open the **Project permissions** page in the project settings, and change the group there. The other projects keep the normal version.

## Several groups

If somebody has two groups in the same project, they **add up**. A second group can only allow more, and never take something away.

## What AYON doesn't control

Permissions are about AYON, and not about your storage. Someone who isn't allowed to see a shot in AYON may still find its files on the server. Set those rights on your file system.

Clients don't need any of this. They [join a review as guests](../production/review-with-clients.md), without an account.

## Learn more

- [Permissions](../../reference/server/permissions.md): how the layers are evaluated, and every key.
