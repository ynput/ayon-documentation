---
title: "tyFlow in 3ds Max"
sidebar_label: "tyFlow"
description: "How to publish and load tyFlow caches and point clouds in 3ds Max with AYON."
icon: 3dsmax
---

# tyFlow

A tyFlow setup is heavy to open. Publishing it as a cache lets lighting use your particles without the flow behind them.

## Choose cache or point cloud

- **TyFlow** publishes a tyCache with everything tyFlow can store. It needs a **tyFlow PRO** license.
- **Point Cloud** publishes particles as PRT, and also works with the free edition.

## Publish a tyFlow cache

**Prepare the flow.** Add an **Export Particles** operator with **tyCache** to your flow, and give it a name of its own, for example `Main`. AYON finds it by that name.

![The export operator in the tyFlow editor](../assets/3dsmax/3dsmax-14.webp)

**Create the product.** Select the tyFlow object, open **AYON → Publish...** and choose **TyFlow** on the **Create** tab. In the modifier list of the new container, check that it points to the operator you named.

![The tyFlow product and its operator](../assets/3dsmax/3dsmax-15.webp)

**Publish.** Long simulations take a while, because the whole cache is written.

:::note

The first time, the project needs a publish template for tyCache. If AYON complains about it, ask your admin.

:::

## Publish a point cloud

Select the tyFlow object and create a **Point Cloud**. Which channels are written, such as velocity or age, is set up by your studio.

## Load a cache

Load it like anything else, with **AYON → Load...**. AYON adds a tyCache object that reads the published files, and **AYON → Manage...** updates it when there's a new version.
