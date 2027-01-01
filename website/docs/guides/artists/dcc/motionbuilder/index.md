---
title: "Working with MotionBuilder"
sidebar_label: "MotionBuilder"
description: "How to work with AYON in MotionBuilder: load a character, publish your animation as FBX, and keep loaded work up to date."
icon: motionbuilder
help_article: 7411907
guide_for: motionbuilder
---

# Working with MotionBuilder

AYON brings rigs and models into MotionBuilder, and publishes your animation so it can go on to Maya, Unreal or wherever it's needed.

## Quick Start

<Columns widths="68 32">
<Column>

Start MotionBuilder from the AYON launcher, on the shot you want to animate. AYON remembers that task, and calls it your **context**.

Save your scene with **AYON → Work Files...**. The name and the folder are filled in for you. Then open **AYON → Load...** and right-click your character to bring it in.

Animate. When it's ready to share, select the character, open **AYON → Publish...** and choose **Animation** on the **Create** tab. Turn on **Save Selected Models Only**, so that nothing else goes along, and click **Create**. Then click **Publish**, and you have version 1. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The AYON menu in MotionBuilder](../assets/motionbuilder/motionbuilder-03.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

No, but keep the **namespaces** of the characters you load. AYON uses them to update or remove a character without touching the others.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/motionbuilder/publishing-and-loading">Publish the animation of one character or the whole scene, and load rigs, models and cameras.</Card>
</Cards>

## Learn more

- [MotionBuilder addon](../../../../reference/addons/motionbuilder/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/motionbuilder/pipeline.md): every product, loader and publish check.
