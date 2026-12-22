---
title: "Working with Substance Painter"
sidebar_label: "Substance Painter"
description: "Working with Substance Painter in AYON, for artists: Setting the project mesh, Publishing textures, Known issues."
icon: substance-painter
help_article: 2948998
---

# Working with Substance Painter

## Introduction

The Substance Painter AYON integration allows you to:

- Set the project mesh and easily keep it in sync with updates of the model
- Easily export your textures as versioned publishes for others to load and update.

## AYON Tools

- **AYON Global Tools**

  - [Workfiles](../../../pipeline/workfiles.md)
  - [Publisher](../../../pipeline/publisher.md)
  - [Loader](../../../pipeline/loader.md)
  - [Scene Inventory](../../../pipeline/scene-inventory.md)

## Setting the project mesh

Substance Painter requires a project file to have a mesh path configured. As such, you can't start a workfile without choosing a mesh path.

To start a new project using a published model you can *without an open project* use AYON > Load.. > Load Mesh on a supported publish. This will prompt you with a New Project prompt preset to that particular mesh file.

If you already have a project open, you can also replace (reload) your mesh using the same Load Mesh functionality.

After having the project mesh loaded or reloaded through the loader tool the mesh will be *managed* by AYON. For example, you'll be notified on workfile open whether the mesh in your workfile is outdated. You can also set it to specific version using AYON > Manage.. where you can right click on the project mesh to perform *Set Version*

:::note

A Substance Painter project will always have only one mesh set. Whenever you trigger *Load Mesh* from the loader this will **replace** your currently loaded mesh for your open project.

:::

## Publishing textures

To publish your textures we must first create a `textureSet` publish instance.

To create a **TextureSet instance** we will use AYON's [Publisher](../../../pipeline/publisher.md) tool. Go to **AYON → Publish... → Textures**

![substance painter creator settings](assets/substance-painter/substance-painter-01.webp)

The texture set instance will define what Substance Painter export template (`.spexp`) to use and thus defines what texture maps will be exported from your workfile. This can be set with the **Output Template** attribute on the instance.

You can always edit your setting in Publish tab before publishing the instance.

![substance painter publisher settings](assets/substance-painter/substance-painter-02.webp)

:::note

The TextureSet instance gets saved with your Substance Painter project. As such, you will only need to configure this once for your workfile. Next time you can just click **AYON → Publish...** and start publishing directly with the same settings.

:::

### Publish per output map of the Substance Painter preset

The Texture Set instance generates a publish per output map that is defined in the Substance Painter's export preset. For example a publish from a default PBR Metallic Roughness texture set results in six separate published products (if all the channels exist in your file).

![Substance Painter PBR Metallic Roughness Export Preset](assets/substance-painter/substance-painter-03.webp)

When publishing for example a texture set with variant **Main** six instances will be published with the variants:

- Main.**BaseColor**
- Main.**Emissive**
- Main.**Height**
- Main.**Metallic**
- Main.**Normal**
- Main.**Roughness**

The bold output map name for the publish is based on the string that is pulled from the what is considered to be the static part of the filename templates in the export preset. The tokens like `$mesh` and `(_$colorSpace)` are ignored. So `$mesh_$textureSet_BaseColor(_$colorSpace)(.$udim)` becomes `BaseColor`.

An example output for PBR Metallic Roughness would be:

![Substance Painter PBR Metallic Roughness Publish Example in Loader](assets/substance-painter/substance-painter-04.webp)

## Known issues

### Can't see the AYON menu?

If you're unable to see the AYON top level menu in Substance Painter make sure you have launched Substance Painter through AYON [Launcher](../../../pipeline/tray-and-launcher-window.md) and that the AYON Integration plug-in is loaded inside Substance Painter: **Python > ayon_plugin**

:::info

It's possible the menu entry and plug-in are still named OpenPype instead of AYON.

:::

### Substance Painter + Steam

Running the steam version of Substance Painter within AYON will require you to close the Steam executable before launching Substance Painter through AYON. Otherwise the Substance Painter process is launched using Steam's existing environment and thus will not be able to pick up the pipeline integration.

This appears to be a limitation of how Steam works.

## Learn more

- [Substance Painter addon](../../../addons/3d-applications/substance-painter/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../addons/3d-applications/substance-painter/pipeline.md): the menus, products, loaders and publish checks.
