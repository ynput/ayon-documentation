---
title: "Working with TVPaint"
sidebar_label: "TVPaint"
description: "How to work with AYON in TVPaint: save your scene, mark layers with color groups, and publish render layers, passes and a review."
icon: tvpaint
help_article: 8337707
guide_for: tvpaint
---

# Working with TVPaint

AYON publishes your animation from TVPaint in the pieces that compositing needs, and it knows those pieces by their **color group**.

## Quick Start

<Columns widths="68 32">
<Column>

Start TVPaint from the AYON launcher, on the shot you want to animate. AYON remembers that task, and calls it your **context**. If TVPaint asks to allow a connection, click **Yes**. It asks every time. The AYON panel is in **Windows → Plugins → AYON**.

Save your scene with the Workfiles tool, and draw.

To let the others watch it, open the Publisher. A **review** with all the visible layers is already in the list, so just click **Publish**. What you publish is called a **product**, and each publish adds a new version of it.

To give compositing the layers, you mark them with colors first. [Publish layers for compositing](publishing-and-loading.md#publish-layers-for-compositing) shows how.

</Column>
<Column>

![The AYON panel in TVPaint](../assets/tvpaint/tvpaint-05.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

For a review, no. For compositing, yes: layers with the same **color group** are rendered together, so your colors decide what comes out.

:::

:::note First time on this machine?

Windows asks if it may copy a few files into TVPaint. Choose **Replace the file in the destination**, then **Continue**. That installs the AYON panel.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/tvpaint/publishing-and-loading">Turn color groups into render layers, split them into passes, and load images into your scene.</Card>
</Cards>

## Learn more

- [TVPaint addon](../../../../reference/addons/tvpaint/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/tvpaint/pipeline.md): every product, loader and publish check.
