---
title: "Working with Nuke"
sidebar_label: "Nuke"
description: "How to work with AYON in Nuke: load a plate, save, render and publish your first comp, and find the walkthroughs for rendering, templates and effects from Hiero."
icon: nuke
help_article: 4670584
guide_for: nuke
---

# Working with Nuke

AYON sets up your script for the shot, brings in the plates and renders, and publishes your comp with a preview for review.

## Quick Start

<Columns widths="68 32">
<Column>

Start Nuke from the AYON launcher, on the shot you want to comp. AYON remembers that task, and calls it your **context**. The frame range, the resolution and the colors are already set.

Save your script with **AYON → Work Files...**. The name and the folder are filled in for you.

Open **AYON → Load...**, find the plate, right-click it and choose **Load Image Sequence**. You get a Read node, and it's green as long as it's the latest version.

Do your comp. Then select the last node, open **AYON → Create...**, choose **Render (write)** and click **Create**. AYON adds a group with a Write node in it, and that's what gets published. Click **Publish**, and you have version 1 of your comp. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The context in the AYON menu](assets/nuke-02.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

Only for the output: use the Write node that AYON makes, and leave its path alone. A regular Write node still works for your own tests, but AYON won't publish it.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/nuke/publishing-and-loading">Bring in plates and renders, publish your comp or a precomp, and move a script to another project.</Card>
<Card icon="movie" title="Rendering and review" href="/docs/guides/artists/dcc/nuke/rendering-and-review">Decide where to render, fix a few frames, and understand how the review is made.</Card>
<Card icon="start" title="Initialize the workfile" href="/docs/guides/artists/dcc/nuke/initialize-the-workfile">Match the script to the shot, or start from a template with the nodes already in place.</Card>
<Card icon="auto_awesome" title="Effects from Hiero" href="/docs/guides/artists/dcc/nuke/effects-from-hiero">Use the grades, retimes and transforms of the edit in your comp.</Card>
</Cards>

## Learn more

- [Nuke addon](../../../../reference/addons/nuke/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/nuke/pipeline.md): every product, loader and publish check.
