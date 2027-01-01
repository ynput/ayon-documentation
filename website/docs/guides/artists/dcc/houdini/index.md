---
title: "Working with Houdini"
sidebar_label: "Houdini"
description: "How to work with AYON in Houdini: save, publish and load your first product, and find the walkthroughs for publishing and loading, templates, loader nodes, Solaris and OpenUSD."
icon: houdini
help_article: 2777507
guide_for: houdini
---

# Working with Houdini

AYON adds its pipeline tools to Houdini, so you can save your hip files, load published work and publish your own without leaving it.

## Quick Start

<Columns widths="68 32">
<Column>

Start Houdini from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**. You can always see it at the top of the **AYON** menu.

Save your scene with **Work Files...** in that menu. Your task is already selected, so you only need to click save. AYON takes care of the folder and the file name.

Now publish something. Make a box, select it, and open **Create...**. Pick **Model (Abc)** and click **Create**. AYON adds a ROP for your box in `/out`, and that's what gets published. Click **Publish**. AYON stops, because a new box has no `path` attribute, which other applications need. Click **Add a default path attribute** in the report and publish again, and you have version 1 of your model. What you publish is called a **product**, and each publish adds a new version of it.

To see what the others see, open **Load...**, find your model, and right-click it to load it into the scene. From then on, **Manage...** shows which version you're using, and lets you update it when there's a newer one.

</Column>
<Column>

![The AYON menu in Houdini, with the context on top](../../../../reference/addons/houdini/assets/ayon-menu.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

Mostly not. Build your networks the way you like. The rules of your studio are checked when you publish, and AYON tells you what to fix.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/houdini/publishing-and-loading">Publish caches, renders and HDAs, choose where they render, and load what others published.</Card>
<Card icon="start" title="Initialize the workfile" href="/docs/guides/artists/dcc/houdini/initialize-the-workfile">Match the scene to the task, or build it from a template that's ready to work in.</Card>
<Card icon="input" title="Load with nodes" href="/docs/guides/artists/dcc/houdini/load-with-nodes">Use products in any file parameter, with expressions and in loops.</Card>
<Card icon="movie" title="Rendering in Solaris" href="/docs/guides/artists/dcc/houdini/rendering-in-solaris">Publish USD renders, with AOVs and deep renders as their own files.</Card>
<Card icon="layers" title="OpenUSD" href="/docs/guides/artists/dcc/houdini/openusd">Work on assets and shots in Solaris together with other departments.</Card>
</Cards>

## Learn more

- [Houdini addon](../../../../reference/addons/houdini/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/houdini/pipeline.md): every product, loader and publish check.
