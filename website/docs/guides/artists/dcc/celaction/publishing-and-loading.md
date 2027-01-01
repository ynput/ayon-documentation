---
title: "Submit your scene in CelAction"
sidebar_label: "Submit your scene"
description: "How to submit a CelAction2D scene with AYON: the render options, what gets published, and how versions continue."
icon: celaction
---

# Submit your scene

In CelAction, submitting is publishing. One command saves the scene, publishes it and sends the render to the farm.

## Submit

:::warning

This needs a publish window that your studio has added, see [Quick Start](index.md#quick-start).

:::

**Open the submit dialog.** The resolution of your shot is already filled in. Depending on your studio's settings, the frame range, the resolution and the chunk size you choose here are used instead of those of the shot. That's handy when you only want a few frames.

**Submit.** CelAction saves the scene, and the publish window opens.

**Publish.** There's nothing to create. You'll find two products:

- the **workfile**: your scene.
- the **render**: the frames the farm will make.

Write what changed and click **Publish**. The farm renders, and AYON publishes the frames when it's done.

## Keep going

After a publish, AYON saves your scene as the next version. Start CelAction from the launcher again, and you continue with that one.

## Use other artists' work

There's no Loader in CelAction. To get an image from the project, open the Loader from the AYON tray icon, find it and copy its path or the file. Then import it the way you normally do.
