---
title: "Working with Silhouette"
sidebar_label: "Silhouette"
description: "How to work with AYON in Silhouette: load a plate, publish mattes, trackers and renders, and start from a template."
icon: silhouette
help_article: 9127304
guide_for: silhouette
---

# Working with Silhouette

AYON brings your plates into Silhouette, and publishes your shapes, trackers and renders for comp.

## Quick Start

<Columns widths="68 32">
<Column>

Start Silhouette from the AYON launcher, on the shot you want to work on. AYON remembers that task, and calls it your **context**.

Save your project with the Workfiles tool in the **AYON** menu. Then open **Load...**, find the plate and load it. It's added to the **project sources**, so drag it from there into your node graph.

Draw your shapes in a Roto node. To share them, select that node, open the Publisher, create **Matte Shapes** and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The AYON menu in Silhouette](../assets/silhouette/silhouette-01.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

No. Set up your nodes the way you like. In Silhouette, one node can even hold several products, for example the shapes and the trackers of the same Roto node.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/silhouette/publishing-and-loading">Publish shapes, trackers and renders, and load plates and other artists' roto.</Card>
<Card icon="start" title="Initialize the workfile" href="/docs/guides/artists/dcc/silhouette/initialize-the-workfile">Match the project to the shot, or start from a template with the plate already loaded.</Card>
</Cards>

## Learn more

- [Silhouette addon](../../../../reference/addons/silhouette/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/silhouette/pipeline.md): every product, loader and publish check.
