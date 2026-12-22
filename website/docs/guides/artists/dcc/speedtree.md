---
title: "Working with SpeedTree"
sidebar_label: "SpeedTree"
description: "Working with SpeedTree in AYON, for artists: Quick Start, Workfiles Management, Create and Publish Products, Load Product."
icon: speedtree
help_article: 1430359
---

# Working with SpeedTree

### Introduction

The SpeedTree AYON integration lets you:

- Export your vegetation files in fbx format with xml file as versioned publishes for others to load and update in the third-party software.

## Quick Start

Once your admin configures AYON to work with SpeedTree, you'll find the SpeedTree icon in the [Launcher](../../../pipeline/tray-and-launcher-window.md).

### Launch Via AYON Launcher

On launching speedtree via ayon [Launcher](../../../pipeline/tray-and-launcher-window.md), AYON sets up ayon tools and initiazlize workfile if configured by admins.

![Launch Via AYON Launcher](assets/speedtree/speedtree-01.webp)

### Initialize Workfile

Admins can configure the SpeedTree addon to automatically initialize a workfile when launching SpeedTree from the launcher. If your admin has set it up, you won't need to choose the spm to start your project.

For more info, see [Custom Template Path](../../../addons/3d-applications/speedtree/index.md).

:::info

Once SpeedTree launched and spm project is automatically created, a `Blank.spm` file or any predefined template spm is saved as a local temp file by default. Make sure to use the [Workfiles](../../../pipeline/workfiles.md) tool to save your files; otherwise, your work inside `Blank.spm` will be lost if you close the SpeedTree application.

:::

## AYON Tools

You can access AYON toolset in SpeedTree via floating window containing `AYON` tools.

:::info

**AYON menu functions as a standalone floating UI element.**   
Users cannot close the window using the standard close icon.

:::

- **AYON Global Tools**

  - [Workfiles](../../../pipeline/workfiles.md)
  - [Publisher](../../../pipeline/publisher.md)
  - [Loader](../../../pipeline/loader.md)

![AYON Tools](assets/speedtree/speedtree-02.webp)

## Workfiles Management

![image](assets/speedtree/speedtree-03.webp)

Navigate to the `AYON` tools and trigger [Workfiles](../../../pipeline/workfiles.md) and hit `Save As`. Your document will be properly named and versioned following rules set for the active project and saved to the correct folder location automatically.Think of this tool as a substitude for classic `File > Save` and `File > Open` as you will use it exclusively when in `AYON` Photoshop mode.

## Create and Publish Products

### Publishing Model

![Publishing Model](assets/speedtree/speedtree-04.webp)

Navigate to **AYON -> Publish -> Create Tab** to create publish instance for the foliage which need to be published.

Switching to **Publish Tab** and hitting `Publish` button will produce a 3d model (FBX) along with `.xml` file storing the data of the foliage.

## Load Product

### Load Workfile

![Load Workfile](assets/speedtree/speedtree-05.webp)

### 

Navigate to **AYON -> Load** to load any already published `workfile` products which replaces your current active scene and become new work file version automatically.

:::note

Due to API limitations of Speedtree there is currently only limited support of AYON [Loader](../../../pipeline/loader.md) tool which can be only used for opening `workfile` products.

Ingesting a speedtree workfile into the Project using Tray Publisher beforehand allowing for customization to some degree. See [Tray Publisher](../../../addons/essentials/traypublisher/pipeline.md).

:::

## Learn more

- [SpeedTree addon](../../../addons/3d-applications/speedtree/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../addons/3d-applications/speedtree/pipeline.md): the menus, products, loaders and publish checks.
