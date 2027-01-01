---
title: "Publishing and loading in Cinema 4D"
sidebar_label: "Publishing and loading"
description: "How to match a Cinema 4D scene to its task with AYON, publish Alembic caches and cameras, and load and update published work."
icon: cinema4d
---

# Publishing and loading

Caches and cameras leave Cinema 4D as Alembic, so it doesn't matter which application the next artist uses.

## Match the scene to the shot

Before you animate, make sure the timeline is right. In the **AYON** menu, **Reset Frame Range** sets the frames and the FPS, **Reset Scene Resolution** sets the render size, and **Reset Colorspace** sets the color management.

## Publish a cache

Say you've finished an animation, and it has to be rendered in another application.

**Create the product.** Select what you want to export, open the Publisher and create a **Pointcache**. Name the variant, for example `Main`.

![The Publisher in Cinema 4D](../assets/cinema4d/cinema4d-02.webp)

**Publish.** Check the frame range, write what changed and click **Publish**.

The product remembers what to export and how. Next time, open the same project and publish again. With several products in one project, a single publish exports them all.

**The same steps work for** a camera: select it and create a **Camera**. There's also **Redshift Proxy**, and **Review** for a preview from the viewport.

## Publish a render

Create a **Render**, and AYON adds a **take** for it. After that, every take in the project is in the Publisher, so you can render the same scene with different settings and choose there which takes go out.

## Load what others published

Open the Loader and right-click a product to load it. Caches and cameras come in as Alembic, and Cinema 4D projects as an XRef.

![Loading a cache](../assets/cinema4d/cinema4d-03.webp)

You can make a loaded cache editable with `C` and carry on from there. AYON still knows it, so you can update it in the Scene Inventory.

![The Scene Inventory](../assets/cinema4d/cinema4d-04.webp)
