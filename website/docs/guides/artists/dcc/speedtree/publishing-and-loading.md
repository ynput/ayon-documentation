---
title: "Publishing and loading in SpeedTree"
sidebar_label: "Publishing and loading"
description: "How to publish vegetation from SpeedTree with AYON, and start from a published SpeedTree file."
icon: speedtree
---

# Publishing and loading

A tree goes to the others as a model, and to other SpeedTree artists as the file itself.

## Publish a tree

**Create the product.** Open the Publisher and create the model on the **Create** tab. Name the variant after the tree or its season, for example `Autumn`.

![The Publisher in SpeedTree](../assets/speedtree/speedtree-04.webp)

**Publish.** You get an FBX of the tree, with an XML file that describes its materials and other data. Whoever loads the FBX needs both, and AYON keeps them together.

Changed the tree? Publish again, and it becomes the next version.

## Continue from another tree

Open the Loader and load a published **workfile**. It replaces the tree you have open and becomes a new version of your own file, so the original isn't touched.

![Loading a workfile](../assets/speedtree/speedtree-05.webp)

SpeedTree files are the only thing you can load here. To start from a tree that was made outside AYON, publish it first with the [Tray Publisher](../../addons/tray-publisher/index.md).
