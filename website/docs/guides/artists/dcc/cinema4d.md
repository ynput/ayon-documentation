---
title: "Working with Cinema 4D"
sidebar_label: "Cinema 4D"
description: "Working with Cinema 4D in AYON, for artists: Addon Features, Publishing Products, Loading Products, Manage Loaded Products, FAQ."
icon: cinema4d
help_article: 7284251
---

# Working with Cinema 4D

## Introduction

The AYON Cinema4D integration addon allows you to manage your Cinema4D workfiles, load versioned content and manage it all nicely directly within the AYON ecosystem and easily produce predictable caches back out for easy loading into other integrations in the AYON ecosystem.

## Addon Features

### AYON Menu

Once you launch **Cinema4D** via AYON [Launcher](../../../pipeline/tray-and-launcher-window.md), an AYON Menu will be present in the menu header which is a clear indication of running **Cinema4D** in AYON context.

This AYON Menu provides access to AYON's tools for workfiles, loading and managing content and publishing (exporting) from your Cinema4D workfile.

![AYON Menu](assets/cinema4d/cinema4d-01.webp)

### AYON Tools

These are the standard AYON core tools in tandem with the Integrations.

- **AYON Global Tools**  
  ∘ [Workfiles](../../../pipeline/workfiles.md)   
  ∘ [Publisher](../../../pipeline/publisher.md)   
  ∘ [Loader](../../../pipeline/loader.md)   
  ∘ [Scene Inventory](../../../pipeline/scene-inventory.md)
- [**Workfile actions**](#workfile-actions)  
  ∘ Reset Frame Range  
  ∘ Reset Scene Resolution

  ∘ Reset Colorspace
- **Pipeline Tools**

  ∘ [Experimental tools](../../../pipeline/experimental-tools.md)

### Workfile Actions

They are used to set scene data.

- Reset Frame Range: Set the Cinema4D timeline frame range and FPS as defined on the current task in AYON.
- Reset Scene Resolution: Set the render resolution as defined on the current task in AYON.
- Reset Colorspace: Set the OCIO conifg as defined on the current task in AYON.

## Publishing Products

### Publish workflow

Using the [Publisher](../../../pipeline/publisher.md) you can define reusable *instances* in the scene that define what to export. They also store the attributes and settings used to export. This way you don't need to define each time what to publish, but once set up you can consistently generate published products from your workfile for all outputs at once.

![Publish workflow](assets/cinema4d/cinema4d-02.webp)

### Available Products to publish

- Camera: Camera cached to alembic.
- Pointcache: Alembic export.
- Workfile: A publish of your workfile.

## Loading Products

### Loading workflow

Using the [Loader](../../../pipeline/loader.md) you can load available publishes in AYON into Cinema4D. The loaded containers will be *managed*. This means that AYON will remain aware of the loaded content and allows you to update their versions easily.

![Loading workflow](assets/cinema4d/cinema4d-03.webp)

For example, you can load an Alembic pointcache product, continue your work on it - including making them editable (*Cinema4D shortcut* `C`) - and update the loaded versions via the inventory.

### Available Loaders

You can current load:

- Cameras
- Pointcaches (Alembic)
- XRef

## Manage Loaded Products

Using the [Scene Inventory](../../../pipeline/scene-inventory.md) you can managed loaded products in your workfile.  
For More info, See [Scene Inventory](../../../pipeline/scene-inventory.md).

![Manage Loaded Products](assets/cinema4d/cinema4d-04.webp)

## FAQ

- Unable to see the AYON menu when launching Cinema4D? See [Install Qt library for Cinema4D](../../../addons/3d-applications/cinema4d/index.md).
- Having issues with the Redshift Render View having odd scaling? See [High DPI scaling](../../../addons/3d-applications/cinema4d/index.md).

## Learn more

- [Cinema 4D addon](../../../addons/3d-applications/cinema4d/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../addons/3d-applications/cinema4d/pipeline.md): the menus, products, loaders and publish checks.
