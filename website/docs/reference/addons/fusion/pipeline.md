---
title: Fusion pipeline
sidebar_label: Pipeline
description: "How AYON works with Blackmagic Fusion: the AYON menu window, Saver based render and image products, render targets, the validators, loading and the Scene Inventory, workfiles, color management, the Fusion profile and troubleshooting."
addon: fusion
addon_repo: ayon-fusion
addon_version: 0.4.5
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-fusion/tree/0.4.5
---

# Fusion pipeline

<AddonInfo />

How AYON works in Blackmagic Fusion: the window the [Fusion addon](index.md) adds, how Saver tools become products that are rendered and published, how products are loaded, and how Fusion is prepared at launch. The shared tools are described on their own pages; only the Fusion-specific behavior is here.

## Menus

### AYON menu

The Fusion integration shows the [AYON menu](../../pipeline/ayon-menu.md) as a small window, opened with **AYON > AYON Menu** in Fusion's menu bar. It can open when Fusion starts with **Launch AYON Menu on Fusion Start** in the [Hooks](settings.md#hooks) settings (Fusion 18 and newer, off by default). The window has the context line with the current folder path, of the composition that is active, the AYON tools and the workfile actions **Set Frame Range** and **Set Resolution**. Fusion adds:

- **Duplicate with input connections**: duplicates the selected tools together with their input connections.

<!-- screenshot: the AYON menu window in Fusion -->

### Fusion profile

The **AYON** menu comes from the AYON MasterPrefs, which a launch hook applies so that Fusion finds the AYON scripts and uses Python 3. The same hook prepares the local Fusion profile folder of the [Local Fusion profile settings](settings.md#local-fusion-profile-settings), and can copy the existing Fusion profile into it on the first launch or on every launch. Another launch hook sets the Python 3 home of Fusion from the variable of its version in the application environment, see [Set up Fusion](../../../guides/admin/applications/fusion.md#set-the-python-folder-of-fusion).

:::caution Keep the AYON MasterPrefs
**Set AYON Fusion MasterPrefs** in the [Hooks](settings.md#hooks) settings decides how the AYON MasterPrefs combine with other MasterPrefs. With the append, prepend or unmanaged options, other MasterPrefs can hide the AYON path map, and the AYON menu is missing.
:::

The AYON tools need a Qt binding in the Python of Fusion: the **Install PySide2** launch hook installs PySide2 when none is found, asking for administrator rights. **AYON > Admin > Install PySide2** in Fusion does the same by hand.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `render` | **Render (saver)** | An image sequence from a Saver tool. |
| `image` | **Image (saver)** | A single image from a Saver tool. |
| `workfile` | Created automatically | The composition (`.comp`). |

The Saver creators can make other product types on their base type, listed in the creator settings; see [Product types](../../pipeline/product-types.md).

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). The Saver creators add a new Saver tool to the composition and store the instance data on it; removing the instance deletes the Saver. The Saver's output path is set from the [creator settings](settings.md#creator-plugins), and is updated when the product name changes. They share these attributes in the Publisher:

- **Render target**: **Local machine rendering**, **Use existing frames**, and **Farm rendering** when it is among the creator's instance attributes.
- **Review**: a reviewable is made. On by default when `reviewable` is among the instance attributes.
- **Output Image Format**: `exr`, `tga`, `tif`, `png`, `jpg` or `dpx`.
- **Frame range source** (**Render (saver)**): **Current context**, **From render in/out**, **From composition timeline** or **Custom frame range**. **Current context** is the range of the folder or task the instance publishes to, with its handles.
- **Frame** (**Image (saver)**): the frame to render, with the default from the settings.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Fusion adds.

### What a publish does

- **Collect**: the current composition and its global and render frame ranges, the Saver instances prepared for their render target, the composition file as the workfile representation, and the loaded containers that feed each render or image. Farm instances are left to the farm for integration.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: the composition is saved. With **Local machine rendering**, the Savers of the instance are rendered in the running Fusion; all other Savers are set to pass-through during the render and restored afterwards. **Use existing frames** publishes the frames already on disk.
- **Integrate**: after the publish, the optional **Increment workfile version** saves the next workfile version.

### Validators

The validators apply to `render` and `image` instances unless noted. Which validators are optional is fixed in the addon; they have no settings.

- **Saver tools**:
  - **Validate Create Folder Checked** fails when the Saver's **Create Folder During Render** option (`CreateDir`) is off. Repair turns it on.
  - **Validate Filename Has Extension** fails when the Saver's output path has no file extension.
  - **Validate Saver Has Input** fails when the Saver has no incoming connection.
  - **Validate Saver Passthrough** fails when the Saver's pass-through state doesn't match the instance's publish state.
  - **Validate Folder Resolution** (optional) fails when the resolution of the Saver's input differs from the resolution of the folder or task.
- **Frames**:
  - **Validate Expected Frames Exists** fails when an expected file is missing, for instances that publish existing frames. Repair switches the render target to local rendering.
  - **Validate Frame Range** fails when the instance's frame range, with handles, is outside the composition's global range.
  - **Validate Image Frame** fails when an `image` instance covers more than one frame.
- **Context and products**:
  - **Instance in same Context** (optional) fails when the instance publishes to another folder or task than the current context. Repair moves it to the current context.
- **Composition**:
  - **Validate Comp Is Active** fails when another composition was activated after the Publisher was refreshed. Activate the composition to publish and refresh the Publisher.
  - **Validate Comp Saved** fails when the composition isn't saved to a file that exists. A modified composition only gives a warning.
  - **Validate Background Depth 32 bit** (optional) fails when a Background tool of the composition isn't set to float32 depth; checked once per publish. Repair sets the depth.

Most validators have an action that selects the failing tools.

### Farm rendering

The farm path is described in [Farm](../../pipeline/farm.md). Instances with **Farm rendering** are submitted by a farm manager addon, such as [Deadline](../deadline/index.md). The Fusion launch hooks also prepare the AYON environment for the farm render and publish jobs.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load sequence** | `imagesequence`, `review`, `render`, `plate`, `image`, `online` in image and video formats | A Loader tool. |
| **Load alembic mesh** | `pointcache`, `model` as `.abc` | An Alembic mesh tool. |
| **Load FBX mesh** | Mesh and animation files such as `.fbx`, `.obj`, `.dae`, `.3ds` and `.dxf` | An FBX mesh tool. |
| **Load USD** | `.usd`, `.usda`, `.usdz` | A USD loader tool. |
| **Load Workfile** | `workfile` as `.comp` | The tools of the published composition, pasted into the current one. |
| **Set frame range**, **Set frame range (with handles)** | `animation`, `camera`, `imagesequence`, `render`, `yeticache`, `pointcache` | No tool: sets the composition's range from the version, without or with handles. |

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded containers, to update or switch them. Fusion adds:

- **Select Containers**: selects the tools of the containers in the composition.
- **Set Tool Color**: sets the tile color of the container tools.

## Workfiles

Compositions (`.comp`) are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Workfiles...** in the AYON menu). Each composition stores its AYON folder and task, so with several compositions open in tabs, the AYON tools and publishing use the context of the active one. Saving a composition into another folder or task opens a dialog that offers to update its FPS, frame range, resolution and publish instances to the new context. Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch).

## Color management

When enabled in the [Color management](settings.md#color-management-imageio) settings, Fusion follows the color management of the core addon, with optional file rules of its own; see [Color management on launch](../../pipeline/color-management-on-launch.md).

## Troubleshooting

- **The AYON menu is missing from Fusion's menu bar**: the MasterPrefs of AYON were not applied, see [Fusion profile](#fusion-profile).
- **Fusion doesn't start: Python 3 is not installed at the provided path**: the Python 3 home variable of the Fusion version doesn't point to an existing folder. Set it in the environment of the Fusion application or variant, see [Set up Fusion](../../../guides/admin/applications/fusion.md#set-the-python-folder-of-fusion).
- **The AYON tools don't open**: Fusion's Python has no Qt binding. Run **AYON > Admin > Install PySide2**.
- **Validate Expected Frames Exists fails**: **Use existing frames** is set but frames are missing. The repair switches the instance to local rendering.
- **Validate Saver Passthrough fails**: a Saver is set to pass-through but its instance is active, or the other way round. Match the Saver's state to the instance in the Publisher.

## Related

- [Fusion addon](index.md)
- [Fusion addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Resolve addon](../resolve/index.md)
