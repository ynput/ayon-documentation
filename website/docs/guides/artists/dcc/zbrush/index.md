---
title: "Working with ZBrush"
sidebar_label: "ZBrush"
description: "How to work with AYON in ZBrush: save, publish and load your first sculpt, choose the subdivision level, and keep AYON's data safe."
icon: zbrush
help_article: 2471745
guide_for: zbrush
---

# Working with ZBrush

AYON adds a menu to ZBrush, so you can save your sculpts, bring in base meshes and hand your model over to the next artist.

## Quick Start

<Columns widths="68 32">
<Column>

Start ZBrush from the AYON launcher, on the asset you want to sculpt. AYON remembers that task, and calls it your **context**. You can drag the **AYON** menu to wherever it suits you.

Open **Work Files...** and click **Save as**. The name, the version and the folder are filled in for you.

Is there a base mesh? Open **Load...**, right-click it and choose **MeshLoader**. Then sculpt.

To share it, select the subtool, open **Publish...**, create a **Model** and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The AYON menu in ZBrush](../assets/zbrush/zbrush-03.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

Yes: always open and save with **Work Files...**, not with ZBrush's File menu. AYON keeps what it knows about your sculpt in a folder next to the file, called `.zbrushmetadata`. If you save another way, or delete that folder, AYON forgets your products.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/zbrush/publishing-and-loading">Publish a sculpt at the level you choose, and load and update base meshes.</Card>
</Cards>

## Learn more

- [ZBrush addon](../../../../reference/addons/zbrush/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/zbrush/pipeline.md): every product, loader and publish check.
