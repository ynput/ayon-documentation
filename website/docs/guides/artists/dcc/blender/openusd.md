---
title: "OpenUSD in Blender"
sidebar_label: "OpenUSD"
description: "How to publish models as USD from Blender with AYON, prepare the asset hierarchy, and load USD back into Blender."
icon: blender
help_article: 3465156
---

# OpenUSD

From Blender, you can give a USD asset its **model**. The other departments then add their own layers to it, for example the look in Houdini or Maya.

That's also where it ends. Blender turns USD into its own objects and can't edit layers, so looks and shot layers are made in another application.

## Publish a model

**Create the product.** Select your objects and create a **USD** product. Turn on **Create asset hierarchy**, and AYON groups them the way a USD asset should be.

![The asset hierarchy in the Outliner](../../openusd/assets/blender/blender-06.webp)

**Say where it goes.** In the Publisher, set the target product to `usdAsset`, **Initialize as** to `asset` and the department layer to `model`.

![The USD options in the Publisher](../../openusd/assets/blender/blender-07.webp)

**Publish.** You get three products: your model, the model layer of the asset, and the asset itself. The others load **`usdAsset`**.

:::tip A strange light in your asset?

Blender exports the background of the world as a light. Before you publish, remove it in **World Properties → Surface → Background**.

:::

## Load USD

Choose **Load Cache (usd)** in the Loader. The USD becomes regular Blender objects, in its default variant.

## Learn more

- [The contribution workflow](../../openusd/contribution-workflow.md): how the layers of all departments come together.
