---
title: "Publishing and loading in ZBrush"
sidebar_label: "Publishing and loading"
description: "How to publish models from ZBrush with AYON at the right subdivision level, and load and update meshes from other applications."
icon: zbrush
---

# Publishing and loading

A sculpt usually goes out more than once: a light version for rigging, and a dense one for baking. You can publish both from the same file.

## Publish a model

**Create the product.** Select the subtool, open **AYON → Publish...** and choose **Model** on the **Create** tab.

![Creating a model](../assets/zbrush/zbrush-07.webp)

**Choose the format and the level.** The model can come out as Alembic, FBX or OBJ. The **subdivision level** decides how dense it is, and `0` means the level you're on right now.

**Publish.** Check that the right subtool is still selected, because that's what gets exported.

**Light and dense at once?** Create two models, for example with the variants `Low` and `High`, and give each its own subdivision level. A single publish exports both.

## Publish the sculpt itself

The **workfile** is always in the list. Leave it on when someone else needs to continue your sculpt, or when you want a safe copy of this moment.

## Load a mesh

Open **Load...**, find the model and choose **MeshLoader**. It reads Alembic, FBX, OBJ and Maya files.

![Loading a mesh](../assets/zbrush/zbrush-08.webp)

When modeling publishes a newer base mesh, open **Manage...** and update it.
