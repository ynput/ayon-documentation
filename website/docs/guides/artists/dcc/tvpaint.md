---
title: "Working with TVPaint"
sidebar_label: "TVPaint"
description: "Working with TVPaint in AYON, for artists: Quick Start, Create & Publish, Load Products, Scene Inventory."
icon: tvpaint
help_article: 8337707
---

# Working with TVPaint

## Quick Start

When you launch TVPaint with AYON launcher for the very first time it is necessary to do some additional steps. Right after the TVPaint launching a few system windows will pop up.

Choose `Replace the file in the destination`. Then another window shows up.

![permission](assets/tvpaint/tvpaint-01.webp)

Click on `Continue`.

![permission2](assets/tvpaint/tvpaint-02.webp)

After opening TVPaint go to the menu bar: `Windows → Plugins → AYON`.

![pypewindow](assets/tvpaint/tvpaint-03.webp)

Another TVPaint window pop up. Please press `Yes`.

:::info

This window will be presented in every single TVPaint launching. Unfortunately, there is no other way how to workaround it.

:::

![writefile](assets/tvpaint/tvpaint-04.webp)

## AYON Tools

After going through the [Quick Start](#quick-start), In TVPaint you can find the Tools in AYON menu extension. The AYON Tools menu should be available in your work area. However, sometimes it happens that the Tools menu is hidden. You can display the extension panel by going to `Windows -> Plugins -> AYON`.

/

- **AYON Global Tools**

  - [Workfiles](../../../pipeline/workfiles.md)
  - [Publisher](../../../pipeline/publisher.md)
  - [Loader](../../../pipeline/loader.md)
  - [Scene Inventory](../../../pipeline/scene-inventory.md)
- **AYON Pipeline Tools**

  - [Experimental tools](../../../pipeline/experimental-tools.md)

![openpypetools](assets/tvpaint/tvpaint-05.webp)

## Create & Publish

To be able to publish, you have to mark what should be published using AYON [Publisher](../../../pipeline/publisher.md). The marking part is called **Create**. In TVPaint you can create and publish **Reviews**, [**Workfile**](#workfile), **Render Layers** and **Render Passes**.

:::info

TVPaint integration tries to not guess what you want to publish from the scene. Therefore, you should tell what you want to publish.

:::

![createlayer](assets/tvpaint/tvpaint-06.webp)

### Review

`Review` will render all visible layers and create a reviewable output.

- Is automatically created without any manual work.
- You can disable the created instance if you want to skip review.

### Workfile

`Workfile` integrate the source TVPaint file during publishing. Publishing of workfile is useful for backups.

- Is automatically created without any manual work.
- You can disable the created instance if you want to skip review.

### Render Layer

Render Layer bakes all the animation layers of one particular color group together.

![createlayer](assets/tvpaint/tvpaint-07.webp)

- In the **Create** tab, pick `Render Layer`
- Fill `variant`, type in the name that the final published RenderLayer should have according to the naming convention in your studio. *(L10, BG, Hero, etc.)*

  - Color group will be renamed to the **variant** value
- Choose color group from combobox

  - or select a layer of a particular color and set combobox to **&lt;Use selection>**
- Hit `Create` button

After creating a RenderLayer, choose any amount of animation layers that need to be rendered together and assign them the color group.

You can change `variant` later in **Publish** tab.

#### How to mark TVPaint layer to a group

In the bottom left corner of your timeline, you will note a **Color group** button.

![colorgroups](assets/tvpaint/tvpaint-08.webp)

It allows you to choose a group by checking one of the colors of the color list.

![colorgroups](assets/tvpaint/tvpaint-09.webp)

The timeline's animation layer can be marked by the color you pick from your Color group. Layers in the timeline with the same color are gathered into a group represents one render layer.

![timeline](assets/tvpaint/tvpaint-10.webp)

### Render Pass

Render Passes are smaller individual elements of a [Render Layer](#render-layer). A `character` render layer might consist of multiple render passes such as `Line`, `Color` and `Shadow`.

Render Passes are specific because they have to belong to a particular Render Layer. You have to select to which Render Layer the pass belongs. Try to refresh if you don't see a specific Render Layer in the options.

![createpass](assets/tvpaint/tvpaint-11.webp)

When you want to create Render Pass

- choose one or several TVPaint layers.
- in the **Create** tab, pick `Render Pass`.
- fill the `variant` with desired name of pass, e.g. `Color`.
- select the Render Layer you want the Render Pass to belong to from the combobox.

  - if you don't see new Render Layer try refresh first.
- Press `Create`

After creating a Render Pass, selected the TVPaint layers that should be marked with color group of Render Layer.

You can change `variant` or Render Layer later in **Publish** tab.

:::danger

You cannot change TVPaint layer name once you mark it as part of Render Pass. You would have to remove created Render Pass and create it again with new TVPaint layer name.

:::

In this example, AYON will render selected animation layers within the given color group. E.i. the layers *L020_colour_fx*, *L020_colour_mouth*, and *L020_colour_eye* will be rendered as one pass belonging to the yellow RenderLayer.

![renderpass](assets/tvpaint/tvpaint-12.webp)

Now that you have created the required instances, you can publish them.

- Fill the comment on the bottom of the window.
- Double check enabled instance and their context.
- Press `Publish`.
- Wait to finish.
- Once the `Publisher` turns turns green your renders have been published.

## Load Products

When you want to load existing published work you can reach the [Loader](../../../pipeline/loader.md) through the AYON Tools `Load` button.

The supported families for TVPaint are:

- `render`
- `image`
- `background`
- `plate`

To load a family item, right-click on the product you want and import their representations, switch among the versions, delete older versions, copy files, etc.

![Loader](assets/tvpaint/tvpaint-13.webp)

## Scene Inventory

[Scene Inventory](../../../pipeline/scene-inventory.md) shows you everything that you have loaded into your scene using AYON. You can reach it through the extension's `Scene Inventory` button.

![sceneinventory](assets/tvpaint/tvpaint-14.webp)

You can switch to a previous version of the file or update it to the latest or delete items.

## Learn more

- [TVPaint addon](../../../addons/2d-drawing-applications/tvpaint/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../addons/2d-drawing-applications/tvpaint/pipeline.md): the menus, products, loaders and publish checks.
