---
title: "Rendering in Blender"
sidebar_label: "Rendering"
description: "How to publish renders from Blender with AYON: view layers, passes, the compositor output and farm rendering."
icon: blender
---

# Rendering

In Blender, AYON sets up the outputs for you. You decide what to render, and leave the paths alone.

## Publish a render

**Set up your layers.** Use **View Layers** to separate things like the character and the background, and turn on the passes you want in each.

**Create the product.** Open **AYON → Create...** and choose **Render**. AYON adds a **File Output** node to the compositor, with every view layer and pass connected.

![The render product and its File Output node](../assets/blender/blender-15.webp)

**Publish.** AYON sends two jobs to Deadline. The first renders, and the second publishes the frames and makes the preview. You can keep working in the meantime.

Changed your view layers or passes afterwards? Check the File Output node before you publish again, because that's what gets rendered.

:::caution Blender 5

Rendering through AYON is made for Blender 4.5 LTS. Blender 5 changed how the compositor works, and isn't supported yet.

:::
