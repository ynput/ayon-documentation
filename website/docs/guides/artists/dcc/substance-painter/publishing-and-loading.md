---
title: "Publishing and loading in Substance Painter"
sidebar_label: "Publishing and loading"
description: "How to publish texture sets from Substance Painter with AYON, understand the maps you get, and update or replace the project mesh."
icon: substance-painter
---

# Publishing and loading

Your textures and the model belong together. AYON keeps an eye on one, and publishes the other.

## Publish your textures

Say the first pass is done, and look development wants to see it on the model.

**Create the product.** Open **AYON → Publish...** and create **Textures**. Name the variant, for example `Main`.

![Creating textures](../assets/substance-painter/substance-painter-01.webp)

**Choose the preset.** **Output Template** is your Substance Painter export preset. It decides which maps come out and how they're packed, so take the one your renderer needs.

![The export options](../assets/substance-painter/substance-painter-02.webp)

**Publish.** Each map in the preset becomes its own product, so a metallic roughness preset gives you `BaseColor`, `Height`, `Metallic`, `Normal` and `Roughness`. The others can load only the maps they need.

![The published maps in the Loader](../assets/substance-painter/substance-painter-04.webp)

Your choices are saved in the project. Next time, just open **AYON → Publish...** and click **Publish**.

## Switch to a new model

When modeling publishes a new version, AYON tells you as you open your project. Open **AYON → Manage...** and set the mesh to the new version. Substance Painter projects your painting onto it.

To paint on a different mesh, load it with **Load Mesh**. A project has only one, so it **replaces** the one you have.

## No AYON menu?

- Check that you started Substance Painter from the launcher, and that **ayon_plugin** is on in the **Python** menu.
- If you use the Steam version, close Steam first. Otherwise, Steam starts Substance Painter without AYON.
