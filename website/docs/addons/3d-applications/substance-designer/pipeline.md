---
title: Substance Designer pipeline
sidebar_label: Pipeline
description: "How AYON works with Substance Designer: the AYON menu, workfiles and the metadata stored in packages, project templates at startup, the Textures, SBSAR and workfile products, publishing texture sets, loading textures and color management."
addon: substancedesigner
addon_repo: ayon-substance-designer
addon_version: 0.2.1
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-substance-designer/tree/0.2.1
---

# Substance Designer pipeline

<AddonInfo />

How AYON works in Substance Designer: the menu the [Substance Designer addon](index.md) adds, how packages are kept as workfiles, how graphs are created from templates, and how textures are published and loaded. The shared tools are described on their own pages; only the Substance Designer behavior is here.

The integration runs as a Substance Designer Python plugin, `ayon_plugin`, which the addon adds to the `SBS_DESIGNER_PYTHON_PATH` of the launched application.

## AYON menu

The [AYON menu](../../../pipeline/ayon-menu.md) in Substance Designer's menu bar has **Create...**, **Load...**, **Publish...**, **Manage...** and **Library...**, then **Version Up Workfile**, shown when its [core setting](../../essentials/core/settings.md#tools-version-up-workfile) is on, and **Work Files...**. The menu has no context line and no workfile actions.

<!-- screenshot: the AYON menu in Substance Designer -->

## Workfiles

Packages are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...**). The workfile extensions are `.sbs`, `.sbsar` and `.sbsasm`; `.sbsar` and `.sbsasm` files are read-only. Opening a workfile through the tool unloads the packages that are open.

The workfile is the package of the current graph. AYON keeps its context, the publish instances and the loaded containers as metadata of that package, so the metadata must not be removed. Without a current graph, the tools find no workfile and nothing can be created.

### Project templates

When Substance Designer starts without a workfile to open, either because opening the last workfile is off or because the last workfile does not exist, the addon builds a package from the [Project creation](settings.md#project-creation) settings. Each entry adds one graph, named after its **Graph Name**, to a temporary package `temp_ayon_package.sbs` in the local temp folder, and sets the output size of the graph to the entry's **Document Resolution**. With the default empty list, no package is built.

| Template type | Source of the graph |
|---|---|
| **Default Substance Template** | A template shipped with Substance Designer, chosen by name, for example **Metallic Roughness** or **Specular Glossiness**. |
| **Custom Template** | A named graph in a studio `.sbs` file. The path can hold template keys such as `{root[work]}`. The entry is skipped when the graph name or the path is empty, or the file does not exist. |
| **Template By Task Types** | A studio `.sbs` file, with template keys in its path. The graph taken from it is the one whose identifier equals the name of the current task. The entry is skipped when the file does not exist. |

The dependencies of the template files are added to the package too.

:::caution Save the temporary package
The temporary package is not a workfile. Work that stays in it is lost unless it is saved with the Workfiles tool.
:::

## Products

The creators of the [Publisher](../../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `textureSet` | **Textures** | The output maps of one or more graphs, as `image` products. |
| `sbsar` | **Sbsar** | The package, exported as an `.sbsar` file. |
| `workfile` | Created automatically | The package itself. |

Both creators need a current graph and stop with an error without one. The **Product type items** of each creator in the [Creator plugins](settings.md#creator-plugins) settings can list product types to create instead of the base type, see [Product types](../../../pipeline/product-types.md).

The **Textures** creator has these options:

| Option | What it controls |
|---|---|
| **Review** | Marks the published images as reviewable. The default comes from the [Create Textures](settings.md#create-textures) settings. |
| **File type** | The image format: bmp, dds, jpeg, jpg, png, tga, tif, surface, hdr, exr, jif, jpe or webp. The default comes from the settings, by default png. |
| **Graphs To be Exported** | The graphs of the package to export. When none is selected, all graphs are exported. |
| **Graph Outputs To be Exported** | The output maps to export. When none is selected, all outputs of the graphs are exported. |

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Substance Designer adds.

### Texture sets

A texture set is published as separate `image` products, one for each graph and output map. The product name combines the instance name, the graph name and the map identifier, for example `textureSetMain_wood_basecolor`, and the images of a graph are grouped in the Loader under `<instance name>_<graph name>`. The texture set instance itself is not integrated.

Each image has one representation in the chosen file type, tagged `review` for thumbnails, and the image gets the `review` family when the **Review** option is on. When the texture set uses a product type of its own from **Product type items**, the images take that product type; otherwise they are `image` products.

Publishing fails when a selected output map does not exist in one of the exported graphs, or when a graph fails to export.

### What a publish does

- **Collect**: the path of the open package, the graphs and maps to export, and one image instance per graph and map. The images share the staging directory of their texture set, including a custom staging directory of the core addon.
- **Save**: **Save current workfile** saves the package before extraction when it has unsaved changes. It stops the publish when a different workfile was opened during the publish.
- **Extract**: **Extract Textures as Graph Outputs** writes one image per graph and map. **Extract SBSAR** exports the package of the graph named on the instance as an `.sbsar` file. The package is the representation of the workfile product.
- **Integrate**: **Increment Workfile Version**, optional, saves the next version of the workfile after a successful publish.

The addon has no validators of its own. Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as usual.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load Texture** | `image` and `textures`, any representation | A bitmap resource in the resource folder `<project>_resources` of the current package. |

The **Resource Loading Options** choose how the file is stored in the package: **Linked** (the default), **CopiedAndLinked** or **BinaryEmbedded**. Loaded textures are listed in the [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**). Updating a texture creates a new bitmap resource, because the path of an existing resource can't be changed. Removing it deletes the bitmap resource and its container metadata.

## Color management

When [color management](settings.md#color-management-imageio) is enabled, Substance Designer follows the global OCIO configuration, with optional file rules of its own, see [Color management on launch](../../../pipeline/color-management-on-launch.md). Published images get a colorspace from Substance Designer's color management engine: the working colorspace for the `diffuse` and `basecolor` maps, and the raw colorspace for every other map.

## Related

- [Substance Designer addon](index.md)
- [Substance Designer addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Substance Painter pipeline](../substance-painter/pipeline.md)
