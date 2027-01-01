---
title: "Working with Blender"
sidebar_label: "Blender"
description: "How to work with AYON in Blender: save, publish and load your first product, and find the walkthroughs for models, rigs, scenes, rendering and USD."
icon: blender
help_article: 2501380
guide_for: blender
---

# Working with Blender

AYON adds a menu to Blender, where you save your files, publish your work and bring in what others made.

## Quick Start

Start Blender from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**. It also sets the frame rate, the resolution and the frame range of your shot.

Save your scene with **AYON → Work Files...** and **Save as**. AYON takes care of the folder and the file name. For quick saves in between, Ctrl+S is fine.

Now publish something. Select Suzanne, open **AYON → Create...**, choose **Model** and click **Create**. Then click **Publish**, and you have version 1 of your model. What you publish is called a **product**, and each publish adds a new version of it.

To see what the others see, open **AYON → Load...**, find your model and right-click it. You can **append** it or **link** it. **AYON → Manage...** then shows which version you're using, and lets you update it.

![The AYON menu in Blender](../assets/blender/blender-01.webp)

:::tip Does AYON need a specific way of doing things?

Hardly. It adds a collection called `AYON INSTANCES` to the Outliner, and keeps track of your products there. Leave it in the scene, and organize the rest as you like.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/blender/publishing-and-loading">Publish models, rigs, animation and whole scenes, and append or link what others published.</Card>
<Card icon="movie" title="Rendering" href="/docs/guides/artists/dcc/blender/rendering">Publish view layers and AOVs through the farm, without setting up output paths.</Card>
<Card icon="layers" title="OpenUSD" href="/docs/guides/artists/dcc/blender/openusd">Publish a model as a USD asset that other departments can build on.</Card>
</Cards>

## Learn more

- [Blender addon](../../../../reference/addons/blender/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/blender/pipeline.md): every product, loader and publish check.
