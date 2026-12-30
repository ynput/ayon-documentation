---
title: "Working with Substance Painter"
sidebar_label: "Substance Painter"
description: "How to work with AYON in Substance Painter: start from a published model, publish your textures, and switch to a new version of the mesh."
icon: substance-painter
help_article: 2948998
guide_for: substance-painter
---

# Working with Substance Painter

AYON starts your painting from the published model, keeps the mesh up to date, and publishes your textures as separate maps.

## Quick Start

Start Substance Painter from the AYON launcher, on the asset you want to texture. AYON remembers that task, and calls it your **context**.

A project always needs a mesh, so begin there. **Without a project open**, choose **AYON → Load...**, right-click the model and choose **Load Mesh**. The New Project window opens with your model already filled in.

Save the project with the Workfiles tool in the **AYON** menu, and paint.

To share your textures, open **AYON → Publish...**, create **Textures**, choose the export preset and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it. Every map becomes a product of its own.

:::tip Does AYON need a specific way of doing things?

Only that you load the mesh through AYON. Then it can tell you when the model has changed.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/substance-painter/publishing-and-loading">Publish texture sets with the right preset, and move your painting to a new model.</Card>
</Cards>

## Learn more

- [Substance Painter addon](../../../../reference/addons/substance-painter/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/substance-painter/pipeline.md): every product, loader and publish check.
