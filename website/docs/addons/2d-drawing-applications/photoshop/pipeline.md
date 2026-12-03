---
title: Photoshop pipeline
sidebar_label: Pipeline
description: "How AYON works with Adobe Photoshop: the launch and the AYON extension, the AYON panel, workfiles in PSD and PSB, the image, review and workfile products, what a publish does, remote publishing, loading and color management."
addon: photoshop
addon_repo: ayon-photoshop
addon_version: 0.4.11
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-photoshop/tree/0.4.11
---

# Photoshop pipeline

<AddonInfo />

How AYON works in Adobe Photoshop: how the [Photoshop addon](index.md) starts Photoshop, the AYON panel, how workfiles are saved, and how images are created, published and loaded. The shared tools are described on their own pages; only the Photoshop-specific behavior is here.

## Launch

The launch hooks apply to local launches only:

| Hook | Order | What it does |
|---|---|---|
| Install AYON extension | 1 | Installs or updates the AYON extension when **Install AYON Extension** is on in the [General](settings.md#general) settings. |
| Launch arguments | 20 | Starts Photoshop through the AYON launch script, and passes the workfile path given to it. |

The Photoshop addon ships the CEP extension `extension.zxp` (extension id `io.ynput.PS.panel`). The install hook compares the installed and the bundled extension versions and replaces the installed one in the user's Adobe CEP extensions folder when they differ. The panel talks to the addon through a local web socket server.

## AYON panel

<!-- screenshot: the AYON panel in Photoshop with its Pipeline and Scripts groups -->

The AYON panel of the extension holds the AYON tools in two groups that can be collapsed:

| Group | Button | What it does |
|---|---|---|
| Pipeline | **Workfiles...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |
| Pipeline | **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| Pipeline | **Publish...** | Opens the [Publisher](../../../pipeline/publisher.md). |
| Pipeline | **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the document. |
| Scripts | **Script Editor...** | Opens the script editor tool. |
| Scripts | **Experimental Tools...** | Opens the [Experimental tools](../../../pipeline/experimental-tools.md). |

While the panel is not connected to the AYON process, it shows **Not connected to Photoshop.** with a **Retry now** button. It also reconnects on its own every few seconds.

## Workfiles

Workfiles are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md).

- **PSD and PSB**: workfiles can have the extension `.psd` or `.psb`. The **Default workfile extension** in the [General](settings.md#general) settings decides which of the two is used first.
- **Large documents**: a document with a side above 30000 pixels doesn't fit the PSD format, so it is saved as `.psb`, and the workfile is registered with the `.psb` path. When Photoshop itself falls back to PSB for another reason, such as the 2 GB file size limit, the path Photoshop wrote is used and a warning is logged.
- **Saved into another folder or task**: a dialog offers to move the publish instances of the document to the new folder and task.

## Products

The creators of the [Publisher](../../../pipeline/publisher.md) make these products:

| Creator | Product base type | What it publishes |
|---|---|---|
| **Image** | `image` | The visible content of a layer or layer group, or of the whole document. |
| **Flatten Image** | `image` | One image of all visible layers, created automatically. Off by default. |
| **Review** | `review` | A flattened preview of all published images, or of all visible layers when no image exists. Created automatically; the artist can disable it. |
| **Workfile** | `workfile` | The Photoshop document itself. Created automatically. |

The **Image** creator marks layers with the publish icon. It has these options:

| Option | Default | Meaning |
|---|---|---|
| **Create only for selected** | On | Use the selected layers. When off, all visible layers are wrapped in one group. |
| **Create separate instance for each selected** | On | One image per selected layer or group. When off, the selected layers are grouped into one image. |
| **Use layer name in product** | From [Use Layer Name](settings.md#creator-plugins), on by default | Adds the layer name to the product name, unless it is the same as the product name entered. It is always added when several images are created at once, and when **Enforce Layer Name** is on, which also hides the option. The position follows the `{layer}` placeholder of the product name templates. |
| **Create separate review** | Off | Also marks the image for a review of its own. |

Selected layers that are not groups are wrapped into a new group each; the product name uses the name of the original layer. Removing an image instance also removes the group that the creator made for it, and keeps groups that existed before.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Photoshop adds.

### Extractors

| Extractor | Applies to | What it produces |
|---|---|---|
| Extract Image | `image` | One file per instance and per configured format: `png`, `jpg`, `tga`, `tif` or `exr`. The document's color profile is remapped to an OCIO colorspace and stored with the representation. |
| Extract Layers | `image` (not the flatten image) | A copy of the document that holds only the instance's layers, saved as `psd` or `psb`. A document that doesn't fit the PSD format is extracted as `psb`. Off by default. |
| Extract Sources for Review | `review`, and `image` with a separate review | A flattened `jpg`, downscaled to the [Max Review Source Dimension](settings.md#extractors) on its longest side, that the core review extraction turns into the review; or an image sequence of all images when that option is on. |
| Extract Save Scene | `workfile` | Saves the document before the workfile is published, following the PSD to PSB switch of large documents. |

### Validators

| Validator | Checks | Applies to |
|---|---|---|
| Validate Naming | That layer and product names contain no invalid characters (a configurable regex). Has a **Repair** action. | Image |
| Validate Instance Folder | That the instance's folder is the current context folder. Has a **Repair** action. Optional. | Instances |
| Validate Smart Object Links | That no Smart Object layer has a broken or missing link, for local files and for CC Libraries assets. The **Repair** action rasterizes the broken layers and embeds them again, which replaces the linked content. | Document |
| Validate Document Settings | That the resolution (DPI), color mode and bit depth match the expected values. Has a **Repair** action that can lose information, for example when converting from CMYK to RGB. Off by default. | Document |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Other publish plugins

| Plugin | What it does |
|---|---|
| Collect Review | Adds the review family to instances marked for review. |
| Collect Version | Gives images, reviews and the workfile the version of the next published workfile. Off by default. |
| Collect Image, Collect Workfile, Collect Review Data | Gather the layer data of images, the current document and the data a review needs. |
| Increment Workfile | After a successful publish, saves the workfile as the next version. Optional. |
| Collect extension version | Compares the installed extension with the version of the addon. Optional. |

### Remote publishing

For publishing that is started without an artist, such as the [Web Publisher](../../pipeline-features/web-publisher/index.md), the Photoshop addon can create instances without the Publisher. Collectors read the batch data from `AYON_PUBLISH_DATA`, and run only for automated publishes.

| Plugin | What it does |
|---|---|
| Collect Color-coded Instances | Creates an instance for each visible top level layer marked with a configured color, using the product base type and product name template of its mapping. Can also create a flattened image of all marked layers. |
| Collect Auto Image, Collect Auto Review, Collect Auto Workfile | Create the image, review and workfile instances that an artist would have in the Publisher. |
| Close PS | Closes Photoshop after the publish. |

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON panel):

| Loader | Loads | Notes |
|---|---|---|
| **Load image** | `image`, `render` | Imports the file as a layer named after the folder and product. Tracked as a container, so it can be updated or replaced in the [Scene Inventory](../../../pipeline/scene-inventory.md). |
| **Load reference** | `image`, `render` | Imports a reference image as a layer, tracked as a container. |
| **Load image from sequence** | `render` | Asks for one frame of a sequence and imports that frame. It does not create a container. |

## Color management

When enabled in the [OCIO config](settings.md#ocio-config) settings, Photoshop follows the global color management of the core addon, see [Color management on launch](../../../pipeline/color-management-on-launch.md). The document's native color profile name is mapped to an OCIO colorspace through the remapping rules, and that colorspace is stored on the extracted images. File rules of the host are optional.

## Related

- [Photoshop addon](index.md)
- [Photoshop addon settings](settings.md)
- [Product types](../../../pipeline/product-types.md)
- [Harmony addon](../harmony/index.md)
