---
title: "Freeze a project"
sidebar_label: "Freeze a project"
description: "How to keep one AYON project on fixed addon versions with a project bundle while the studio moves on."
help_article: 0782429
---

# Freeze a project

Six weeks before the delivery of a feature film, the studio wants to update Maya. The film shouldn't notice. So you freeze it.

## Freeze it

Open the project settings, choose the project, and click the **lock** at the top of the addon list.

![The button to freeze a project](../../reference/web-ui/assets/project-bundle/lock-button.png)

You see the versions that production uses today. For a normal freeze, keep them and click **Freeze**.

From now on, the project has its own bundle, and artists get it automatically when they start something in that project.

## Change one addon later

Frozen doesn't mean stuck. If a bug has to be fixed, click the lock again, choose the newer version of that one addon, and click **Update Freeze**.

For each addon, you can choose:

- **A version:** stays, whatever the studio does.
- **Inherit:** follows the studio.
- **Disable:** off, for this project only.

:::caution Not everything can be frozen

Some addons always follow the studio, and aren't in the list. And AYON **doesn't check** if the versions you choose go together. Test it with a publish.

:::

## Let it go

When the film is delivered, click the lock and choose **Unfreeze**. The project goes back to the studio's bundle, and keeps its own settings.

Don't freeze every project just in case. Each one is something you have to look after.
