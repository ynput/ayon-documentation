---
title: "Rigging and animation in Maya"
sidebar_label: "Rigging and animation"
description: "How to publish rigs and animation from Maya with AYON: the sets of a rig, the common rig checks, the automatic animation product and its output."
icon: maya
---

# Rigging and animation

A rig and its animation are two halves of one agreement. The rigger says which controls exist and which geometry comes out, and from then on the animator doesn't have to think about publishing at all.

## Publish a rig

**Start from the published model.** Load it with **Reference**, build your skeleton and controls, and put everything under one group.

![A simple rig in the Outliner](assets/maya-15.webp)

**Create the product.** Select the group and create a **Rig**. You get a set with smaller sets inside, and filling them is the agreement:

- `rigMain_controls_SET`: the controls the animator will use.
- `rigMain_out_SET`: the geometry that should come out of the animation.
- `rigMain_skeletonMesh_SET` and `rigMain_skeletonAnim_SET`: only for FBX, for example when the character goes to a game engine.

**Publish.** The first time, expect a few complaints. The usual ones are quick to fix:

- **Two objects have the same ID.** It happens when you duplicate parts. Repair gives them new ones.
- **Joints are visible.** Animators don't need to see them. Repair hides them.
- **Controls aren't at zero.** An animator has to be able to reset the rig. Zero them out, and lock what shouldn't be touched.

## Animate a rig

Load the rig with **Reference**. **AYON creates the animation product for you**, so there's nothing to set up.

![The animation product that comes with a loaded rig](assets/maya-16.webp)

Animate, then open **AYON → Publish...** and click **Publish**. What comes out is baked geometry, so lighting never has to open the rig. If your studio also uses FBX or other formats, you can switch them on in the Publisher.

:::tip Deleted the animation set by accident?

Open **AYON → Manage...**, right-click the rig and choose **Actions → Recreate Rig Animation Instance**.

:::

## Use the animation

Lighting loads the animation with **Reference** and dresses it with the [Look Assigner](publishing-and-loading.md#dress-a-model). When the animator publishes again, updating it in **AYON → Manage...** keeps the look.
