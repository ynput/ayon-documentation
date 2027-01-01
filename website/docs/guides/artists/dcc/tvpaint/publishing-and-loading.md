---
title: "Publishing and loading in TVPaint"
sidebar_label: "Publishing and loading"
description: "How to publish render layers and render passes from TVPaint with AYON using color groups, and load and update images."
icon: tvpaint
---

# Publishing and loading

A drawn character is often a dozen layers in the timeline: lines, colors, shadows, a mouth. Compositing doesn't want a dozen, but it doesn't want just one either.

AYON gives you two levels. A **render layer** is everything that belongs together, such as the character. A **render pass** is a part of it, such as the line art.

## Publish layers for compositing

Let's do it with a character and a background.

**Color the layers.** Give all the layers of the character the same color group, for example yellow, and those of the background another one.

![Layers in color groups on the timeline](../assets/tvpaint/tvpaint-10.webp)

The button for the color group is in the bottom left corner of the timeline.

![The color group button](../assets/tvpaint/tvpaint-08.webp)

**Create the render layers.** Select a yellow layer, open the Publisher and create a **Render Layer**. Call the variant `Hero`, and AYON renames the color group to match. Do the same for the background, for example with `BG`.

![Creating a render layer](../assets/tvpaint/tvpaint-07.webp)

**Publish.** You get two image sequences, `Hero` and `BG`. If you add a layer to the character later, give it the yellow color, and it's in the next version.

## Split a layer into passes

Compositing may want to treat the lines and the colors differently. Select the layers with the color, create a **Render Pass**, call it `Color` and choose `Hero` as its render layer. Then do the same for the lines.

![Creating a render pass](../assets/tvpaint/tvpaint-11.webp)

If you don't see your render layer in the list, refresh the Publisher.

:::danger Name your layers first

Once a layer is part of a pass, don't rename it. AYON finds it by its name, so you'd have to delete the pass and create it again.

:::

## Load images

Open **Load** and right-click an image, a render or a background, and choose **Load Image**. It's added as a new layer. **Import Image** does the same, but AYON doesn't keep track of it.

![Loading an image](../assets/tvpaint/tvpaint-13.webp)

**Scene inventory** in the AYON panel shows what you've loaded, and updates it when there's a new version.
