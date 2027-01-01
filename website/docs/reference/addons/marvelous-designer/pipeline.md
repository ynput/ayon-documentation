---
title: Marvelous Designer pipeline
sidebar_label: Pipeline
description: "How AYON works with Marvelous Designer: the ayon_plugins tools dialog, the garment and fabric products, creating products, what a publish does, loading, workfiles and troubleshooting."
addon: marvelous_designer
addon_repo: ayon-marvelous-designer
addon_version: 1.1.5
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-marvelous-designer/tree/1.1.5
---

# Marvelous Designer pipeline

<AddonInfo />

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) of Marvelous Designer is the **Ayon tools** dialog, opened by the **ayon_plugins** script under **Plugins > Plug-in**. The script ships with the addon (`ayon_marvelousdesigner/deploy/ayon_plugins.py`), and every launch registers it in `pluginSettings.json` of the [Plugins Directory](settings.md#prelaunch-settings). An entry of an earlier addon version is updated to the current script.

</Column>
<Column>

![The Ayon tools dialog in Marvelous Designer: Load..., Manage..., Publish... and Workfile...](assets/ayon-tools.webp)

</Column>
</Columns>

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `model` | Model | The garment as static geometry |
| `pointcache` | Point Cache | The garment as animated geometry |
| `zfab` | Zfab | One fabric preset, with its physical properties and embedded textures |
| `workfile` | Workfile | The workfile itself, created automatically |

## Creating products

Products are created in the **Create** tab of the [Publisher](../../pipeline/publisher.md). An instance stays in the workfile, so later versions are published again without creating it anew.

- **Model** and **Point Cache** export the whole **2D Pattern** group. Their export options are set on the instance in the Publisher:
  - **Export Garment** (on): exports the garment.
  - **Export Avatar** (off): includes the **Avatar** group in the export.
  - **Single Object** (on): exports the garment as a single object.
  - **Thin** (off): the thin option of the export.
  - **XML MetaData** (on): writes the metadata file of the export.
- **Zfab** stores one fabric in the instance. With **Use selection** on, it is the fabric selected in the fabric list; otherwise the first fabric in the list.

:::note One garment product per workfile
The Marvelous Designer API has no "export selected": every pattern of the scene is exported as one object, so each garment that is published as its own product needs its own workfile.
:::

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md).

### What a publish does

- **Collect**: the current workfile, the export options of model and point cache instances, and the workfile product.
- **Validate**: the fabric of `zfab` instances, see [Validators](#validators), plus core's [shared validators](../core/pipeline.md#shared-validators).
- **Extract**: saves the workfile, then exports:
  - `model` and `pointcache`: Alembic (`.abc`), OBJ (`.obj`, with the XML metadata file when one was written) and FBX (`.fbx`). The three extractors are optional; their switches are in the [Publishers](settings.md#publishers) settings. The representations carry the up axis and scale of the export.
  - `zfab`: the fabric preset (`.zfab`).
- **Integrate**: core integrates the representations. **Increment Workfile Version**, optional, then saves the workfile as the next version; when the publish failed, it fails too and keeps the version.

### Validators

- **Validate No Fabric** (`zfab`): fails when the fabric stored in the instance (by index and name) is no longer in the scene. The repair action stores the fabric selected in the fabric list instead.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md):

| Loader | Loads | What it does |
|---|---|---|
| **Load Pointcache** | Any product with an `.abc`, `.fbx` or `.obj` representation | Imports the file, for example an avatar or an animated cache. The import scale comes from the **Scale** of the [Load Point Cache](settings.md#loaders) setting. |
| **Load ZFab** | `zfab` | Adds the fabric to the fabric list. |

### Scene Inventory

Loaded products are listed in the [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the tools dialog), for example to update an avatar when the animation it comes from has a new version. Fabrics can also be switched to another version, which replaces the fabric in the list, and removing their container removes the fabric.

## Workfiles

Marvelous Designer projects (`.zprj`) are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Workfile...** in the tools dialog). At launch, Marvelous Designer opens the workfile chosen in the launcher, or the last workfile when [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch) is on; otherwise it starts from an empty project copied to a temporary folder, to be saved with the Workfiles tool.

## Troubleshooting

- **The AYON tools don't open**: the Python of Marvelous Designer has no Qt binding. The launch skips the install, with a warning in the launcher log, when the [Qt Binding Directory](settings.md#prelaunch-settings) doesn't exist, and the install fails without internet access; see [Installing the Qt binding by hand](../../../guides/admin/applications/marvelous-designer.md#install-pyside6-in-marvelous-designer-by-hand).
- **ayon_plugins is missing from the Plug-in menu**: the [Plugins Directory](settings.md#prelaunch-settings) isn't set or doesn't exist, so the launch skipped the registration (with a warning in the launcher log). Set the directory, or add `ayon_plugins.py` from `ayon_marvelousdesigner/deploy` in the local addon folder with **Plugins > Plug-in Manager**.

## Related

- [Marvelous Designer addon](index.md)
- [Marvelous Designer addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Product types](../../pipeline/product-types.md)
