---
title: Photoshop pipeline
sidebar_label: Pipeline
description: "How AYON works with Adobe Photoshop: the launch and the AYON extension, the AYON panel, workfiles in PSD and PSB, the image, review and workfile products, what a publish does, remote publishing, loading and color management."
addon: photoshop
addon_repo: ayon-photoshop
addon_version: 0.5.1
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-photoshop/tree/0.5.1
---

# Photoshop pipeline

<AddonInfo />

How AYON works in Adobe Photoshop: the panel the [Photoshop addon](index.md) adds, how images are created, published and loaded, how workfiles are saved, and how colors follow the project. The shared tools are described on their own pages; only the Photoshop-specific behavior is here.

## Menus

### AYON panel

<Columns widths="60 40">
<Column>

The AYON panel (**Window > Extensions > AYON**) holds the AYON tools in two groups that can be collapsed: **Pipeline**, with the AYON tools, and **Scripts**, with **Experimental Tools...**. Photoshop adds:

- **Script Editor...**, in the Scripts group: opens the script editor tool.

</Column>
<Column>

![The AYON panel in Photoshop: the Pipeline group with Workfiles..., Load..., Publish... and Manage..., and the Scripts group with Script Editor... and Experimental Tools...](assets/ayon-panel.webp)

</Column>
</Columns>

The Workfiles tool opens when Photoshop starts, unless `AYON_PHOTOSHOP_WORKFILES_ON_LAUNCH` turns it off. The panel remembers which groups are collapsed.

<Columns widths="60 40">
<Column>

The panel talks to the AYON process through a local web socket server. While it isn't connected, it shows **Not connected to Photoshop.** with a **Retry now** button, and it also reconnects on its own every few seconds. A clicked button reads **Opening...** and can't be clicked again until its tool has opened; when the tool can't be opened, the error shows in a red bar at the bottom of the panel.

</Column>
<Column>

![The AYON panel while it isn't connected: Load... reads Opening..., the bar Not connected to Photoshop. with a Retry now button, and the red bar Failed to open Workfiles: connection refused](assets/ayon-panel-states.webp)

</Column>
</Columns>

The panel is the CEP extension `extension.zxp` (extension id `io.ynput.PS.panel`) that ships with the addon. When **Install AYON Extension** is on in the [General](settings.md#general) settings, a launch hook installs it into the user's Adobe CEP extensions folder (`Adobe/CEP/extensions/io.ynput.PS.panel` in the user's application data), and replaces it when its version differs from the bundled one. The launch then starts Photoshop through the AYON launch script, with the workfile given to it.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `image` | **Image** | The visible content of a layer or layer group, or of the whole document. |
| `image` | **Flatten Image** | One image of all visible layers, created automatically. Off by default. |
| `review` | **Review** | A flattened preview of all published images, or of all visible layers when no image exists. Created automatically; it can be disabled in the Publisher. |
| `workfile` | Created automatically | The Photoshop document itself. |

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Publish...** in the AYON panel). The **Image** creator marks layers with the publish icon (℗) and has these options:

- **Create only for selected** (on by default): uses the selected layers. When it is off, all visible layers are wrapped in one group.
- **Create separate instance for each selected** (on by default): one image per selected layer or group. When it is off, the selected layers are grouped into one image.
- **Use layer name in product** (from [Use Layer Name](settings.md#creator-plugins), on by default): adds the layer name to the product name, unless it is the same as the product name entered. It is always added when several images are created at once, and when **Enforce Layer Name** is on, which also hides the option. The position follows the `{layer}` placeholder of the product name templates.
- **Create separate review** (off by default): also marks the image for a review of its own.

Selected layers that are not groups are wrapped into a new group each; the product name uses the name of the original layer. Removing an image instance also removes the group that the creator made for it, and keeps groups that existed before. The workfile instance is created again automatically; to skip it, switch it off in the Publisher.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Photoshop adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the installed extension version (**Collect extension version**, optional; an extension of another version than the one in the addon stops the publish), the layer data of the images, the current document, the review data, and the review family of instances marked for review. **Collect Version**, off by default, gives images, reviews and the workfile the version of the next published workfile.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: see [Extractors](#extractors).
- **Integrate**: after a successful publish, **Increment Workfile**, which is optional, saves the workfile as the next version.

### Extractors

- **Extract Image** (`image`): one file per instance and per configured format: `png`, `jpg`, `tga`, `tif` or `exr`. An `exr` has one merged layer of the visible content. The document's color profile is remapped to an OCIO colorspace and stored with the representation, see [Color management](#color-management).
- **Extract Layers** (`image`, not the flatten image; off by default): a copy of the document that holds only the instance's layers, saved as `psd`, or `psb` for a document that doesn't fit the PSD format.
- **Extract Sources for Review** (`review`, and `image` with a separate review): a flattened `jpg`, downscaled to the [Max Review Source Dimension](settings.md#extractors) on its longest side, that the core review extraction turns into the review; or an image sequence of all images when that option is on. The review of an image is made from the extracted image itself, unless the document is larger than that dimension.
- **Extract Save Scene** (`workfile`): saves the document before the workfile is published, following the PSD to PSB switch of large documents.

### Validators

- **Validate Naming** (image) fails when a layer or product name contains invalid characters, set by a regex in the settings. The **Repair** action renames them.
- **Validate Instance Folder** (all instances; optional) fails when the folder of the instance isn't the current context folder. The **Repair** action updates it.
- **Validate Smart Object Links** (document) fails when a Smart Object layer has a broken or missing link, for local files and for CC Libraries assets. The **Repair** action rasterizes the broken layers and embeds them again, which replaces the linked content.
- **Validate Document Settings** (document; off by default) fails when the resolution (DPI), color mode or bit depth differs from the expected values. The **Repair** action can lose information, for example when converting from CMYK to RGB.

### Remote publishing

For publishing that is started without an artist, such as the [Web Publisher](../web-publisher/index.md), the Photoshop addon can create instances without the Publisher. Collectors read the batch data from `AYON_PUBLISH_DATA`, and run only for automated publishes:

- **Collect Color-coded Instances**: creates an instance for each visible top level layer marked with a configured color, using the product base type and product name template of its mapping. It can also create a flattened image of all marked layers.
- **Collect Auto Image**, **Collect Auto Review**, **Collect Auto Workfile**: create the image, review and workfile instances that an artist would have in the Publisher.
- **Collect published version**: takes the version from the last published workfile plus one, since the file name of a remote workfile may not follow the naming.
- **Close PS**: closes Photoshop after the publish.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON panel):

| Loader | Products | What it does |
|---|---|---|
| **Load image** | Image, render | Imports the file as a layer named after the folder and product. |
| **Load reference** | Image, render | Imports a reference image as a layer. |
| **Load image from sequence** | Render | Asks for one frame of a sequence and imports that frame, without a container. |

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON panel) lists the layers loaded with **Load image** and **Load reference**, to update or switch them. A warning is shown when Photoshop starts with a document that has outdated loaded images.

## Workfiles

Workfiles are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Workfiles...** in the AYON panel), which names and places them by the project's templates. Each document keeps the project, folder and task it was opened or saved in. With a **Task in-use notification** profile of the [Power Pack](../power-pack/index.md), Photoshop tells the artist when somebody else is working on the same task. Every open document marks its own task as in use. <kbd>Ctrl</kbd>+<kbd>S</kbd> still saves the current workfile.

### PSD and PSB

- **Extension**: workfiles can have the extension `.psd` or `.psb`. The **Default workfile extension** in the [General](settings.md#general) settings decides which of the two is used first.
- **Large documents**: a document with a side above 30000 pixels doesn't fit the PSD format, so it is saved as `.psb`, and the workfile is registered with the `.psb` path. When Photoshop itself falls back to PSB for another reason, such as the 2 GB file size limit, the path Photoshop wrote is used and a warning is logged.

### Saving into another folder or task

When the Workfiles tool saves the document into another folder or task, a dialog offers to move the publish instances of the document to the new folder and task.

### First workfile from a template

With **Create first workfile** on in the [Workfile Builder](settings.md#workfile-builder) settings, a launch without a workfile copies the template of the task type's profile as the first workfile.

## Color management

When enabled in the [OCIO config](settings.md#ocio-config) settings, Photoshop follows the global color management of the core addon, see [Color management on launch](../../pipeline/color-management-on-launch.md). The document's native color profile name is mapped to an OCIO colorspace through the remapping rules, and that colorspace is stored on the extracted images. File rules of the host are optional.

## Troubleshooting

- **The AYON panel is missing**: the extension isn't installed. Turn on **Install AYON Extension** in the [General](settings.md#general) settings, or install `extension.zxp` by hand with an extension manager such as Anastasiy's Extension Manager or ZXPInstaller. The file is in the addon folder of the launcher's user data: `ayon_photoshop/api/extension.zxp` in `%LOCALAPPDATA%\Ynput\AYON\addons\photoshop_<version>` on Windows, `~/Library/Application Support/Ynput/AYON/addons/photoshop_<version>` on macOS and `~/.local/share/Ynput/AYON/addons/photoshop_<version>` on Linux.
- **The panel shows Not connected to Photoshop.**: Photoshop wasn't started from the launcher, or the AYON process stopped. Start Photoshop from the launcher again.
- **Collect extension version fails**: the installed extension has another version than the one in the addon. With **Install AYON Extension** on, close Photoshop and start it from the launcher again; otherwise install the bundled extension by hand.

## Related

- [Photoshop addon](index.md)
- [Photoshop addon settings](settings.md)
- [Product types](../../pipeline/product-types.md)
- [Harmony addon](../harmony/index.md)
