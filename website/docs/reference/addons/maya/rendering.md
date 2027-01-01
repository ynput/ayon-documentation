---
title: Maya rendering and renderers
sidebar_label: Rendering
description: "How the AYON Maya addon handles rendering: the supported renderers, creating render instances and applying the render settings, local and farm renders, the render validators, and the products and loaders of Arnold, V-Ray and Redshift."
addon: maya
addon_repo: ayon-maya
addon_version: 0.6.17
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-maya/tree/0.6.17
---

# Maya rendering and renderers

<AddonInfo />

The [Maya addon](index.md) reads the render layers of Maya's Render Setup, works out the images each renderer will write, and publishes them as a `renderlayer` product. It also publishes and loads the proxies, scene files and volumes of the renderers. The settings for it are in the [Render settings](settings.md#render-settings). How a publish runs in Maya is described in [Maya pipeline](pipeline.md#publishing).

## Supported renderers

The addon works out the expected render products for these renderers:

| Renderer | Render settings in AYON | Products and loaders |
|---|---|---|
| Arnold | Image prefix, image format, multilayer EXR, tiled output, AOVs, additional options | [Arnold](#arnold) scene source, standin loader, VDB loader |
| V-Ray | Image prefix, production engine, image format, AOVs, additional options | [V-Ray](#v-ray) proxy and scene, VDB loader |
| Redshift | Image prefix, global illumination engines, image format, multipart EXR, force combine, AOVs, additional options | [Redshift](#redshift) proxy, VDB loader |
| Renderman | Image prefix and the output directories of image, display filters, sample filters, Cryptomatte and watermark, additional options | |
| Maya Hardware 2.0 | Image prefix | |

The scene's renderer is read when the render settings are applied. Another renderer is not supported and raises an unsupported renderer error.

## Creating render instances

The **Render** creator (`renderlayer`) in the [Publisher](../../pipeline/publisher.md) makes one instance for each render layer of the scene's Render Setup. Its attributes:

- **Render target**: where the render is made: **Local machine rendering**, **Use existing frames (local)** or **Farm Rendering**. The farm option publishes through the render farm integration, such as the Deadline addon. The default comes from the [Default Render Target](settings.md#render-settings) setting, **Farm Rendering** by default.
- **Local render method**: shown for **Local machine rendering**: **Batch Render** or **Render Sequence**, see [Local render and farm](#local-render-and-farm). The default comes from the [Default Local Render Method](settings.md#render-settings) setting, **Batch Render** by default.
- **Review**: marks the render as reviewable.
- **Extend Frames**: renders and publishes only the frames after those of the previous publish, and publishes them together with the frames rendered before.
- **Override Existing Frame**: renders frames again even when they exist.
- **Render Frames In Tiles**, **Tiles X**, **Tiles Y**: split each frame in regions that Deadline renders as separate tasks and assembles into full frames. It has nothing to do with tiled EXR files.
- **Convert EXR To Scanline**: converts the rendered EXRs from tiled to scanline when they are published on the farm. Compositing applications such as Nuke read scanline EXRs faster.
- **Use Referenced AOVs**: includes the AOVs from referenced scenes.
- **Render Setup Include Lights**: includes all lights in the render layer. The default comes from the render settings.

The **Render Setup Preset** creator (`rendersetup`) publishes the Render Setup of the scene as a JSON template, and the **Load RenderSetup template** loader overwrites the current Render Setup with a published one.

### Applying render settings

When **Apply Render Settings on creation** is on, creating a Render instance applies the render settings of the project to the scene. **Set workfile attributes > Render Settings** in the AYON menu applies them too. They set the image prefix, the image format and the AOVs of the active renderer, the default render image folder, the AOV separator, and the additional attributes listed in the settings.

## Publishing renders

### Local render and farm

A local render is made by the **Extract Local Render** plugin, unless the instance is set to render on the farm. It uses the **Local render method** of the instance:

- **Batch Render**: Maya's batch render of the layer.
- **Render Sequence**: Maya's Render Sequence, inside the current Maya session, which needs no extra Arnold batch render license. The extractor sets the Render Sequence options it needs (current layer, all renderable cameras, the render resolution, the `images` folder of the workspace) and restores the artist's options afterwards. When Render Sequence is not available, in batch mode, for a renderer without a Render Sequence procedure, or for Arnold with `MTOA_ARV_SEQUENCE` set, Batch Render is used.

Arnold cannot render deep EXR on the GPU, so a local Arnold render of deep EXR switches to the CPU for the render and restores the render device afterwards. When a render does not write an expected file, the publish error names the render method, the renderer and the render layer.

For farm renders, **Collect Render Layers** gathers the render layers, their AOVs, cameras and frame ranges. The **Sync render version with workfile** setting makes the render version follow the workfile version. A render can also be attached to a product version, since a plugin works out the future version of the product. The submission itself belongs to the [Deadline addon](../deadline/index.md).

The cache products (`ass`, `animation`, `pointcache`, `oxcache`, `proxyAbc`, `redshiftproxy`, `vrayproxy`, `xgen`, `yeticache`) can be collected as farm instances for a remote publish.

### Validators

- **Images File Rule (Workspace)**: fails when the `images` file rule of the Maya workspace doesn't match the default render image folder of the project settings.
- **No Default Cameras Renderable**: fails when a default (startup) camera is set to render.
- **Render Single Camera**: fails when the layer has more than one renderable camera and the image prefix has no `<Camera>` token.
- **Render Passes / AOVs Are Registered**: fails when a created AOV or render element is not registered in the database as a product of the layer.
- **Validate Render Settings**: fails when the render settings of the scene can't be published: animation is off, the image prefix lacks a needed token or has an AOV token where the renderer doesn't want one, the frame padding isn't 4, the V-Ray AOV separator differs from the project settings, or an attribute listed in the settings has another value. An image prefix that only differs from the project settings is a warning. The repair action applies the prefix, the separator and the attributes of the project settings.
- **Validate Resolution**: fails when the render resolution doesn't match the AYON context.
- **Current Render Layer Has Renderable Camera**: fails when the current render layer has no renderable camera, which makes Redshift abort the render even for another layer.
- **Validate Existing Frames**: fails when a file of the representations is missing on disk, for a local render that uses existing frames.
- **VRay Distributed Rendering**: fails when V-Ray Distributed Rendering is on and not set to be ignored in batch mode.
- **VRay Referenced AOVs**: fails when the instance uses referenced AOVs but **Use referenced** is off in the V-Ray render settings. The repair action turns it on.
- **VRay Translator Settings**: fails when the V-Ray settings don't allow extracting `.vrscene` files.
- **Yeti Render Script Callbacks**: fails when the render callbacks call Yeti scripts while Yeti is not loaded, see [Maya third-party plugins](third-party-plugins.md#yeti).

## Arnold

### Products

| Product base type | Creator | What is published |
|---|---|---|
| `ass` | Arnold Scene Source | An `.ass` file, as a single file or a sequence over the frame range of the instance, with optional gzip compression. The creator has options for the exported node types (cameras, lights, shapes, shaders, overrides, drivers, filters, color managers, operators, imagers), motion blur and the bounding box |
| `assProxy` | Arnold Scene Source Proxy | The same, with a `proxy_SET` of viewport geometry that the content replaces at render time. Nodes of the content and the proxy need the same names and `cbId` |

### Validators

- **Validate Arnold Scene Source** (`ass`, `assProxy`): fails when a node of the instance is hidden, or a node is parented to the world instead of a group.
- **Validate Arnold Scene Source Proxy** (`assProxy`): fails when the content and the proxy don't have the same number of nodes, or share a parent.
- **Validate Arnold Scene Source CBID** (`assProxy`): fails when proxy and content nodes don't share the same `cbId`. The repair action copies them.
- **ASS has relative texture paths** (`ass`): fails when the texture paths of the export are not relative. The repair action fixes them.

### Loading

| Loader | Loads | What it does |
|---|---|---|
| **Load as Arnold standin** | `ass`, `assProxy`, `animation`, `model`, `proxyAbc`, `pointcache`, `usd`, `oxcache` (`.ass`, `.abc`, `.usd`, `.usda`, `.usdc`) | Loads the file as an Arnold standin node, so caches such as animation can be placed without a file reference. Looks can be assigned to a loaded scene source or Alembic standin from the [Look Assigner](../../pipeline/look-assigner.md); a standin proxy does not take look assignments. |
| **Load VDB to Arnold** | `vdbcache` (`.vdb`) | Loads OpenVDB data into an `aiVolume`. |

## V-Ray

### Products

| Product base type | Creator | What is published |
|---|---|---|
| `vrayproxy` | VRay Proxy | A V-Ray mesh (`.vrmesh`) and Alembic. The creator has switches for **VrMesh** and **Alembic** |
| `vrayscene` | VRay Scene | A `.vrscene` file for each render layer |

### Validators

- **VRay** (`vrayproxy`): fails when the V-Ray plugin is not loaded.
- **VRay Proxy Settings** (`vrayproxy`): fails when the instance is empty, the frame range of an animated proxy ends before it starts, or both **VrMesh** and **Alembic** are off.
- **VRay Proxy Members** (`vrayproxy`): fails when the instance has no shapes.

### Loading

| Loader | Loads | What it does |
|---|---|---|
| **Import VRay Proxy** | `vrayproxy`, `model`, `pointcache`, `animation`, `oxcache` (`.vrmesh`, `.abc`) | Uses the Alembic published with the same version when there is one, and the `.vrmesh` otherwise. A `.vrmesh` does not keep the IDs that map shaders to geometry, so looks don't work with it. |
| **Import VRay Scene** | `vrayscene_layer` (`.vrscene`) | Loads the V-Ray scene. |
| **Load VDB to VRay** | `vdbcache` (`.vdb`) | Loads OpenVDB data into a V-Ray volume. |

## Redshift

### Products

| Product base type | Creator | What is published |
|---|---|---|
| `redshiftproxy` | Redshift Proxy | A Redshift proxy (`.rs`), which can be animated |

The texture conversion of looks can write Redshift texture files (`.rstexbin`) when **Make Redshift texture files** is on for the Look creator. The Redshift render settings include the primary and secondary global illumination engines; when set to `None`, AYON doesn't manage them.

### Loading

| Loader | Loads | What it does |
|---|---|---|
| **Import Redshift Proxy** | Any product (`.rs`, `.usd`, `.usda`, `.usdc`, `.abc`) | Creates a mesh with Redshift proxy parameters. |
| **Load VDB to RedShift** | `vdbcache` (`.vdb`) | Loads OpenVDB data into a Redshift volume shape. |

## Related

- [Maya addon](index.md)
- [Maya pipeline](pipeline.md)
- [Maya third-party plugins](third-party-plugins.md)
- [Maya addon settings](settings.md)
