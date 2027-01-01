---
title: "Publishing and loading in Maya"
sidebar_label: "Publishing and loading"
description: "How to publish models, looks, point caches and reviews from Maya with AYON, fix publish errors, assign looks, and load and update published work."
icon: maya
---

# Publishing and loading

In Maya, a product is a set in the Outliner. Once you know that, most products work the same way: select, create, publish.

## Publish a model

Say you've modeled a robot, and look development is waiting for it.

**Tidy up.** Put everything that belongs to the model under one group, for example `robot_GRP`.

![The model under one group in the Outliner](assets/maya-02.webp)

**Create the product.** Select the group, open **AYON → Create...**, choose **Model** and click **Create**. A set called `modelMain` appears in the Outliner.

**Publish.** Open **AYON → Publish...**, write what changed and click **Publish**.

![The model in the Publisher](assets/maya-05.webp)

**If AYON stops you,** nothing has been published yet. The report names the problem, and usually has a button that selects the objects or repairs them. Fix it, reset the Publisher and publish again.

**Check that it's there.** Open **AYON → Load...** and look at the robot. Your model is there as `v001`.

The set stays in your scene. After the next change, you only publish again.

**The same steps work for** cameras and static meshes.

## Publish a look

A look is only the materials, without the model. That's why you start from the **published model** and not from your own copy: AYON needs to recognize the geometry later, to put your materials back on it.

Load the model with **Reference** and shade it. Then select it and create a **Look**.

Want to offer a second set of materials? Reference the model again, shade that one, and create a look with a different variant, such as `Red`. Both go out in the same publish.

## Dress a model

Whoever loads the model gets it without materials. Select it, open **AYON → Look assigner...**, click **Get Assets From Selection** and right-click the look you want.

![The Look Assigner](assets/maya-13.webp)

It works on many assets at once, so dressing a whole shot takes a minute.

## Publish a point cache

For geometry that moves without a rig, such as a simulation, select the top group and create a **Pointcache**. It's published as Alembic. For the animation of a rig, see [Rigging and animation](rigging-and-animation.md).

If the viewport is going to struggle, put a light version of the mesh in the `proxy` set inside your product. That's what the others see until they render, when they load the cache as an Arnold standin.

:::tip Normals look frozen?

A published cache keeps its normals, and Maya locks them when it's loaded again. If someone needs to deform it further, turn off **Write Normals** in the Publisher.

:::

## Add a turntable

A video says more than a version number. Create a camera that circles your model, select it and create a **Review**. Then drag the `modelMain` set into `reviewMain`.

![The model set inside the review set](assets/maya-27.webp)

When you publish, AYON makes a playblast through that camera and attaches it to the model. Left outside the review set, the video becomes a product of its own.

## Load and update

Open **AYON → Load...** and right-click a product to see the ways to load it. **Reference** is the usual one, because a reference can be updated.

When someone publishes a newer version, **AYON → Manage...** marks yours as outdated. Right-click it to update. Nothing in your scene ever changes by itself.
