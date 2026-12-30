---
title: "Publishing and loading in Fusion"
sidebar_label: "Publishing and loading"
description: "How to publish renders and still images from Fusion with AYON, choose where they render, and load and update footage, geometry and comps."
icon: fusion
---

# Publishing and loading

In Fusion, a product is a Saver. One comp can have several: the final, a matte, a still for the producer.

## Publish a render

Say the comp is ready for dailies.

**Create the product.** Open **Create...** and choose **Render (saver)**. Name the variant, for example `Main`, and connect the new Saver to the end of your comp.

**Choose the frames.** **Frame range source** normally follows your shot. You can also take the range from the comp's timeline or its render in and out points, or type your own.

**Publish.** Open **Publish...**, write what changed and click **Publish**. Only the Savers you're publishing are rendered, so your test Savers don't slow things down.

The Saver stays in your comp. After the next change, you only publish again.

**Need just one frame?** Create an **Image (saver)** and type the frame.

## Choose where it renders

- **Local machine rendering:** Fusion renders while you wait.
- **Use existing frames:** you've already rendered the Saver and checked the result.
- **Farm rendering:** the farm renders and publishes, and you can keep working.

## When a check stops you

- **The Saver is passed through.** A disabled Saver can't be published. Turn it on, or switch its product off in the Publisher.
- **The Saver has no input.** It isn't connected to anything yet.
- **Frames are missing.** You chose existing frames, but not all of them are there. Repair switches to local rendering.
- **The frame range doesn't fit.** Choose **Set Frame Range** in the AYON window.

## Load what others published

**Load...** brings in more than footage: Alembic, FBX and USD files get their own tools, and a published comp is pasted into yours.

**Manage...** shows which versions you have. It can also give the tools a color, which makes them easy to find in a big flow.

:::tip

**Duplicate with input connections** in the AYON window copies the selected tools and keeps them connected to the same inputs.

:::
