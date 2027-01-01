---
title: "Rendering and previews in 3ds Max"
sidebar_label: "Rendering and previews"
description: "How to publish renders and preview animations from 3ds Max with AYON: the camera, AOVs per renderer, Deadline submission and the preview options."
icon: 3dsmax
---

# Rendering and previews

A preview is quick and made on your machine. A render goes to the farm, and AYON publishes it when the last frame is done.

## Publish a render

Set up the renderer and the render elements as usual. Save the scene, select the camera you want to render, open **AYON → Publish...** and choose **Render** on the **Create** tab.

![The render options](../assets/3dsmax/3dsmax-11.webp)

Click **Publish** to send it to Deadline. The farm renders, and a second job publishes the frames, so you can close the Publisher and keep working.

What you get depends on the renderer:

- **V-Ray, Redshift and the renderers that come with 3ds Max:** the beauty and your render elements.
- **Arnold:** only the beauty.

:::caution Changed the renderer?

Delete the render product and create a new one. The old one still has the settings of the previous renderer.

:::

## Publish a preview

For a quick look at your animation, select a camera and create a **Review**. AYON records the viewport through that camera and publishes a video.

![The preview options](../assets/3dsmax/3dsmax-19.webp)

Resolution, visual style and what's shown, such as the grid or the safe frames, are all in the options. You can change them later in the Publisher without creating the product again.
