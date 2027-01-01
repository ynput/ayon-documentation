---
title: "OpenUSD in Maya"
sidebar_label: "OpenUSD"
description: "How to work on USD assets and shots in Maya with AYON: publish a model, add a look or a shot layer, and load USD into a proxy shape."
icon: maya
help_article: 7468381
---

# OpenUSD

In USD, you rarely publish a finished asset or shot. You publish **your layer**, and AYON adds it to the asset or shot that everyone shares.

So for each publish, you answer two questions: **which asset or shot** does this belong to, and **which department layer** is it? The model goes to the `model` layer of `usdAsset`, and the lighting to the `lighting` layer of `usdShot`.

You need Maya 2023 or newer, with a recent MayaUSD plugin.

## Publish a model

This one starts from regular Maya geometry.

Select your model and create a **Maya USD: Model**. Leave **Create asset hierarchy** on, and AYON groups the geometry the way a USD asset should be.

![The model in its asset hierarchy](../../openusd/assets/maya/geo-hierarchy.webp)

In the Publisher, set the target product to `usdAsset`, and publish. You get your model, the model layer and the asset. **`usdAsset` is the one to load.**

## Add a look

From here on, you work on the USD stage itself, in a layer of your own.

**Make a layer.** In the USD Layer Editor, choose **Create → Stage with New Layer** and save it. Add an **Xform** at the top, give it the name of your asset, and make it the default prim. Everything you add goes under it. Otherwise, the asset can't find it later.

**Load the asset.** Load `usdAsset` with **Load USD to Maya Proxy**. Right-click it in the Layer Editor, choose **Load Sublayers...** and pick your layer. Then click the target icon next to it, so that your changes are written there.

![Your layer set as the target](../../openusd/assets/maya/maya-13.webp)

**Work.** Add your materials and assign them, for example in LookDevX.

**Publish.** Create a **Maya USD Export Layer** with the variant `lookMain`. In the Publisher, choose your layer, set the target product to `usdAsset`, **Initialize as** to `asset` and the department layer to `look`. The next version of the asset has the model and your look.

:::caution

Textures aren't copied along with a look layer. Keep them in a place that everyone can reach.

:::

## Work on a shot

A shot works like a look, with two differences: the target is `usdShot`, and you don't need a root prim.

If the shot has been published before, load it first and add your new layer to it, so you light the shot as it is today.

![Working on top of a published shot](../../openusd/assets/maya/maya-22.webp)

## What Maya can't do yet

Rigs can't be published as USD, and neither can assemblies made of other USD assets. You can build an assembly [in Houdini](../houdini/openusd.md).

## Learn more

- [The contribution workflow](../../openusd/contribution-workflow.md): how the layers of all departments come together.
