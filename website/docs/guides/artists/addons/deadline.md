---
title: "Rendering on the farm"
sidebar_label: "Deadline"
description: "What happens when you publish to Deadline from AYON, how to change priority and frames, fix single frames, and save licenses in Houdini."
icon: deadline
help_article: 8138091
guide_for: deadline
---

# Rendering on the farm

Choose **Farm Rendering** when you publish, and your computer is free again after a few seconds. Here's what happens then, and what you can do about it.

## What gets sent

AYON sends **two jobs** to Deadline:

1. The **render job** makes the frames.
2. The **publish job** waits for it. It then publishes the frames and makes the preview.

![The two jobs in Deadline](assets/deadline/deadline-02.webp)

So your version appears in AYON when the *second* job is done. If the frames are there but the version isn't, look at the publish job. That's usually where the answer is.

## Change how it's rendered

The options are in the Publisher, when you select your render. Which ones you see depends on your studio.

![The Deadline options in the Publisher](assets/deadline/deadline-04.webp)

- **Priority:** a higher number goes first. Be nice.
- **Group** and **pool:** which machines may take it, for example only those with a GPU.
- **Frames Per Task:** how many frames a machine renders in one go. Use more for quick frames, and fewer for slow ones.

## Render only some frames

Under **Use Custom Frames**, you can choose:

- **Custom Frames Only**, for a test. Type `1001, 1050, 1100`, or `1001-1100x10` for every tenth frame.
- **Reuse from Last Version**, for a repair. Type the broken frames. AYON renders those and takes the others from the last version, so your new version is complete.

![Repairing frames of the last version](assets/deadline/deadline-08.webp)

A repair can't make the shot longer. For more frames than last time, render it again.

If you render only a few frames, the preview has gaps. Your studio decides if they're filled with the nearest frame, with black, or with the last version.

## One job has to wait for another

Suppose your render needs a cache that's also on the farm. AYON sends them as separate jobs, and they don't know about each other. Either publish the cache first and wait, or set the dependency by hand in Deadline.

## Save licenses in Houdini

A Houdini render normally keeps a Houdini license busy on every machine. Choose **Farm Export & Farm Rendering**, and Houdini only writes the scene files. The renderer does the rest without it. You then see three jobs instead of two.

## Learn more

- [Deadline addon](../../../reference/addons/deadline/index.md): what the addon adds and how it is set up.
- [Set up Deadline](../../admin/addons/deadline.md): the setup, for admins.
