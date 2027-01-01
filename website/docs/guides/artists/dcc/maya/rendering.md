---
title: "Rendering in Maya"
sidebar_label: "Rendering"
description: "How to publish renders from Maya with AYON: render layers, fixing render settings, farm and tile rendering, turntables attached to a model, and shared render setups."
icon: maya
---

# Rendering

AYON follows your **render layers**. Each layer in Render Setup becomes a product, with its AOVs.

## Publish a render

**Match the scene to the shot.** **Frame Range** and **Resolution** under **AYON → Set workfile attributes** take both from your task.

**Create the product.** Open **AYON → Create...** and choose **Render**. You get a set with one entry for each render layer. If you had no layers, AYON makes one called `Main`. New layers show up in the set by themselves.

![The render set and its layers](assets/maya-25.webp)

AYON also sets the image format and the file name prefix. Leave the prefix alone, because that's how AYON finds your frames.

**Publish.** The render goes to the farm. When it's finished, a second job publishes the frames and makes a preview of the beauty.

Don't want to render a layer this time? Delete its entry from the set. The layer itself stays in Render Setup.

## When a check stops you

Two errors are common in a new scene, and neither takes long:

- **A default camera is renderable.** Remove `persp` from the layer's render settings, and add your own camera.
- **The render settings are wrong.** Usually, animation is off. Choose a frame and animation format other than single frame in the **Common** tab, or let **Repair** do it.

![The render settings error with its Repair button](assets/maya-invalid-render-settings.webp)

## Split a heavy frame

If one frame takes hours, turn on **Render Frames In Tiles** on the render product and choose how many tiles you want in X and Y. The farm renders the tiles on different machines and puts them back together before publishing.

## Attach a render to a model

A rendered turntable belongs with the model it shows. Create both products in the same scene, then drag the model set into the `LAYER_` set of the render. After the farm is done, the frames are added to that version of the model.

## Reuse your render settings

To give every shot of a sequence the same settings, create a **Render Setup Preset** and publish it. The others load it with **Load RenderSetup template**.

:::caution

Loading a preset replaces all the render settings of the scene.

:::
