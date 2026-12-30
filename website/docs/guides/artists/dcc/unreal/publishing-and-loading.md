---
title: "Publishing and loading in Unreal Engine"
sidebar_label: "Publishing and loading"
description: "How to load static and skeletal meshes, caches, textures and Unreal assets with AYON, update them, and publish assets from Unreal Engine."
icon: unreal
---

# Publishing and loading

Most of the traffic goes *into* Unreal, so let's start there.

## Load an asset

Open **AYON → Load...** and right-click the product. The choice you make decides what it becomes in Unreal:

- **Static Mesh** for props and sets.
- **Skeletal Mesh** for characters that will be animated.
- **Point Cache** for geometry that moves without a skeleton, such as cloth.

Models and rigs come in as FBX or as Alembic. With Alembic, a small window asks for a conversion preset. Choose the application the file came from, so it doesn't end up lying on its side.

![The conversion preset](../assets/unreal/alembic-options.webp)

You can load textures, Yeti caches and Unreal's own assets too.

## Update it

**AYON → Manage...** lists what you've loaded. Right-click a line to update it or to choose another version.

![The Scene Inventory in Unreal](../assets/unreal/unreal-14.webp)

## Publish from Unreal

Select your asset in the Content Browser, open the Publisher and create the product that fits:

- **Static Mesh**, exported as FBX, to use it in another application.
- **Camera** or **Layout**, to hand your staging back to the shot.
- **Level** or **UAsset**, for other Unreal artists.

The products are kept in `/Content/AYON/PublishInstances`, so next time you only publish again.

:::caution

A **UAsset** is published alone, without the other assets it uses. It's good for something self-contained, but not for a material with its textures.

:::
