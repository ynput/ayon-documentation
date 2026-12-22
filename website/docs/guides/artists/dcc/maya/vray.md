---
title: "Working with V-Ray in Maya"
sidebar_label: "V-Ray"
description: "Working with V-Ray in Maya, for artists: Loading VRay Proxies."
icon: maya
help_article: 3842653
---

# Working with V-Ray in Maya

## Introduction

AYON support publishing, loading and using of VRay Proxy in look management. Their underlying format can be either vrmesh or alembic.

:::danger

**vrmesh or alembic and look management**  

Be aware that **vrmesh** cannot be used with looks as it doesn't retain IDs necessary to map shaders to geometry.

:::

### Creating VRay Proxy

To create VRay Proxy, select geometry you want and - **AYON → Create ...** select **VRay Proxy**. Name your product as you want and press **Create** button.

This will create `vrayproxy` set for your product. You can set some options in Attribute editor, mainly if you want export animation instead of single frame.

![Maya - VRay Proxy Creation](assets/vray-01.webp)

### Publishing VRay Proxies

VRay Proxy can be published - **AYON → Publish ...**. It will publish data as VRays `vrmesh` format and as Alembic file.

## Loading VRay Proxies

You can load VRay Proxy using loader - **AYON → Loader ...**

Select your product and right-click. Select **Import VRay Proxy (vrmesh)** to import it.

![Loading VRay Proxies](assets/vray-02.webp)

:::info

Note that even if it states `vrmesh` in descriptions, if loader finds Alembic published along (default behavior) it will use abc file instead of vrmesh as it is more flexible and without it looks doesn't work.

:::

## Learn more

- [Maya addon](../../../../addons/3d-applications/maya/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../addons/3d-applications/maya/pipeline.md): the menus, products, loaders and publish checks.
