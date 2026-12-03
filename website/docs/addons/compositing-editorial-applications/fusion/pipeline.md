---
title: Fusion pipeline
sidebar_label: Pipeline
description: "How AYON works with Blackmagic Fusion: the AYON menu window, Saver based render and image products, render targets, the validators, loading and the Scene Inventory, color management, the Fusion profile and launch hooks, and troubleshooting."
addon: fusion
addon_repo: ayon-fusion
addon_version: 0.4.4
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-fusion/tree/0.4.4
---

# Fusion pipeline

<AddonInfo />

How AYON works in Blackmagic Fusion: the window the [Fusion addon](index.md) adds, how Saver tools become products that are rendered and published, how products are loaded, and how Fusion is prepared at launch. The shared tools are described on their own pages; only the Fusion-specific behavior is here.

## AYON menu

The Fusion integration shows the [AYON menu](../../../pipeline/ayon-menu.md) as a small window. It is opened with **AYON > AYON Menu** in Fusion's menu bar, and can open when Fusion starts with **Launch AYON Menu on Fusion Start** in the [Hooks](settings.md#hooks) settings (Fusion 18 and newer, off by default).

<!-- screenshot: the AYON menu window in Fusion -->

The window shows the current folder path and these buttons:

- **Workfiles...**, **Create...**, **Load...**, **Publish...** and **Manage...**: the [Workfiles tool](../../../pipeline/workfiles.md), the [Publisher](../../../pipeline/publisher.md) on its create or publish tab, the [Loader](../../../pipeline/loader.md) and the [Scene Inventory](../../../pipeline/scene-inventory.md).
- **Set Frame Range** and **Set Resolution**: set the composition's frame range and resolution from the current task.
- **Duplicate with input connections**: duplicates the selected tools together with their input connections.

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `render` | **Render (saver)** | An image sequence from a Saver tool. |
| `image` | **Image (saver)** | A single image from a Saver tool. |
| `workfile` | Created automatically | The composition (`.comp`). |

The Saver creators can make other product types on their base type, listed in the creator settings; see [Product types](../../../pipeline/product-types.md).

## Creating products

The Saver creators add a new Saver tool to the composition and store the instance data on it; removing the instance deletes the Saver. The Saver's output path is set from the [creator settings](settings.md#creator-plugins), and is updated when the product name changes. They share these attributes in the Publisher:

- **Render target**: **Local machine rendering**, **Use existing frames**, and **Farm rendering** when it is among the creator's instance attributes.
- **Review**: a reviewable is made. On by default when `reviewable` is among the instance attributes.
- **Output Image Format**: `exr`, `tga`, `tif`, `png`, `jpg` or `dpx`.
- **Frame range source** (**Render (saver)**): **Current context**, **From render in/out**, **From composition timeline** or **Custom frame range**.
- **Frame** (**Image (saver)**): the frame to render, with the default from the settings.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Fusion adds.

### What a publish does

- **Collect**: the current composition and its global and render frame ranges, the Saver instances prepared for their render target, the composition file as the workfile representation, and the loaded containers that feed each render or image. Farm instances are left to the farm for integration.
- **Validate**: see [Validators](#validators).
- **Extract**: the composition is saved. With **Local machine rendering**, the Savers of the instance are rendered in the running Fusion; all other Savers are set to pass-through during the render and restored afterwards. **Use existing frames** publishes the frames already on disk.
- **Integrate**: after the publish, the optional **Increment workfile version** saves the next workfile version.

Farm rendering needs a farm manager addon, such as [Deadline](../../farm-managers/deadline/index.md); see [Farm](../../../pipeline/farm.md).

### Validators

The validators apply to `render` and `image` instances unless noted. Which validators are optional is fixed in the addon; they have no settings.

| Validator | Checks | Optional | Repair or action |
|---|---|---|---|
| **Validate Comp Saved** | The composition has been saved to a file that exists. A modified composition only gives a warning. | No | |
| **Validate Create Folder Checked** | The Saver's **Create Folder During Render** option (`CreateDir`) is on. | No | Repair, select |
| **Validate Expected Frames Exists** | Every expected file exists, for instances that publish existing frames. | No | Repair (switches the render target to local), select |
| **Validate Filename Has Extension** | The Saver's output path has a file extension. | No | Select |
| **Validate Image Frame** | An `image` instance covers a single frame. | No | |
| **Validate Frame Range** | The instance's frame range, with handles, is inside the composition's global range. | No | |
| **Instance in same Context** | The instance publishes to the folder and task of the current context. | Yes | Repair, select |
| **Validate Saver Has Input** | The Saver has an incoming connection. | No | Select |
| **Validate Saver Passthrough** | The Saver's pass-through state matches the instance's publish state. | No | Select |
| **Validate Folder Resolution** | The resolution of the Saver's input matches the resolution of the folder or task. | Yes | Select |
| **Validate Unique Products** | No two instances publish the same product name in the same folder. | No | Select |
| **Validate Background Depth 32 bit** | All Background tools in the composition are set to float32 depth. Checked once per publish. | Yes | Repair, select |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load sequence** | `imagesequence`, `review`, `render`, `plate`, `image`, `online` in image and video formats | A Loader tool. |
| **Load alembic mesh** | `pointcache`, `model` as `.abc` | An Alembic mesh tool. |
| **Load FBX mesh** | Mesh and animation files such as `.fbx`, `.obj`, `.dae`, `.3ds` and `.dxf` | An FBX mesh tool. |
| **Load USD** | `.usd`, `.usda`, `.usdz` | A USD loader tool. |
| **Load Workfile** | `workfile` as `.comp` | The tools of the published composition, pasted into the current one. |
| **Set frame range**, **Set frame range (with handles)** | `animation`, `camera`, `imagesequence`, `render`, `yeticache`, `pointcache` | No tool: sets the composition's range from the version, without or with handles. |

### Scene Inventory

The [Scene Inventory](../../../pipeline/scene-inventory.md) (**Manage...**) lists the loaded containers. Fusion adds **Select Containers**, which selects their tools, and **Set Tool Color**.

## Color management

When enabled in the [Color management](settings.md#color-management-imageio) settings, Fusion follows the color management of the core addon, with optional file rules of its own; see [Color management on launch](../../../pipeline/color-management-on-launch.md).

## Launch hooks

These hooks run when Fusion is started from the [Launcher](../../../pipeline/launcher.md):

- **Fusion prelaunch**: prepares the AYON environment for Fusion, for local launches and for farm render and publish jobs.
- **Fusion profile hook**: prepares the local Fusion profile folder of the [Local Fusion profile settings](settings.md#local-fusion-profile-settings), optionally copying the existing Fusion profile, and applies the AYON MasterPrefs so that Fusion finds the AYON scripts and uses Python 3.
- **Install PySide2**: installs a Qt binding into the Python of Fusion when none is found. **AYON > Admin > Install PySide2** in Fusion does the same by hand.
- **Launch AYON Menu on Fusion Start**: opens the AYON menu window at startup. Off by default.

The addon supports Fusion 9 and 16 to 21. When the version cannot be read from the application name, version 19 is assumed.

## Troubleshooting

- **The AYON menu is missing from Fusion's menu bar**: the MasterPrefs of AYON were not applied. Check **Set AYON Fusion MasterPrefs** in the [Hooks](settings.md#hooks) settings; with the append, prepend or unmanaged options, other MasterPrefs can hide the AYON path map.
- **Validate Expected Frames Exists fails**: **Use existing frames** is set but frames are missing. The repair switches the instance to local rendering.
- **Validate Saver Passthrough fails**: a Saver is set to pass-through but its instance is active, or the other way round. Match the Saver's state to the instance in the Publisher.

## Related

- [Fusion addon](index.md)
- [Fusion addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Resolve addon](../resolve/index.md)
