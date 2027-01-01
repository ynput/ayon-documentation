---
title: "Publishing and loading in Photoshop"
sidebar_label: "Publishing and loading"
description: "How to publish a whole Photoshop document or chosen layers with AYON, fix publish errors, and load and update images as smart objects."
icon: photoshop
---

# Publishing and loading

Before you publish, there's one question: do the others need **the picture**, or **its parts**?

## Publish the picture

Say you've painted a concept that the modeler needs.

**Create the product.** Click **Publish...** in the panel and choose **Image** on the **Create** tab. Turn off **Create only for selected**, so that all your layers go in, and click **Create**. AYON puts them in a group. The locked **Background** layer can't be grouped, so unlock it first.

Your studio may have set this up already. Then the image is in the list by itself.

**Publish.** On the **Publish** tab, you'll find three things in the list:

![The Publisher with its products](../assets/photoshop/photoshop-07.webp)

- **image:** your artwork.
- **review:** a small preview, for people who only want to look at it.
- **workfile:** a copy of your document.

Switch off what you don't need, write what changed and click **Publish**. The modeler can now load your concept.

## Publish separate layers

Say compositing wants the character and the background as two images. Select both layers, click **Publish...** and choose **Image** on the **Create** tab, with **Create separate instance for each selected** turned on.

![The options for images](../assets/photoshop/photoshop-08.webp)

Each layer goes into a group of its own, with a ℗ in the name, so you can always see what will be published.

![Layers marked for publishing](../assets/photoshop/photoshop-10.webp)

Two more options are worth knowing:

- Turn off **Create separate instance for each selected** to get the selected layers in **one** image. AYON puts them in a group.
- Turn on **Use layer name in product** to name the images after your layers.

You only do this once. After the next brush stroke, just publish again.

## If AYON stops you

Nothing has been published yet. The report says what's wrong, and often has a **Repair** button.

![A failed check with its Repair button](../assets/photoshop/photoshop-12.webp)

## Use someone else's image

Click **Load...**, right-click the image and choose a format. It comes in as a smart object.

![Loading an image](../assets/photoshop/photoshop-14.webp)

When a newer version is published, open **Manage...** and update it. Your masks and adjustments on it stay.

:::caution

Don't rasterize a loaded layer. AYON can't update it after that.

:::
