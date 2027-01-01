---
title: "Working with 3ds Max"
sidebar_label: "3ds Max"
description: "How to work with AYON in 3ds Max: save, publish and load your first product, and find the walkthroughs for caches, cameras, renders, previews and tyFlow."
icon: 3dsmax
help_article: 6074628
guide_for: 3dsmax
---

# Working with 3ds Max

AYON adds a menu to 3ds Max, so you can save your scenes, publish your work and load what others made without leaving it.

## Quick Start

<Columns widths="68 32">
<Column>

Start 3ds Max from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**. You can always see it at the top of the **AYON** menu.

Open **AYON → Work Files...** and click **Save as**. The name, the version and the folder are filled in for you. After that, Ctrl+S is fine for quick saves.

Now publish something. Make a teapot, select it and open **AYON → Publish...**. On the **Create** tab, choose **Model** and click **Create**. Then click **Publish**, and you have version 1 of your model. What you publish is called a **product**, and each publish adds a new version of it.

To see what the others see, open **AYON → Load...**, find your model and right-click it. **AYON → Manage...** then shows which version you're using, and lets you update it.

</Column>
<Column>

![The AYON menu in 3ds Max](../assets/3dsmax/3dsmax-03.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

No. Build your scene the way you like. You select what you want to share, and the rest of the scene stays with you.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/3dsmax/publishing-and-loading">Publish models, caches, cameras and whole scenes, and load what others published.</Card>
<Card icon="movie" title="Rendering and previews" href="/docs/guides/artists/dcc/3dsmax/rendering-and-previews">Send renders with their AOVs to the farm, and publish a preview of your animation.</Card>
<Card icon="grain" title="tyFlow" href="/docs/guides/artists/dcc/3dsmax/tyflow">Publish tyFlow caches and point clouds, and load them in another scene.</Card>
</Cards>

## Learn more

- [3ds Max addon](../../../../reference/addons/3dsmax/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/3dsmax/pipeline.md): every product, loader and publish check.
