---
title: Maya third-party plugins
sidebar_label: Third-party plugins
description: "How the AYON Maya addon creates, publishes and loads the data of the third-party Maya plugins Yeti, XGen, Ornatrix and Multiverse: their products, creator options, validators, loaders and Scene Inventory actions."
addon: maya
addon_repo: ayon-maya
addon_version: 0.6.16
addon_flags: []
verified: 2026-12-04
sources:
  - https://github.com/ynput/ayon-maya/tree/0.6.16
---

# Maya third-party plugins

<AddonInfo />

The [Maya addon](index.md) supports four third-party Maya plugins for hair, fur and USD: Yeti, XGen, Ornatrix and Multiverse. For each of them it has creators, validators and loaders, so their data is published and loaded like any other product. The plugin itself has to be installed and loaded in Maya. The Ornatrix and Multiverse creators are off by default; a studio that uses them switches them on in the [Creators](settings.md#creators) settings. How a publish runs in Maya is described in [Maya pipeline](pipeline.md#publishing), and the renderers in [Maya rendering and renderers](rendering.md).

## Yeti

Yeti fur is published in two forms: a **cache** that stores the simulated fur, and a **rig** that stores the Yeti node graph so it can be connected to animated geometry later.

### Products

| Product base type | Creator | What is published |
|---|---|---|
| `yeticache` | Yeti Cache | A sequence of `.fur` files over the scene time range, and a `.fursettings` file with the Yeti node settings |
| `yetiRig` | Yeti Rig | A Maya scene with the Yeti nodes, the rig settings (the input connections collected from the `input_SET`) and a one-frame Yeti cache |
| `yeticacheUE` | Unreal - Yeti Cache | Yeti caches for Unreal Engine, as Alembic |

The **Yeti Cache** creator has **Submit to Farm**, **Preroll** (frames simulated before the cache starts), the frame range and **Samples** (3 by default).

### Validators

- **Yeti Rig Cache State** (`yetiRig`): fails when a Yeti node is set to the `cache` input mode or has a cache file set. The repair action resets both.
- **Yeti Rig Input Shapes In Instance** (`yetiRig`): fails when an input mesh of the rig is not part of the instance hierarchy.
- **Yeti Rig Settings** (`yetiRig`): fails when no rig settings were collected, or an input connection has a source or destination without a `cbId`.
- **Yeti Render Script Callbacks** (`renderlayer`): fails when the pre or post render callbacks of the render settings call Yeti scripts while Yeti is not loaded, which would break the render.

### Loading

| Loader | Loads | What it does |
|---|---|---|
| **Load Yeti Cache** | `yeticache`, `yetiRig` (`.fur`) | Creates the Yeti nodes from the `.fursettings` file and points them to the cache files. |
| **Load Yeti Rig** | `yetiRig` (`.ma`) | References the rig. With **Create Yeti Cache instance on load** (on by default), it also creates a `yeticache` instance for it. |

### Scene Inventory

- **Connect Yeti Rig**: connects a loaded rig with an animation or point cache.

## XGen

### Products

| Product base type | Creator | What is published |
|---|---|---|
| `xgen` | Xgen | An `.xgen` file and a Maya scene, for one XGen collection. The creator has **Submit to Farm** |

When a render is submitted to the farm, **Extract Workfile Xgen** prepares the XGen side car files of the workfile, and **Reset Xgen Attributes** restores the original attribute values after publishing.

### Validators

- **Validate Xgen** (`xgen`): fails when the instance holds more than one node or a node that is not an `xgmPalette` (a collection in Maya), when the collection has inactive modifiers, or when the collection has no namespace.

### Loading

| Loader | Loads | What it does |
|---|---|---|
| **Reference Xgen** | `xgen` (`.ma`, `.mb`) | References the published XGen collection. |

### Scene Inventory

- **Connect Xgen**: connects a loaded collection with an animation or point cache.

## Ornatrix

### Products

| Product base type | Creator | What is published |
|---|---|---|
| `oxcache` | Ornatrix Cache | The Ornatrix hair as Alembic (`.abc`), with a cache settings file |
| `oxrig` | Ornatrix Rig | A Maya scene with the Ornatrix nodes, their rig settings and an Alembic cache |

The **Ornatrix Cache** creator has **Submit to Farm**, the frame range, **Format** (Ogawa or HDF5), **Use Render Version**, **Up Direction**, and switches for the strand data, strand ids and groups, widths, texture coordinates, normals and velocities that are exported.

### Validators

- **Validate Ornatrix Cache Content** (`oxcache`, `oxrig`): fails when the instance has no Ornatrix `HairShape` node to cache.
- **Validate Ornatrix Rig Content** (`oxrig`): fails when a member has no shape, or its shape is not connected to Ornatrix nodes.

### Loading

| Loader | Loads | What it does |
|---|---|---|
| **Ornatrix Alembic Loader** | `oxcache`, `oxrig` (`.abc`) | Loads the cache, with import options. |
| **Load Ornatrix Rig** | `oxrig` (`.ma`) | References the rig. With **Create Ornatrix Cache instance on load** (on by default), it also creates a cache instance for it. |

### Scene Inventory

- **Connect Ornatrix Rig**: connects a loaded rig with an animation or point cache.

## Multiverse

All Multiverse creators are off by default. They publish USD data through the Multiverse plugin.

### Products

| Product base type | Creator | What is published |
|---|---|---|
| `usd` | Multiverse USD Asset | A `.usd` file, or `.usdz` |
| `mvUsdComposition` | Multiverse USD Composition | A `.usda` composition file, with layers written as compound layers when the option is set |
| `mvUsdOverride` | Multiverse USD Override | A `.usda` override file |
| `mvLook` | Multiverse Look | USD look data. The creator has a file format and **Publish MipMap** |

The creators show the Multiverse export options, for example **Strip Namespaces**, **Merge Transform and Shape**, **Write Ancestors**, **Flatten Content**, and what an override writes: transforms, visibility, attributes, materials and variants.

### Validators

- **Validate mvLook Data** (`mvLook`): fails when the instance is empty, when a file node of the look uses no texture or a texture that doesn't exist, or, with **Publish MipMap** on, when a texture has no mipmap. The mipmap check only warns unless the publish intent is `-` or `Final`.

### Loading

| Loader | Loads | What it does |
|---|---|---|
| **Load USD to Multiverse** | `usd`, `mvUsdComposition`, `mvUsdOverride`, `model`, `pointcache`, `animation` (`.usd`, `.usda`, `.usdc`, `.usdz`, `.abc`) | Loads the file as a Multiverse compound. Off by default. |
| **Load Usd Override into Compound** | `mvUsdOverride` (`.usd`, `.usda`) | Adds the override to the Multiverse compound chosen in the loader options. Off by default. |

A Multiverse look is loaded with the **Reference** loader.

## Related

- [Maya addon](index.md)
- [Maya pipeline](pipeline.md)
- [Maya rendering and renderers](rendering.md)
- [Maya addon settings](settings.md)
