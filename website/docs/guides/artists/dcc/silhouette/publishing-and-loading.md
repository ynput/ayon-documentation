---
title: "Publishing and loading in Silhouette"
sidebar_label: "Publishing and loading"
description: "How to publish matte shapes, track points and renders from Silhouette with AYON, and load and update plates, shapes and trackers."
icon: silhouette
---

# Publishing and loading

You can hand over your roto in two ways: as **shapes** that comp can still edit, or as a **render** that's final.

## Publish shapes

Say the hero is cut out, and comp wants the shapes.

**Create the product.** Select the Roto node, open the Publisher and create **Matte Shapes**. The product is attached to your node.

**Choose the shapes.** By default, all of them go out. If the node also has garbage mattes or tests, pick only the ones you want in the options.

![Choosing the shapes](../assets/silhouette/silhouette-04.webp)

**Publish.** The product stays on the node. After the next change, you only publish again.

**The same steps work for** trackers: select the node with the tracks, and create **Track Points**.

## Publish a render

Select the last node of your graph and create a **Render**. AYON adds an output node and connects it. When you publish, AYON renders it and publishes the frames.

## Load a plate

A loaded plate goes to the project sources first. Drag it into the node graph when you need it.

![Dragging a source into the graph](../assets/silhouette/silhouette-02.webp)

If you remove it from the sources, its nodes disappear from the graph too.

## Load someone's roto

With nothing selected, shapes and trackers come in as a new node. With a Roto node selected, they're added to it, unless that node already holds something you've loaded.

:::caution Updating replaces everything

When you update loaded shapes in **Manage...**, they're imported again from scratch, and your own changes to them are lost. Keep your additions in a separate node.

:::
