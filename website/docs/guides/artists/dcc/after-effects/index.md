---
title: "Working with After Effects"
sidebar_label: "After Effects"
description: "How to work with AYON in After Effects: load footage, publish a composition, and find the walkthroughs for rendering and templates."
icon: after-effects
help_article: 9429657
guide_for: after-effects
---

# Working with After Effects

AYON adds a panel to After Effects, where you save your projects, load footage and publish your compositions.

## Quick Start

<Columns widths="68 32">
<Column>

Start After Effects from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**. If you don't see the AYON panel, open **Window → Extensions → AYON**.

The Workfiles window opens first. Use **Save as** there the first time, and the name and the folder are filled in for you.

Click **Load...**, find your footage and right-click it. It lands in the Project panel, ready to use.

When your composition is ready, select it and open **Publish...**. On the **Create** tab, choose **Render** and click **Create**. AYON adds the composition to the **Render Queue**, where you choose the output format. Then click **Publish**. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The AYON panel in After Effects](../assets/after-effects/after-effects-02.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

Two things. Every composition you publish has to stay in the **Render Queue**, exactly once, because AYON renders with those settings. And keep only one After Effects open at a time.

:::

:::note No AYON panel?

The extension is usually installed for you. If it isn't in **Window → Extensions**, ask your admin to turn on the installation, or to install it on your machine.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/after-effects/publishing-and-loading">Publish compositions, render them locally or on the farm, and load and replace footage.</Card>
<Card icon="start" title="Initialize the workfile" href="/docs/guides/artists/dcc/after-effects/initialize-the-workfile">Build projects from a template that loads the footage and prepares the render.</Card>
</Cards>

## Learn more

- [After Effects addon](../../../../reference/addons/after-effects/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/after-effects/pipeline.md): every product, loader and publish check.
