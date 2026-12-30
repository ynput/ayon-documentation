---
title: "Share the edit in DaVinci Resolve"
sidebar_label: "Share the edit"
description: "How to publish a DaVinci Resolve timeline as an editorial package with AYON, and load one to continue the edit."
icon: resolve
---

# Share the edit

Sometimes you want to hand over the edit itself, and not the shots. An **editorial package** holds the timeline, links to its media, and a video of the whole thing.

## Publish a package

**Create the product.** Select the timeline in the **media pool**, open **AYON → Create...** and choose **Editorial Package**. Check the folder and the task, and name the variant, for example `Rough`.

![Creating an editorial package](../assets/resolve/resolve-14.webp)

**Publish.** AYON renders the timeline to a reference video, so give it a moment, and publishes the video with an OTIO file.

If you want shot names and timecode in that video, use Resolve's own burn-ins.

:::caution

AYON keeps its data in the **VFX Notes** of the timeline in the media pool. Don't edit or clear that field.

:::

## Continue someone's edit

Open **AYON → Load...** and load the package with **Load as Timeline**. You get the timeline with its clips, in a bin of its own. It's already set up as a product, so when you're done, you just publish it as the next version.
