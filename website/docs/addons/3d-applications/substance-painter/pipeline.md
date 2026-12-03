---
title: Substance Painter pipeline
sidebar_label: Pipeline
description: "How AYON works with Substance Painter: the AYON menu, workfiles and the metadata stored in projects, shelves, loading a mesh into a project, the Textures and workfile products, publishing texture sets with output templates, UDIMs and TX files, and color management."
addon: substancepainter
addon_repo: ayon-substance-painter
addon_version: 0.3.6
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-substance-painter/tree/0.3.6
---

# Substance Painter pipeline

<AddonInfo />

How AYON works in Substance Painter: the menu the [Substance Painter addon](index.md) adds, how projects are kept as workfiles, how a published mesh becomes the project mesh, and how texture sets are published. The shared tools are described on their own pages; only the Substance Painter behavior is here.

The integration runs as a Substance Painter Python plugin, `ayon_plugin`, which the addon adds to the `SUBSTANCE_PAINTER_PLUGINS_PATH` of the launched application. A startup script turns the plugin on the first time Substance Painter runs with AYON, so artists don't have to enable it in the **Python** menu.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) in Substance Painter's menu bar has **Create...**, **Load...**, **Publish...**, **Manage...**, **Library...** and **Work Files...**. The menu has no context line and no workfile actions.

<!-- screenshot: the AYON menu in Substance Painter -->

When a project is opened and it holds outdated loaded content, a pop-up offers to open the [Scene Inventory](../../../pipeline/scene-inventory.md).

## Workfiles

Projects are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...**). The workfile extensions are `.spp` and `.toc`.

AYON keeps the context, the loaded containers and the publish instances as metadata of the Substance Painter project, so a texture set instance is set up once per workfile and stays in it.

## Shelves

The [Shelves](settings.md#shelves) settings list folders that are added to Substance Painter as shelves when AYON starts in it, so studio brushes, smart materials and other resources are there for every artist. Paths can hold template keys, such as `{root[work]}` or `{folder[name]}`, filled from the current context. A path that fails to load is reported and skipped.

## Products

The creators of the [Publisher](../../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `textureSet` | **Textures** | The texture sets of the project, exported with an output template, as `image` products. |
| `workfile` | Created automatically when a project is open | The project itself. Its defaults are in the [Create Workfile](settings.md#create-workfile) settings. |

The **Textures** creator needs an open project. In Substance Painter 10 and newer it has a **Use selection** option, which keeps the layer stack nodes selected when the instance is created. It has these options:

| Option | What it controls |
|---|---|
| **Review** | Marks the published images as reviewable. On by default. |
| **Flatten Texture Sets As One Texture Output** | Exports several texture sets as one output, without the texture set name in the product names. Off by default. |
| **Export Texture Set(s)** | The texture sets to export. When none is selected, all are exported. |
| **Export Channel(s)** | The channels to export alone. When none is selected, all channels are exported. The list comes from the [Channel Mapping](settings.md#create-textures-channel-mapping) setting. |
| **Output Template** | The Substance Painter export preset (`.spexp`) that defines the output maps. |
| **Allow Skipped Output Maps** | Lets the publish ignore output maps that Substance Painter skips because the project lacks the channels they need. On by default. |
| **File type** | The image format, or **Based on output template**. |
| **Size** | The texture size from 128 to 8192, or the size of each texture set. |
| **Padding** | No padding (passthrough), or dilation: infinite, transparent, default background color or diffusion. Infinite by default. |
| **Dilation Distance** | The dilation distance from 0 to 256, used only with the dilation paddings. 16 by default. |

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Substance Painter adds.

### Texture sets

A texture set is published as separate `image` products: one per output map, per texture set and stack, and per UDIM sequence. The product name is built from the variant of the texture set instance, the texture set name, the stack name, the UV tile and the map name of the output template, without tokens such as `$mesh` and without the colorspace and UDIM parts. The images are grouped per variant in the Loader. The texture set instance itself is not integrated.

- **UDIMs**: the tiles of a map are published as one representation that lists its tiles.
- **Colorspace**: each image carries the colorspace reported by the export.
- **Review**: with **Review** on, the representations are tagged `review` and get the frame range 1001 to 1001, or the range of the UDIM tiles.
- **Product type**: with [Product type items](settings.md#create-textures-product-type-items) set on the creator, the images take the product type of the texture set instance; without it they are `image` products.

### What a publish does

- **Collect**: the path of the open project, the export configuration of each texture set, and one image instance per map. **Collect Export Preset for Single Texture Output** prepares the export when **Flatten Texture Sets As One Texture Output** is on.
- **Validate**: **Validate output maps** checks that the selected export channels exist, then runs a minimal 2x2 test export to confirm that every output map of the template is generated. A missing map is turned off when **Allow Skipped Output Maps** is on, and fails the publish otherwise. Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.
- **Save**: **Save current workfile** saves the project before extraction when it has unsaved changes. It stops the publish when a different workfile was opened during the publish.
- **Extract**: **Extract Texture Set** runs the Substance Painter export with the collected configuration. The project is the representation of the workfile product.
- **Integrate**: **Increment Workfile Version**, optional, saves the next version of the workfile after a successful publish.

### Extract TX

**Extract TX** adds a `tx` representation to each published image, made with OpenImageIO's `maketx`. The image is converted from its colorspace to the rendering role colorspace of its OCIO config, with the default arguments of Arnold's TX Manager. Images without colorspace data are skipped. The plugin is on, optional and active by default, see [Publishers](settings.md#publishers).

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load mesh** | Any product with an `.abc`, `.fbx`, `.obj`, `.gltf`, `.usd`, `.usda` or `.usdc` representation | A new Substance Painter project from the mesh, or the new mesh of the open project. |

The loader asks for a project template from the [Load Mesh](settings.md#load-mesh) settings, and whether to import cameras and to preserve strokes. Without an open project it creates a new project from the mesh with the chosen template. With an open project it reloads the mesh of that project, because a project has exactly one mesh.

The mesh is tracked as a loaded product, so it can be updated or switched in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**). Updates always preserve strokes and keep the camera choice made at load time.

## Color management

When [color management](settings.md#color-management-imageio) is enabled, Substance Painter follows the global OCIO configuration, with optional file rules of its own, see [Color management on launch](../../../pipeline/color-management-on-launch.md).

## Related

- [Substance Painter addon](index.md)
- [Substance Painter addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Substance Designer pipeline](../substance-designer/pipeline.md)
