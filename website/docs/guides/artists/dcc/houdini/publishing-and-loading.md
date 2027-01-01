---
title: "Publishing and loading"
sidebar_label: "Publishing and loading"
description: "How to publish caches, renders, HDAs and component builder assets from Houdini with AYON, choose where they render, and load and update what others published."
icon: houdini
---

# Publishing and loading

Most things you publish from Houdini go through a ROP. AYON creates it for you, and publishes the files it writes. Once you've published one product, you know how to publish the others.

## Publish a cache

Say you've finished a simulation and lighting needs it.

**Create the product.** Select the node you want to cache, for example the output null. You can use **Create...** as in the [Quick Start](index.md#quick-start), but the TAB menu is quicker: choose **Create PointCache (Abc)**, name the variant, for example `Main`, and click **Ok**. In SOPs, that also adds a null for the output.

AYON adds an Alembic ROP to `/out`, with the path and the frame range already filled in. Leave the path alone, and change anything else you'd normally change.

**Publish.** Open **Publish...**, check that your cache is switched on, write what changed and click **Publish**. AYON renders the ROP and publishes the file it wrote.

![The Publisher window with the Publish button marked](assets/houdini-publisher.webp)

**Check that it's there.** Open the Loader and look at your folder. Your cache is there as a new version, and that's exactly what lighting will see.

The ROP stays in your scene. Next time, you only need to publish again.

:::tip

Alembic caches need a `path` attribute, so that other applications can rebuild the hierarchy. If yours is missing, AYON tells you when you publish and can add one.

:::

**The same steps work for** Bgeo and VDB caches, cameras, static meshes, Redshift proxies and Arnold scene sources. You select something, create the product, and get the matching ROP.

## Publish a render

A render works the same way as a cache, with a Karma, Mantra, Arnold, Redshift or V-Ray ROP. AYON finds the AOVs you've set up on it and publishes each one as its own product. If you render a multipart EXR, it stays one product.

Rendering from Solaris has [a page of its own](rendering-in-solaris.md).

## Choose where it renders

Renders and caches have a **Render target** in the Publisher:

- **Local machine rendering:** you wait for the render, then AYON publishes it.
- **Use existing frames (local):** AYON skips the render and publishes what's on disk. Handy when you've rendered and checked it yourself.
- **Farm Rendering:** the farm renders, and a second job publishes the result. You can keep working.

Some renderers have two more, **Farm Export & Farm Rendering** and **Local Export & Farm Rendering**. They write a scene file first, such as an `.ass`, and the farm renders from that.

**Only a few frames are wrong?** Enter them in **Frames to fix**, for example `1043,1050-1055`. AYON renders those and takes the others from the last version, so your new version is complete.

:::caution

Don't submit with Houdini's own Deadline ROP. The frames will render, but nothing gets published.

:::

## Publish an HDA or a component builder asset

This is where there's no ROP to think about: **the node itself is what you share.**

For an HDA, select the nodes and create a **Houdini Digital Asset (Hda)**. AYON turns your selection into an HDA and marks it with the green color and shape of a publish instance. Keep working on it and publish it when it's ready. Let AYON manage the definition, and don't change it yourself.

A component builder in Solaris feels the same: you build the asset in its network, select the **Component Output** node, create a **USD Component Builder LOPs** product for it in **Create...**, and publish that.

## Load what others published

Open **Load...**, find the product and right-click it to see the ways to load it. A camera comes in as a camera and a cache as geometry, and USD can go to Solaris or to SOPs.

Loaded nodes are kept together in `/obj/AYON_CONTAINERS`. You can move them out, and AYON still knows them.

**Manage...** lists everything you've loaded and marks what's outdated. Select a line and right-click it to update it, or to choose another version.

![The Scene Inventory with its right-click menu](assets/houdini-27.webp)

To load straight into a file parameter, see [Load with nodes](load-with-nodes.md).
