---
title: "Working with ComfyUI"
sidebar_label: "ComfyUI"
description: "How to work with AYON in ComfyUI: load images into a graph, publish your first result, and publish images, videos and 3D models."
icon: comfyui
guide_for: comfyui
---

# Working with ComfyUI

AYON adds a sidebar and a few nodes to ComfyUI, so what goes into your graph and what comes out of it are part of your project.

## Quick Start

Start ComfyUI from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**. If it asks for a profile, choose whether ComfyUI should run on your machine or on a server your studio has set up.

Open the **AYON** sidebar and save your graph with **Workfiles**. With Core 1.11.0, the graph itself isn't published yet, only what you make with it.

To use an image from your project, open **Loader** and right-click it. A load node appears in your graph, and you connect it like any other.

To share a result, open **Creator** and create an **Image**. You get an **AYON Image Save** node. Connect your image to it, run the graph, and publish. What you publish is called a **product**, and each publish adds a new version of it.

:::tip Does AYON need a specific way of doing things?

Yes, two things. Publish through the **AYON** save nodes, because ComfyUI's own save node keeps the files inside ComfyUI. And save your graph with **Workfiles**, for the same reason.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/comfyui/publishing-and-loading">Publish images, videos and 3D models, keep or remove their metadata, and load inputs.</Card>
</Cards>

## Learn more

- [ComfyUI addon](../../../../reference/addons/comfyui/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/comfyui/pipeline.md): every product, loader and publish check.
