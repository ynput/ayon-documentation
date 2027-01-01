---
title: "Working with 3DEqualizer"
sidebar_label: "3DEqualizer"
description: "How to work with AYON in 3DEqualizer: load a plate, track it, and publish the camera and lens distortion for Maya and Nuke."
icon: 3dequalizer
help_article: 4884565
guide_for: 3dequalizer
---

# Working with 3DEqualizer

AYON brings your plates into 3DEqualizer, and hands your solved camera over to the 3D and comp artists in a form they can open.

## Quick Start

Start 3DEqualizer from the AYON launcher, on the shot you want to track. AYON remembers that task, and calls it your **context**. Save your project with **Work files ...** in the **AYON** menu, and the name and folder are taken care of.

Open **Load ...** and choose the plate. AYON makes a sequence camera for it, with the footage and the frame range already set. Track and solve it the way you always do.

When the camera is good, open the Publisher from the same menu, create a **Match Move** and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it. The next artist loads your camera from there.

:::tip Does AYON need a specific way of doing things?

Only one thing: AYON keeps its data in the **Project Notes**. You can write your own notes there, but leave the block between `AYON_CONTEXT::` and `::AYON_CONTEXT_END` alone.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/3dequalizer/publishing-and-loading">Load plates, publish the camera for Maya and Nuke, and publish the lens distortion.</Card>
</Cards>

## Learn more

- [3DEqualizer addon](../../../../reference/addons/3dequalizer/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/3dequalizer/pipeline.md): every product, loader and publish check.
