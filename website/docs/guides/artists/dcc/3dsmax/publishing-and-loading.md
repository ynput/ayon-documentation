---
title: "Publishing and loading in 3ds Max"
sidebar_label: "Publishing and loading"
description: "How to publish models, point caches, cameras, Redshift proxies and scenes from 3ds Max with AYON, and load and update what others published."
icon: 3dsmax
---

# Publishing and loading

In 3ds Max, publishing always starts with a selection. You pick the objects, tell AYON what they are, and it exports them in the formats the others need.

## Publish a cache

Say you've animated a flag, and it has to go to lighting.

**Create the product.** Select the flag, open **AYON → Publish...** and choose **Point Cache** on the **Create** tab. Give it a variant, for example `Flag`.

**Publish.** Go to the **Publish** tab, write what changed and click **Publish**. AYON exports an Alembic for the frame range of your shot.

**Check that it's there.** Open **AYON → Load...** and look at your shot. Your cache is there as `v001`.

The product stays in your scene. After the next change, you only publish again.

**The same steps work for** models, which can come out as Alembic, FBX, OBJ, USD and a Max scene, and for **Redshift Proxy**, as long as Redshift is your current renderer.

:::tip Wrong frame range?

If your scene doesn't match the shot, AYON says so when you publish. **AYON → Set Frame Range** fixes it.

:::

## Publish a camera

Select the camera and create a **Camera**. In the Publisher you choose the formats, and it's worth thinking about who will use it:

![The camera formats in the Publisher](../assets/3dsmax/3dsmax-08.webp)

- **Max scene** for other 3ds Max artists.
- **FBX** for everyone else.
- **Alembic** only for 3ds Max. Other applications, such as Maya, may not be able to read it.

## Publish a part of the scene

Sometimes the others need your objects as they are, with modifiers and materials. Select them and create a **Max Scene**. Whoever loads it gets the real objects, not a cache.

## Load what others published

Open **AYON → Load...**, find the product and right-click it to see how it can be loaded.

![Loading a camera](../assets/3dsmax/3dsmax-09.webp)

Everything you load comes in under a container object. Keep the container, because it's how AYON knows which version you have. **AYON → Manage...** lists them all, marks the outdated ones and updates them.
