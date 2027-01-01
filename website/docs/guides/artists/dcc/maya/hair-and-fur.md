---
title: "Hair and fur in Maya"
sidebar_label: "Hair and fur"
description: "How to publish, load and connect grooms in Maya with AYON, for XGen, Yeti and Ornatrix."
icon: maya
help_article: [7485931, 4740816, 7811185]
---

# Hair and fur

A groom is made on a character that stands still, and used on one that moves. So every groom goes through the same three moments, whichever plugin you use:

1. **Groom** on the published model or rig, and publish the groom.
2. **Load** the groom in the shot, next to the animation.
3. **Connect** the two, so the hair follows.

What differs is how each plugin wants to be prepared.

## XGen

AYON works with classic XGen: collections and descriptions with guides. Interactive grooms aren't supported.

**Publish.** Select your collection and create an **Xgen**. Each product holds one collection, so a separate head and body become `xgenHead` and `xgenBody`. The maps and the other files XGen needs are published with it. The collection has to be in a namespace, and modifiers that are switched off have to be deleted, or AYON stops the publish.

![An XGen product in the Outliner](assets/xgen-02.webp)

**Load.** Save your scene first, because XGen writes files next to it. Then choose **Reference Xgen (ma)**.

You can adjust the groom in your shot. Your changes are kept in a separate file, and the published groom isn't touched.

**Connect.** Open **AYON → Manage...**, select the animation and the groom, right-click and choose **Actions → Connect Geometry**.

![A groom that isn't connected to the character yet](assets/xgen-06.webp)

**Have you simulated the guides**, for example in Houdini? Load the curves as Alembic, select them together with the groom and choose **Actions → Connect Xgen**. The file must contain the same curves as the guides, and nothing else.

## Yeti

Yeti has two products. Publish a **Yeti Rig** when the hair should still react to the animation, and a **Yeti Cache** when it's finished.

**Publish a rig.** Duplicate the geometry that grows hair, groom it, and put it in a group. Then connect the original geometry to your copy, transform and mesh, so your copy follows it. Select the group and create a **Yeti Rig**, and drag the connected meshes into its `input_SET`. That's where the animation will be plugged in later.

![The input set of a Yeti rig](assets/yeti-07.webp)

**Publish a cache.** When you load a Yeti rig, AYON creates the **Yeti Cache** for you. For other Yeti nodes, select the node and create one. Besides the frame range, look at **Preroll**: it runs a few frames before the first one, so the hair has time to settle. Save your scene before you publish.

**Load and connect.** Load the rig with **Load Yeti Rig**, select it and the animation in **AYON → Manage...** and choose **Actions → Connect Yeti Rig**. A cache needs no connection, as the movement is already in it.

![Connecting a Yeti rig in the Scene Inventory](assets/yeti-08.webp)

## Ornatrix

Like Yeti, Ornatrix has a rig and a cache.

**Publish.** Select the mesh with the hair and create an **Ornatrix Rig**. Each mesh can have one hair shape.

**Load and connect.** Load the rig next to the animation, select both in **AYON → Manage...** and choose **Actions → Connect Ornatrix Rig**. The meshes are matched by name, so they have to be called the same.

You now have the mesh twice, once from the animation and once from the groom. Hide one of them before you render.

**Publish the result.** When you load an Ornatrix rig, AYON creates the **Ornatrix Cache** for you. Publish it, and lighting can load it as Alembic, or straight into Arnold or V-Ray.
