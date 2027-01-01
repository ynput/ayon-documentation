---
title: "Render proxies in Maya"
sidebar_label: "Render proxies"
description: "How to publish and load render proxies in Maya with AYON: Arnold standins with viewport proxies and looks, V-Ray proxies and Redshift proxies."
icon: maya
help_article: [2888902, 3842653, 0021176]
---

# Render proxies

A forest doesn't fit in the viewport. With a proxy, Maya only shows a placeholder, and the renderer reads the real geometry when it needs it.

All three renderers work alike: select the geometry, create the product for your renderer and publish. For V-Ray and Redshift, **Export animation** decides between a single frame and an animation. An Arnold Scene Source always has the frame range of the product, so set the same start and end for a single frame.

## Arnold

Create an **Arnold Scene Source**, and load it as a **standin**. You can also load ordinary Alembic products as standins, such as an animation, without publishing anything extra. It's an easy way to make a slow lighting scene fast.

**Do you want to see something better than a box?** Create an **Arnold Scene Source Proxy** instead. It has a `proxy_SET`, where you put a light version of the geometry. The viewport shows that one, and the render uses the full one.

![The content and the proxy geometry in their sets](assets/arnold-07.webp)

Put the meshes themselves in the sets, not their groups, and use the same names in both. The two versions have to be in different groups.

**Looks** can be assigned to standins in the [Look Assigner](publishing-and-loading.md#dress-a-model), like on regular geometry. The proxy version is the exception, so give it its materials before you publish.

## V-Ray

Create a **VRay Proxy**. AYON publishes a `vrmesh` and an Alembic, and loads the Alembic when it's there, because looks only work with that one.

![Loading a V-Ray proxy](assets/vray-02.webp)

## Redshift

Create a **Redshift Proxy**. When you load it, you get a mesh with the proxy attached, shown as a bounding box.
