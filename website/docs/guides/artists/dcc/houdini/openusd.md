---
title: "OpenUSD in Houdini"
sidebar_label: "OpenUSD"
description: "How to work on USD assets and shots in Solaris with AYON: publish models, looks, assemblies and shot layers, control the layers you get, and fix common errors."
icon: houdini
help_article: 6171777
---

# OpenUSD in Houdini

In Solaris, you rarely publish a finished asset or shot. You publish **your layer**, and AYON adds it to the asset or shot that everyone shares. Modeling adds a layer, look adds another, and nobody waits for a file to be free.

So for each publish, the Publisher asks two questions:

- **Target product:** what do you add to? `usdAsset` for an asset, `usdShot` for a shot.
- **Add to department layer:** as which department? For example `model`, `look` or `lighting`.

![The USD options in the Publisher](../../openusd/assets/houdini/houdini-16.webp)

The creators **USD Asset Model**, **USD Asset Look** and **USD Asset Groom** fill these in for you. With **USD Asset Assembly**, choose the `assembly` layer yourself. With **USD**, check both, and set **Initialize as** to `asset` or `shot` first, since it decides which layers you can choose.

## The one rule for assets

An asset has **one root prim**, named after its folder in AYON, and that prim is the default prim. Without it, the asset loads empty.

| Doesn't load | Loads |
|---|---|
| ![A stage with the prims geo and mats directly under the root](../../openusd/assets/houdini/structure-wrong.webp) | ![A stage with one root prim, cube_model, that holds geo and mats](../../openusd/assets/houdini/structure-right.webp) |

Shots don't have this rule. Use as many root prims as you need.

## Publish a model

Build the geometry under the root prim, and create a **USD Asset Model**.

To offer several versions of the model side by side, such as a clean and a damaged one, give each its own branch and its own product. **Add as variant** is on by default, and the variant of the product becomes the name:

![Two model variants, each with its own ROP](../../openusd/assets/houdini/houdini-11.webp)

## Add a look

<Columns widths="55 45">
<Column>

1. Load the asset with an **AYON Load Asset** node.
2. To start from a clean asset, hide the existing looks with **AYON Mute Layers**.
3. Add a **Layer Break**. Everything above it is only for reference and isn't published.
4. Add and assign your materials.
5. Select the last node, and create a **USD Asset Look**.
6. Publish.

</Column>
<Column>

![Load asset, mute layers, layer break, then the materials](../../openusd/assets/houdini/houdini-15.webp)

</Column>
</Columns>

To offer several looks, publish each one as its own product, with **Add as variant** on, as it is by default.

### What you get

![The published look layer, the look department layer and a new version of the asset](../../openusd/assets/houdini/houdini-17.webp)

One publish makes three products:

- your look, here `lookOrange`
- `usdAsset_look`, which collects all the looks
- a new version of `usdAsset`, the one to load

## Build an assembly

An assembly is an asset made of other assets. Load them with **AYON Load Asset**, and put them all under the root prim of the assembly:

![An assembly network](../../openusd/assets/houdini/houdini-18.webp)

**Primitive Root** on the loader has a preset for this, **Folder Path with Node Name**, which gives every asset its own place.

The assembly remembers the versions you loaded. To use newer ones, update them and publish the assembly again.

## Work on a shot

For a new shot, build your stage, create a **USD** product and choose your department.

To add to a shot that's already published, work the same way as for a look: load it with **AYON Load Shot**, add a **Layer Break**, and do your part below it.

![A loaded shot, a layer break and the new layer](../../openusd/assets/houdini/houdini-25.webp)

## Control the layers you publish

Houdini gives each layer in your network its own color, and flattens them into one file when it writes USD. That one file is your product.

If you want a part to stay a separate file, add a **Configure Layer** node, turn on **Start New Layer** and set a **Save Path**. AYON then publishes that layer as an extra product, named after the file:

![Two layers and the products they become](../../openusd/assets/houdini/houdini-10.webp)

## If something goes wrong

**The asset loads empty, with an "Unresolved reference path" warning.** It was published without the root prim, or the root prim isn't the default prim. Fix it in the scene it came from, and publish again.

**Publishing stops with "Layer saved to a location generated from a node path".** Houdini tries to write a layer without a save path. On the USD ROP, set **Save Style** to **Flatten Implicit Layers**, and turn on **Flatten SOP Layers**.

![The options on the USD ROP](../../openusd/assets/houdini/houdini-35.webp)

## Learn more

- [Why and what is OpenUSD](../../openusd/what-is-openusd.md): the ideas behind it
- [Contribution workflow](../../openusd/contribution-workflow.md): how the layers are combined, and how to remove one
