---
title: "Working with Substance Designer"
sidebar_label: "Substance Designer"
description: "How to work with AYON in Substance Designer: save your package, publish textures and SBSAR files, and load textures into a graph."
icon: substance-designer
help_article: 8280887
guide_for: substance-designer
---

# Working with Substance Designer

AYON publishes your materials from Substance Designer as texture maps or as an SBSAR, and brings published textures into your graphs.

## Quick Start

Start Substance Designer from the AYON launcher, on the asset you want to work on. AYON remembers that task, and calls it your **context**.

**Save first.** Your studio may have a graph ready for you, but it's in a temporary file. Use the Workfiles tool in the **AYON** menu to save it before you start.

Build your material. To share it, open **AYON → Create...**, choose **Textures**, pick the graph and the outputs, and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it. Every map becomes a product of its own.

![Creating textures from a graph](../assets/substance-designer/substance-designer-04.webp)

:::tip Does AYON need a specific way of doing things?

Not in your graphs. Just leave the **AYON metadata** of the package alone, because that's where AYON keeps your products.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/substance-designer/publishing-and-loading">Decide between textures and SBSAR, and use published textures in your graphs.</Card>
</Cards>

## Learn more

- [Substance Designer addon](../../../../reference/addons/substance-designer/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/substance-designer/pipeline.md): every product, loader and publish check.
