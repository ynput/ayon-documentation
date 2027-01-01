---
title: "Publishing and loading in ComfyUI"
sidebar_label: "Publishing and loading"
description: "How to publish images, videos and 3D models from ComfyUI with AYON, and load and update the inputs of a graph."
icon: comfyui
---

# Publishing and loading

In ComfyUI, a product is a save node. A graph can have several, so you can publish a still and a video of the same idea together.

## Publish images

**Create the product.** Open **Creator** in the AYON sidebar and create an **Image**. Name the variant after what it is, for example `Concept`.

**Connect the node.** Plug your image into the new **AYON Image Save** node, and run the graph until you like what you see. A batch is published as one product with all its images.

**Publish.** Open the Publisher and click **Publish**. AYON publishes the files from your last run. Turn on **Force re-cook on publish** if you want the graph to run once more first.

:::caution Your prompt is in the image

ComfyUI writes the graph and the prompt into the images it saves. That's useful in the team, but maybe not for a client. Turn off **Keep image metadata** to leave them out.

:::

## Publish videos and 3D models

They work the same way, with their own save nodes:

- **Video:** MP4 or WebM with a choice of codecs, and for WebM also the compression.
- **3D Model:** the format your graph makes, such as `glb` or `obj`.

## Load inputs

Images and videos each have a load node. Published 3D models aren't offered in the Loader yet, so load the published file with a ComfyUI load node. When a newer version is published, open **Scene Inventory** and update the node. Then run the graph again.

## Save with a shortcut

Ctrl+S saves inside ComfyUI, not in your project. In ComfyUI's keybinding settings, you can give the shortcut to **Ayon Save Workfile** instead.
