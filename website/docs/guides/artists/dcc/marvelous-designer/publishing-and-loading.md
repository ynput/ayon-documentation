---
title: "Publishing and loading in Marvelous Designer"
sidebar_label: "Publishing and loading"
description: "How to publish garments, animated cloth and fabrics from Marvelous Designer with AYON, split outfits, share texture maps, and load avatars and fabrics."
icon: marvelous-designer
---

# Publishing and loading

You can share two things from Marvelous Designer: the **garment** itself, and the **fabric** it's made of.

## Publish a garment

Say the jacket is fitted, and look development wants to start.

**Get it ready.** Lay out the UVs in the UV Editor, because that's what the others will texture.

**Create the product.** Open **Publish...** and create a **Model**. For a simulated garment, create a **Point Cache** instead. Name the variant, for example `Jacket`.

![The Publisher in Marvelous Designer](../assets/marvelous-designer/marvelous-designer-08.webp)

**Publish.** All the patterns are exported. If you want the body along with it, turn on **Export Avatar** in the options.

The product stays in your scene. After the next fitting, you only publish again.

## Split an outfit

A character with a shirt, a jacket and trousers needs three files. Keep a master with everything in it, and save a copy for each piece. The **Subversion** field in **Workfile...** keeps them apart:

- `char_outfit_v001`: the whole outfit
- `char_outfit_v002_shirt`
- `char_outfit_v003_jacket`
- `char_outfit_v004_trousers`

Delete the other patterns in each copy, and publish.

## Publish a fabric

A fabric carries its physical properties and its textures, so a silk you've tuned once can be used on every costume.

Create a **Zfab** and name the variant after the material, for example `Silk`. Before you click **Create**, select the fabric in the **Fabric List** and turn on **Use selection**.

:::caution

Without **Use selection**, AYON takes the first fabric in the list, which may not be yours.

:::

**Measured a real fabric in CLO?** Create it in **Emulator** mode, go back to **Simulation** mode, and publish it in the same way.

## Share the texture maps

A garment is published without its textures. If you need the maps, for example a normal map that keeps the seams, save them from Marvelous Designer and publish them with the [Tray Publisher](../../addons/tray-publisher/index.md) as an image or a texture.

## Load avatars and fabrics

**Load...** brings in Alembic, FBX and OBJ as an avatar, and `.zfab` as a fabric.

![Loading an avatar](../assets/marvelous-designer/marvelous-designer-06.webp)

When animation publishes a new version of your character, open **Manage...** and update it. Then simulate again.

## Add the AYON menu

AYON adds it when it starts Marvelous Designer: it's under **Plugins → Plug-in**. If it isn't there, or you work in CLO, add it once on your machine:

1. Open **Plugins → Plug-in Manager** and click **+**.
2. Browse to the `ayon_plugins` script in the AYON addons folder. On Windows, that's `%LOCALAPPDATA%\Ynput\AYON\addons\marvelous_designer_X.X.X\ayon_marvelousdesigner\deploy`.
3. Click **OK**.

![Adding the plug-in](../assets/marvelous-designer/marvelous-designer-02.webp)

If there are several versions in that folder, ask your admin which one your studio uses.
