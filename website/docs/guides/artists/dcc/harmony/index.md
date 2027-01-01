---
title: "Working with Harmony"
sidebar_label: "Harmony"
description: "How to work with AYON in Harmony: save your scene, publish renders, templates and palettes, and load images and templates."
icon: harmony
help_article: 3580393
guide_for: harmony
---

# Working with Harmony

AYON adds a menu to Harmony, where you save your scenes, publish renders and share templates with the other animators.

## Quick Start

<Columns widths="68 32">
<Column>

Start Harmony from the AYON launcher, on the shot you want to animate, and **wait until it's fully open** before you click anything. AYON remembers that task, and calls it your **context**.

Save your scene with **AYON → Workfiles...**. **Set Scene Settings...** gives it the frame range, the FPS and the resolution of your shot.

Animate. Then select the last node of your setup, open **AYON → Create...** and choose **Render**. AYON adds a Write node and connects it. Open **AYON → Publish...** and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The AYON menu in Harmony](../assets/harmony/harmony-01.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

It needs a moment after you save. You work on a **local copy** of the scene, and AYON sends it to the project in the background. If you close Harmony too quickly, that copy may not be complete.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/harmony/publishing-and-loading">Publish renders, reusable templates and palettes, and load images and templates into your scene.</Card>
</Cards>

## Learn more

- [Harmony addon](../../../../reference/addons/harmony/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/harmony/pipeline.md): every product, loader and publish check.
