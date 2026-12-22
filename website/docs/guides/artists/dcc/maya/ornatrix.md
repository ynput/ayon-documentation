---
title: "Working with Ornatrix in Maya"
sidebar_label: "Ornatrix"
description: "Working with Ornatrix in Maya, for artists: Workflow, Ornatrix Rig, Ornatrix Caches, FAQ."
icon: maya
help_article: 7811185
---

# Working with Ornatrix in Maya

## Introduction

AYON supports Ephere's [**Ornatrix**](https://ephere.com/plugins/autodesk/maya/ornatrix/) with the workflow of publishing and loading maya scene with Ornatrix data, Ornatrix groom presets and Ornatrix Alembic. It also supports to connect your target geometry with the loaded Ornatrix data (either from the maya scene or the groom preset.)

## Workflow

AYON has two creators for Ornatrix publishing: `Ornatrix Rig` and `Ornatrix Cache`.

## Ornatrix Rig

### Creating and publishing

The **Ornatrix Rig** (product type: `oxrig`) publishes the geometry with the Ornatrix data.

![Maya - Ornatrix Rig Publishing](assets/ornatrix-01.webp)

Select your mesh (that has Ornatrix fur) and create the Ornatrix Rig instance.

:::note

If the instance contains anything other than the mesh or the mesh has more than one hair shape, the publish validators will report the error to make sure there are always mesh(es) inside the instance.

:::

When it is published, several files are exported to the publish folder:

- Maya Scene with the Ornatrix data (.ma)
- Rig Setting data (.rigsettings)
- Ornatrix Almebic (.abc)
- Cache Setting data (.cachesettings)

### Loading

![Maya - Ornatrix Loader Product Type](assets/ornatrix-02.webp)

**Ornatrix Rig** supports to load maya scene (.ma) and Ornatrix alembic (.abc).

![Maya - Ornatrix Loaders](assets/ornatrix-03.webp)

Both Maya Scene and groom preset allow for connecting ornatrix rig with the animation/pointcache rig.

![Maya - Ornatrix Rig Loading](assets/ornatrix-04.webp)

## Ornatrix Caches

### Creating and publishing

There are two options to allow users to publish with `Ornatrix Cache` product type:

1. Create an `Ornatrix Cache` instance themselves by selecting the mesh with the Ornatrix data.
2. Load ornatrix rig which automatically creates the instance ready for publishing.

![Maya - Ornatrix Cache Publishing](assets/ornatrix-05.webp)

The cache family exports Ornatrix Alembic (.abc) which includes the Ornatrix data into the publish folder.

### Loading

The **Ornatrix Cache** supports to load Ornatrix alembic (.abc), Vray Proxy (.abc) and Arnold Scene Source (.abc).

## FAQ

### How to connect an Ornatrix rig to a pointcache or animation?

To position the Ornatrix rig correctly, you need to connect it to the animation, aligning both transform and mesh attributes. After loading your animation or pointcache with the corresponding Ornatrix Rig, here's how to link them using AYON Inventory Actions:

1. Click on `AYON` and then select `Manage...`.
2. In the inventory, pick out the assets from oxrig and the animation/pointcache product type.
3. Right-click, navigate to `Actions`, and click on `Connect Ornatrix Rig`.

:::note

The connection depends on the node's name. If it fails, ensure that the geometry's node name is consistent between your animation caches and the Ornatrix exports.

**Double geometry:** Be aware that your ornatrix rig and animated cache have the mesh geometry. After connecting the fur you will most likely want to hide one of the two to ensure you do not have two overlapping meshes during rendering.

:::

## Learn more

- [Maya addon](../../../../addons/3d-applications/maya/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../addons/3d-applications/maya/pipeline.md): the menus, products, loaders and publish checks.
