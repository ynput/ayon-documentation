---
title: "Working with Marvelous Designer"
sidebar_label: "Marvelous Designer"
description: "How to work with AYON in Marvelous Designer and CLO: load an avatar, publish garments and fabrics, and handle several garments and texture maps."
icon: marvelous-designer
help_article: 3284682
guide_for: marvelous-designer
---

# Working with Marvelous Designer

AYON brings characters into Marvelous Designer as avatars, and hands your garments and fabrics over to the rest of the team. Everything here works in CLO too.

## Quick Start

<Columns widths="68 32">
<Column>

Start Marvelous Designer from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**.

Open the AYON window with **Plugins → Plug-in → ayon_plugins**. If it isn't in the list yet, see [Add the AYON menu](publishing-and-loading.md#add-the-ayon-menu).

Save your scene with **Workfile...**. Then open **Load...** and right-click your character to bring it in as an avatar.

Fit your patterns to it. When the garment is ready, open **Publisher...**, create a **Model** and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The AYON window in Marvelous Designer](../assets/marvelous-designer/marvelous-designer-04.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

Yes, one thing: **one garment per file.** Marvelous Designer always exports all the patterns in the scene, so a shirt and a jacket in the same file become one product.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/marvelous-designer/publishing-and-loading">Publish garments and fabrics, split an outfit into pieces, and share the texture maps.</Card>
</Cards>

## Learn more

- [Marvelous Designer addon](../../../../reference/addons/marvelous-designer/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/marvelous-designer/pipeline.md): every product, loader and publish check.
