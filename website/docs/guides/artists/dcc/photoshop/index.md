---
title: "Working with Photoshop"
sidebar_label: "Photoshop"
description: "How to work with AYON in Photoshop: save, publish and load your first image, publish separate layers, and update loaded images."
icon: photoshop
help_article: 7712931
guide_for: photoshop
---

# Working with Photoshop

AYON adds a panel to Photoshop, where you save your documents, publish your images and bring in the work of others.

## Quick Start

<Columns widths="68 32">
<Column>

Start Photoshop from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**. If you don't see the AYON panel, open **Window → Extensions → AYON**.

Create or open a document, then click **Workfiles...** and **Save as**. The name and the folder are filled in for you. After that, Ctrl+S is fine.

Paint something, select its layer, and click **Publish...**. On the **Create** tab, choose **Image** and click **Create**. Then click **Publish**, and you have version 1. What you publish is called a **product**, and each publish adds a new version of it.

To see what the others see, click **Load...** and look for your image. When you load it, it comes in as a smart object.

</Column>
<Column>

![The AYON panel in Photoshop](../assets/photoshop/photoshop-01.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

No. There are no rules for your layers or their names. You tell AYON once which layers to publish, or your studio can have it publish the whole picture by itself.

:::

:::note No AYON panel?

The extension is usually installed for you. If it isn't in **Window → Extensions**, ask your admin to turn on the installation, or to install it on your machine.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/photoshop/publishing-and-loading">Publish the whole picture or separate layers, and load and update images as smart objects.</Card>
</Cards>

## Learn more

- [Photoshop addon](../../../../reference/addons/photoshop/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/photoshop/pipeline.md): every product, loader and publish check.
