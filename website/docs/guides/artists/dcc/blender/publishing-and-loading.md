---
title: "Publishing and loading in Blender"
sidebar_label: "Publishing and loading"
description: "How to publish models, rigs, actions, caches and Blender scenes with AYON, fix publish errors, and append, link and update what others published."
icon: blender
---

# Publishing and loading

Everything you publish from Blender follows the same three steps: select, create, publish. What changes is what you should select.

## Publish a model

Say your robot is modeled, and rigging is waiting for it.

![The model in Blender](../assets/blender/blender-03.webp)

**Create the product.** Select the parts of the model and open **AYON → Create...**. Choose **Model**, keep **Use selection** on and click **Create**. If parts are parented to each other, select only the top one, so the parenting survives.

![Creating a model](../assets/blender/blender-04.webp)

**Publish.** Open **AYON → Publish...**, write what changed and click **Publish**.

**If AYON stops you,** nothing has been published yet. The report says what's wrong, for example that the robot is still in Edit Mode, and **Select Invalid** takes you to the object. Fix it, reset the Publisher and publish again.

![A failed check with its Select Invalid button](../assets/blender/blender-07.webp)

**Check that it's there.** Open **AYON → Load...** and look at the robot. Your model is there as `v001`.

You only create the product once. After the next change, you just publish again.

## Publish a rig

Select **only the armature** and create a **Rig**. Geometry with an Armature modifier comes along by itself.

![The rig in the Outliner](../assets/blender/blender-12.webp)

Do you have objects that simply follow a bone? Use a **constraint** for them instead of parenting them with Ctrl+P, and select them together with the armature. Otherwise, they're left behind.

## Publish animation

Two products carry animation, and they answer different needs:

- **Action** keeps your keyframes. Select one object or armature, and someone else can put the same action on their copy of the rig.
- **Point Cache** bakes the geometry to Alembic, for lighting or for another application.

:::tip

A loaded action that nothing uses yet disappears when you save. Turn on its **Fake User** to keep it.

:::

## Publish a scene

**Blender Scene** is the one for everything else: a prop with its materials, a set, a whole environment. It keeps collections and linking, and packs the textures, so the others get exactly what you have.

Use the variant to say what's inside, for example `Enviro`, and the product becomes `blendSceneEnviro`.

You may also see **Layout** in the list. It's the older way to do this, so choose Blender Scene for new work.

## Load what others published

Open **AYON → Load...**, find the product and right-click it:

![Loading a model](../assets/blender/blender-09.webp)

- **Append** when you want to change it. It becomes part of your scene.
- **Link** when you only need to use it. Your file stays small, and the original stays protected.

Both can be updated in **AYON → Manage...**, even something you appended.
