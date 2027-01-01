---
title: "Publishing and loading in MotionBuilder"
sidebar_label: "Publishing and loading"
description: "How to publish animation from MotionBuilder with AYON, choose what goes into the FBX, and load and update characters, models and cameras."
icon: motionbuilder
---

# Publishing and loading

Everything goes in and out of MotionBuilder as FBX. What you decide is how much of the scene goes into it.

## Publish an animation

Say you've cleaned up a motion capture take, and the character has to go back to Maya.

**Create the product.** Select the character, open **AYON → Publish...** and choose **Animation** on the **Create** tab.

![Creating an animation](../assets/motionbuilder/motionbuilder-04.webp)

**Choose what goes in.** Three options decide that. They're all off at first, and then the whole scene is exported:

- **Save Selected Models Only:** only the character you had selected when you created the product.
- **Keep Transform Hierarchy:** the selected models keep their parents. Turn it on if the character sits inside a group that matters.
- **Embed Media:** textures and video go inside the file.

**Publish.** Write what changed and click **Publish**. The product stays in your scene, so next time you only publish again.

Want the complete scene as a backup, or for someone to carry on with? Leave the **workfile** on in the Publisher. It's always in the list.

## Load a character

Open **AYON → Load...** and right-click a rig, a model, a camera or an animation. It comes in with its own namespace, so you can load the same character twice.

## Update or remove it

**AYON → Manage...** shows everything you've loaded. Right-click a line to update it. If you no longer need it, choose **Remove items** instead of deleting it by hand, so its namespace goes too.

![The Scene Inventory](../assets/motionbuilder/motionbuilder-05.webp)
