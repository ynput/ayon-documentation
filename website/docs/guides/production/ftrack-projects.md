---
title: "Managing ftrack projects"
sidebar_label: "ftrack projects"
description: "Managing ftrack projects in AYON: Project management, Synchronization to AYON server."
icon: ftrack
help_article: 0474911
---

# Managing ftrack projects

:::info

ftrack addon is a bridge between ftrack project management tool and AYON. This documentation assumes that you are familiar with ftrack and its basic principles. If you're new to ftrack, we recommend having a thorough look at [**ftrack Official Documentation**](https://help.ftrack.com/en/).

:::

## Project management

Setting project attributes is the key to properly working pipeline.

### New Project

The best practice for creating a new ftrack project ready for AYON.

1. First of all you [create a project](http://ftrack.rtd.ftrack.com/en/stable/using/managing_projects/creating_a_new_project.html) in ftrack.
2. All the required attributes need to be populated. The easiest way to do it is by using [Prepare Project](../../addons/ftrack/index.md) action.
3. Now you can create Project hierarchy with shots, assets, tasks and others, which has specific rules. [Create Project Structure](../../addons/ftrack/index.md) action may help you with this step.
4. Last step is to synchronize project to AYON database.

   :::note

   Turn on `auto-sync` attribute on your project in ftrack. That way you'll only need to synchronise the project once and all further changes will be propagated automatically.

   :::

## Synchronization to AYON server

This process describes how data from ftrack will get into AYON server.

### How to synchronize

You can trigger synchronization manually using [Sync To AYON](../../addons/ftrack/index.md) action.

Synchronization can also be automated with AYON's [event server](../../addons/ftrack/index.md) and synchronization events. If your ftrack is [prepared for AYON](../../addons/ftrack/index.md), the project should have custom attribute `AYON auto-sync`. Check the custom attribute to allow auto-updates with event server.

:::note

Always use `Sync To AYON` action before you enable `AYON auto-sync`!

:::

:::info

Synchronization actions and events can show you interface with information when something goes differently than expected. Just read carefully what happened messages should guide you.

:::

### Synchronization rules

Required:

- entity can only contain **letters**, **numbers** and **underscore** symbols. *(In technical terms: all names must match regex:* `` ^[a-zA-Z0-9_.]$`)* ``

Not allowed:

- duplicated entity names within project (there can be only one shot with name "sh0010" in whole project for example)
- have any **Tasks** directly on the *Project* level

### Managing Entities

There are certain situations that are very hard, or even impossible to handle automatically and will have be resolved by your TD. These include

- Deleting shots and assets after some data has already been published in them.
- Re-structuring the project hierarchy when work is already being done.
- Renaming the Project

If you need to move entity or change its name it is possible only in the case when no-one has worked on it yet. Once work is in progress, you must archive the old one and create new.

## Learn more

- [ftrack addon](../../addons/ftrack/index.md): what the addon adds and how it is set up.
