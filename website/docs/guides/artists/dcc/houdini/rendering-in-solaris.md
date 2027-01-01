---
title: "Rendering in Solaris"
sidebar_label: "Rendering in Solaris"
description: "How to publish USD renders from Solaris with AYON: create the USD Render ROP, write AOVs to one file or several, deep renders included, and fix the checks that stop a render."
icon: houdini
---

# Rendering in Solaris

In Solaris, most of the render setup lives in the stage and not on the ROP. Three kinds of prims matter:

- **Render settings:** the camera, the resolution and the quality.
- **Render product:** one image file. A render can write several.
- **Render var:** one AOV, stored in a render product.

AYON reads them from your stage and publishes **one AYON product for each render product**. So the way you split your files decides what others get to load.

## Publish a render

Set up the camera and the render settings in the stage as usual, for example with **Karma Render Settings**. Then select the last node, open **AYON → Create...** and choose **USD Render**. Pick the renderer there too.

AYON adds a USD Render ROP that points at your node. If your stage has more than one set of render settings, choose the one to use on the ROP.

In the Publisher, set the **Render target** and publish. By default, the farm exports the USD file first and then renders it, so your Houdini is free right away. The other choices are in [Choose where it renders](publishing-and-loading.md#choose-where-it-renders).

:::tip

Put the name of the scene in the output path of the render, so that a new version of your scene never writes over the frames of the last one:

```
$HIP/renders/$HIPNAME:r/$OS/$HIPNAME:r.$OS.$F4.exr
```

:::

## One file or several

**One multilayer EXR** needs nothing special. All AOVs are in one file, and you get one product, such as `renderLightingMain`.

**Several files** are useful when compositing wants to load only some AOVs, when you need a deep render next to the flat one, or when files need different compression.

## Write an AOV to its own file

Each extra file takes three nodes. This network renders the beauty, the normals `N` and a deep version of the normals:

<Columns widths="55 45">
<Column>

![The camera and the AOV branch go into Karma Render Settings, followed by a wrangle for the beauty](assets/solaris-aov-network.webp)

</Column>
<Column>

The branch on the right adds the AOVs, and goes into the second input of **Karma Render Settings**.

The beauty comes from Karma Render Settings itself, so its wrangle comes after that node.

What you get is one product for each file:

![The Publisher lists renderGenericMain_Beauty, renderGenericMain_Deep_N and renderGenericMain_N](assets/solaris-publish-report.webp)

</Column>
</Columns>

Here are the three nodes for `N`.

**1. Render Var** says what to render.

![A Render Var for N, with ray:hitN as its source](assets/solaris-render-var.webp)

**2. Render Product** says which file to write. Set **Ordered Render Vars** to the var, and give the file a path of its own in **Product Name**.

![A Render Product that writes the N var to its own file](assets/solaris-render-product.webp)

**3. Attribute Wrangle** tells AYON the name of the AOV. Set **Primitives** to the render product:

```
s@ayon:aov_identifier = "N";
```

![A wrangle that sets the AOV name on the render product](assets/solaris-aov-identifier.webp)

For the deep version, add another Render Product and wrangle for the same var, with a different path and name.

:::caution One of your files is missing after the publish?

Two files have the same name for AYON, usually because one has no `ayon:aov_identifier`. Give each file its own, the beauty too.

:::

:::note

The AOV is part of the product name through `<_{Aov}>` in the studio's naming settings. It's there by default. If your products come out without it, ask your admin to check the **Product name profiles**.

:::

<!-- TODO: tile rendering -->

## If AYON stops the publish

| The check | What to do |
|---|---|
| **Validate USD Render Camera** | Choose a camera in the render settings, or on the ROP. |
| **Validate Render Resolution** | Set the resolution of the task. |
| **Validate Wait For Render to Complete** | Turn on **Wait For Render to Complete** on the ROP. It's needed when you render on your machine. |
| **Validate USD Render Product Paths** | Add the scene name to the output path, as in the tip above. Off by default. |
| **Validate USD Render Arnold Settings** | With Arnold, use the **Arnold Product Type** on the render products, and turn on **Delegate Products** in the Husk settings of the ROP. |

## Learn more

- [Render products and AOV names](../../../../reference/addons/houdini/pipeline.md#render-products-and-aov-names): how the names are built, for every renderer
- [OpenUSD in Houdini](openusd.md): publishing the assets and shots you render
