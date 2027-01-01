---
title: Motionbuilder pipeline
sidebar_label: Pipeline
description: "How AYON works with Autodesk MotionBuilder: the AYON menu, the animation product, creating products, what a publish does, loading and the Scene Inventory, FBX workfiles and troubleshooting."
addon: motionbuilder
addon_repo: ayon-motionbuilder
addon_version: 0.2.3
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-motionbuilder/tree/0.2.3
---

# Motionbuilder pipeline

<AddonInfo />

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in the MotionBuilder menu bar, before **Help**, has the AYON tools, without the context line and the workfile actions. Its label can be changed with the `AYON_MENU_LABEL` environment variable.

</Column>
<Column>

![The AYON menu in MotionBuilder: Load..., Publish..., Manage..., Library... and Work Files...](assets/ayon-menu.webp)

</Column>
</Columns>

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `animation` | Animation | Animated data as an FBX file |
| `workfile` | Workfile | The workfile itself, created automatically |

More product types for the Animation creator are set in the [Create plugins](settings.md#create-plugins) settings.

## Creating products

Products are created in the **Create** tab of the [Publisher](../../pipeline/publisher.md). The **Animation** creator has three FBX options, off by default, that can be changed when creating and later on the instance:

- **Embed Media**: embeds the media in the exported FBX. An ASCII FBX can't hold embedded media.
- **Save Selected Models Only**: exports only the models selected when the instance is created. Their names are stored on the instance and they are connected to the instance node.
- **Keep Transform Hierarchy**: keeps the transform hierarchy of the selected models. It applies only together with **Save Selected Models Only**.

A set in the scene that already has the name of the product is reused for the instance. When it belongs to another instance, the Publisher shows an error: use another variant.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md).

### What a publish does

- **Collect**: the path of the open scene and the workfile instance.
- **Validate**: that the workfile is saved, see [Validators](#validators), plus core's [shared validators](../core/pipeline.md#shared-validators).
- **Extract**: **Save current file** first saves the workfile as the next version. **Extract Animation** then writes a `.fbx` file named after the instance, with the options of the instance, and restores the previous selection afterwards. The workfile is published by the generic workfile plugins of the core addon.
- **Integrate**: core integrates the representations.

### Validators

- **Validate Workfile is saved** (`workfile`): fails when the scene has no file name, meaning it has never been saved.

Core plugins with host filters include MotionBuilder when `motionbuilder` is in their host names, for example **Validate Version** (`ayon+settings://core/publish/ValidateVersion`), which checks that the workfile version is the latest, and **Validate Outdated Containers** (`ayon+settings://core/publish/ValidateOutdatedContainers`), which checks that loaded products are the latest versions.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Loads | What it does |
|---|---|---|
| **PointCacheLoader** | `model`, `animation`, `rig`, `camera` (`.fbx`) | Appends the FBX into the scene under a unique namespace and creates a container node that tracks the loaded objects and their project. |

### Scene Inventory

Loaded products are listed in the [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu). Updating a product to another version merges the new file into the same namespace. Removing it deletes the container, the objects in its namespace and the namespace itself.

## Workfiles

Scenes are opened and saved as `.fbx` with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...** in the AYON menu), through MotionBuilder's own file functions. The scene stores the AYON context in a scene property named `AyonContext`. The **File** menu still works for quick saves, but new workfile versions are saved with the Workfiles tool.

## Troubleshooting

- **The AYON menu is missing**: the launch adds the addon's startup script to the MotionBuilder command line, with `-suspendMessages`, and copies the AYON `PYTHONPATH` into `MOTIONBUILDER_PYTHON_STARTUP`, because MotionBuilder can drop `PYTHONPATH`. Both happen only when MotionBuilder is started from the AYON launcher. The launch replaces a value of `MOTIONBUILDER_PYTHON_STARTUP` set by the studio; startup scripts that relied on it have to move to `PYTHONPATH`.

## Related

- [Motionbuilder addon](index.md)
- [Motionbuilder addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Product types](../../pipeline/product-types.md)
