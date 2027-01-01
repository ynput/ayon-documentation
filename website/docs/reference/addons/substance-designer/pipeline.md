---
title: Substance Designer pipeline
sidebar_label: Pipeline
description: "How AYON works with Substance Designer: the AYON menu, workfiles and the metadata stored in packages, project templates at startup, the Textures, SBSAR and workfile products, publishing texture sets, loading textures and color management."
addon: substancedesigner
addon_repo: ayon-substance-designer
addon_version: 0.2.2
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-substance-designer/tree/0.2.2
---

# Substance Designer pipeline

<AddonInfo />

How AYON works in Substance Designer: the menu the [Substance Designer addon](index.md) adds, how products are created, published and loaded, and how packages are kept as workfiles and built from templates. The shared tools are described on their own pages; only the Substance Designer behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in Substance Designer's menu bar has only the AYON tools (with **Version Up Workfile** when its [core setting](../core/settings.md#tools-version-up-workfile) is on): no context line, workfile actions or workfile builder. Its label can be changed with the `AYON_MENU_LABEL` environment variable.

The integration runs as a Substance Designer Python plugin, `ayon_plugin`, which the launch adds to the `SBS_DESIGNER_PYTHON_PATH` environment variable, before the folders already set there.

</Column>
<Column>

![The AYON menu in Substance Designer: Create..., Load..., Publish..., Manage..., Library..., Version Up Workfile and Work Files...](assets/ayon-menu.webp)

</Column>
</Columns>

:::caution Keep `SBS_DESIGNER_PYTHON_PATH`
A studio setup that replaces `SBS_DESIGNER_PYTHON_PATH` in the environment of the launch, instead of adding to it, removes the AYON plugin and its menu.
:::

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `textureSet` | **Textures** | The output maps of one or more graphs, as `image` products, see [Texture sets](#texture-sets). |
| `sbsar` | **Sbsar** | The package, exported as an `.sbsar` file. |
| `workfile` | Created automatically | The package itself. |

The **Product type items** of each creator in the [Creator plugins](settings.md#creator-plugins) settings can list product types to create instead of the base type, see [Product types](../../pipeline/product-types.md).

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). Both creators need a current graph, a graph open from the package to publish, and stop with an error without one.

The **Textures** creator has these options:

- **Review**: marks the published images as reviewable. The default comes from the [Create Textures](settings.md#create-textures) settings.
- **File type**: the image format: bmp, dds, jpeg, jpg, png, tga, tif, surface, hdr, exr, jif, jpe or webp. The default comes from the settings, by default png.
- **Graphs To be Exported**: the graphs of the package to export. When none is selected, all graphs are exported.
- **Graph Outputs To be Exported**: the output maps to export. When none is selected, all outputs of the graphs are exported.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Substance Designer adds.

### What a publish does

- **Collect**: the path of the open package, the graphs and maps to export, and one image instance per graph and map. The images share the staging directory of their texture set, including a custom staging directory of the core addon.
- **Validate**: the addon has no validators of its own. Core's [shared validators](../core/pipeline.md#shared-validators) run as usual.
- **Extract**: **Save current workfile** saves the package first when it has unsaved changes, and stops the publish when a different workfile was opened during the publish. Then:
  - **Extract Textures as Graph Outputs** writes one image per graph and map.
  - **Extract SBSAR** exports the package of the graph named on the instance as an `.sbsar` file.
  - The package is the representation of the workfile product.
- **Integrate**: **Increment Workfile Version**, optional, saves the next version of the workfile after a successful publish.

### Texture sets

A texture set is published as separate `image` products, one for each graph and output map. The product name combines the instance name, the graph name and the map identifier, for example `textureSetMain_wood_basecolor`, and the images of a graph are grouped in the Loader under `<instance name>_<graph name>`. The texture set instance itself is not integrated. A texture set from the default PBR template, for example, publishes the `basecolor`, `normal`, `roughness`, `metallic`, `height` and `ambientocclusion` maps of each graph.

Each image has one representation in the chosen file type, tagged `review` for thumbnails, and the image gets the `review` family when the **Review** option is on. When the texture set uses a product type of its own from **Product type items**, the images take that product type; otherwise they are `image` products.

Publishing fails when a selected output map does not exist in one of the exported graphs, or when a graph fails to export.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load Texture** | `image` and `textures`, any representation | A bitmap resource in the resource folder `<project>_resources` of the current package. |

The **Resource Loading Options** choose how the file is stored in the package: **Linked** (the default), **CopiedAndLinked** or **BinaryEmbedded**.

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded textures. Updating a texture creates a new bitmap resource, because the path of an existing resource can't be changed. Removing it deletes the bitmap resource and its container metadata.

## Workfiles

Packages are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...** in the AYON menu). The workfile extensions are `.sbs`, `.sbsar` and `.sbsasm`; `.sbsar` and `.sbsasm` files are read-only. Opening a workfile through the tool unloads the packages that are open.

### AYON metadata

The workfile is the package of the current graph. Without a current graph, the tools find no workfile and nothing can be created. AYON keeps its context, the publish instances and the loaded containers as metadata of that package.

:::caution Keep the AYON metadata
Removing the AYON data from the metadata of the package loses the publish instances and the loaded containers.
:::

### Project templates

When Substance Designer starts without a workfile to open, either because opening the last workfile is off or because the last workfile does not exist, the addon builds a package from the [Project creation](settings.md#project-creation) settings, so artists don't have to create the graph with **File > New > Substance Graph...**. Each entry adds one graph, named after its **Graph Name**, to a temporary package `temp_ayon_package.sbs` in the local temp folder, and sets the output size of the graph to the entry's **Document Resolution**. With the default empty list, no package is built. The source of the graph depends on the template type:

- **Default Substance Template**: a template shipped with Substance Designer, chosen by name, for example **Metallic Roughness** or **Specular Glossiness**, as in **File > New > Substance Graph...**. The entry is skipped when the installed Substance Designer version doesn't have the template.
- **Custom Template**: a named graph in a studio `.sbs` file. The path can hold template keys such as `{root[work]}`. The entry is skipped when the graph name or the path is empty, or when the file or the graph in it does not exist.
- **Template By Task Types**: a studio `.sbs` file, with template keys in its path. The graph taken from it is the one whose identifier equals the name of the current task. The entry is skipped when the task type of the current task isn't one of the entry's **Task types** (an empty list matches every task), or when the file or the graph does not exist.

The dependencies of the template files are added to the package too. For each skipped entry, a message in the Substance Designer log says why, and which graphs the template file has when the graph wasn't found. The other entries are still created.

:::caution Save the temporary package
The temporary package is not a workfile. Work that stays in it is lost unless it is saved with the Workfiles tool.
:::

## Color management

When [color management](settings.md#color-management-imageio) is enabled, Substance Designer follows the global OCIO configuration, with optional file rules of its own, see [Color management on launch](../../pipeline/color-management-on-launch.md). Published images get a colorspace from Substance Designer's color management engine: the working colorspace for the `diffuse` and `basecolor` maps, and the raw colorspace for every other map.

## Troubleshooting

- **The AYON menu is missing**: Substance Designer wasn't started from the AYON Launcher, the `ayon_plugin` plugin isn't loaded (**Tools > Plugins Manager**), or a studio setup replaced `SBS_DESIGNER_PYTHON_PATH`, see [AYON menu](#ayon-menu).
- **The Steam version doesn't load AYON**: when Steam is already running, Substance Designer starts with Steam's environment and doesn't pick up the integration. Close Steam before launching Substance Designer from AYON.
- **Nothing can be created or published**: there is no current graph, see [AYON metadata](#ayon-metadata).

## Related

- [Substance Designer addon](index.md)
- [Substance Designer addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Substance Painter pipeline](../substance-painter/pipeline.md)
