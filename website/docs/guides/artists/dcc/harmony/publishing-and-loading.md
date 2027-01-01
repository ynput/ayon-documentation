---
title: "Publishing and loading in Harmony"
sidebar_label: "Publishing and loading"
description: "How to publish renders, templates and palettes from Harmony with AYON, and load and update images and templates."
icon: harmony
---

# Publishing and loading

AYON opens one window at a time in Harmony. If a tool doesn't open, look for another one that's still waiting to be closed.

## Publish a render

**Create the product.** Select the node you want to render, open **AYON → Create...**, choose **Render** and keep **Use selection** on. AYON adds a Write node after it.

**Publish.** Open **AYON → Publish...**, write what changed and click **Publish**. You get a PNG sequence and a review.

If a check stops you, the report says why, and often has a button to repair it. After that, refresh and publish again.

The node stays in your scene. Next time, you only publish.

## Share a template

A rigged character or a cut-out setup is worth using again. Select its nodes and create a **Template**. AYON draws a backdrop around them, and what's on the backdrop is the template. When you publish, those nodes, whatever they depend on and their backdrops all go into the template.

## Share a palette

There's nothing to create. The palettes in your scene are published along with your other products. Your studio can limit that to certain tasks.

## Load images and templates

Open **AYON → Load...** and right-click what you need.

![Loading an image](../assets/harmony/harmony-03.webp)

- **Images** come in as Read nodes. They're green when they're up to date, and red when there's a newer version. Update them in **AYON → Manage...**.
- **Templates** you load with **Load Template** can be updated from the Scene Inventory, like images. Templates you import are yours after that, so a new version doesn't reach them.

## No AYON menu?

It can go missing if you click while Harmony is still starting. Open the **Script Editor**, find `TB_sceneOpened.js`, and run its `start` function.
