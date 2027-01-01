---
title: ComfyUI pipeline
sidebar_label: Pipeline
description: "How AYON works with ComfyUI: launching a local ComfyUI or connecting to a remote one, the wrapper page, the AYON sidebar and nodes inside ComfyUI, the products it creates, what a publish does, loading, workfiles and troubleshooting."
addon: comfyui
addon_repo: ayon-comfyui
addon_version: 0.0.28
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-comfyui/tree/0.0.28
---

# ComfyUI pipeline

<AddonInfo />

How AYON works with ComfyUI: how the [ComfyUI addon](index.md) launches or connects to ComfyUI, the AYON tools and nodes it adds inside ComfyUI, and how images, videos and 3D models are created, published and loaded. The shared tools are described on their own pages; only the ComfyUI-specific behavior is here.

## Launch and connection

When the `comfyui` application is launched locally, a launch hook replaces the launch command with the addon's launch script, which runs through the AYON launcher (in dev mode when it is on). The script shows a **ComfyUI profile** dialog to choose between the local and remote profiles defined in the settings:

- **Local profile**: AYON starts ComfyUI from the configured folder (on Windows, with the Python of a portable build or a custom Python), with the configured launch arguments and extra directories, then connects to it. Launches outside Windows use a custom Python, optionally with a managed virtual environment; they haven't been tested on Linux and macOS, where a remote server is the simpler setup. See [ComfyUI local launch options](settings.md#comfyui-local-launch-options).
- **Remote profile**: AYON connects to the configured ComfyUI web address of a server that already runs. The browser can be opened automatically on connect. See [ComfyUI remote launch options](settings.md#comfyui-remote-launch-options).

String settings that hold paths and launch arguments accept anatomy template keys such as `{roots[work]}` and `{project[name]}`.

<!-- screenshot: the ComfyUI profile dialog -->

### The `ayon_menu` plugin

The addon ships a ComfyUI custom node folder, `ayon_menu`, which adds the AYON sidebar and nodes. A local launch uses the folder included in the addon, unless **Omit included plugin** is on; then an extra directory of the **Custom Nodes** type has to point to an `ayon_menu` folder.

:::caution A remote server needs `ayon_menu`
The addon can't launch or change a server it only connects to. Copy `client/ayon_comfyui/_comfyui_plugin/ayon_menu` of the addon into the `custom_nodes` folder of the ComfyUI server. The heartbeat port, `55055` by default, is set in `ayon_menu/consts.py` (`AYON_BACKEND_PORT`). Then start the server as usual, for example with `python3 ComfyUI/main.py` and its launch arguments, and match the remote profile to them, for example to the port of the web interface.
:::

### Wrapper page

AYON serves a local wrapper page that embeds ComfyUI in an `<iframe>`. Three ports are involved: the wrapper page, a websocket for a heartbeat to the backend, and a websocket for RPC with the browser.

:::caution Reverse proxies
A reverse proxy in front of a remote ComfyUI must not add `X-Frame-Options` or a restrictive `Content-Security-Policy`, so that the wrapper page can embed ComfyUI.
:::

## Menus

### AYON tools inside ComfyUI

The `ayon_menu` plugin adds an **AYON** sidebar to ComfyUI with the AYON tools. Opening a workfile in the Workfiles tool loads its graph into ComfyUI; the creators add publish nodes, and the Loader adds load nodes. ComfyUI adds:

- **Ayon Save Workfile**: a keybinding command, bound in ComfyUI's keybinding settings (to <kbd>Ctrl</kbd>+<kbd>S</kbd>, for example, after unbinding ComfyUI's own save). It saves the current graph into the AYON workfile path instead of ComfyUI's own save. When the current tab has no associated workfile, it opens the Workfiles tool. It needs ComfyUI 0.18.x or newer, and it doesn't clear ComfyUI's unsaved-changes marker.

<!-- screenshot: the AYON sidebar in ComfyUI -->

### AYON nodes

The `ayon_menu` plugin adds an **AYON** node category:

- **AYON Context**: stores the AYON context information of the graph.
- **AYON Image Save**, **AYON Video Save**, **AYON 3D Model Save**: publish nodes. A creator adds one to the graph, and it provides the files that the publisher collects.
- **AYON Load Image**, **AYON Load Video**, **AYON Load 3D Model**: load nodes that hold products loaded from AYON.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `image` | **Image** | The images of an image save node, batched images included. |
| `render` | **Video** | The video of a video save node. |
| `model` | **3D Model** | The model of a 3D model save node. |
| `workfile` | **Workfile** | The current graph, created automatically. |

:::warning The workfile isn't published with Core 1.11.0
With Core 1.11.0 the **Workfile** creator of ComfyUI addon 0.0.28 isn't loaded, because it lacks the product base type that Core now requires. The other creators work.
:::

The defaults of the creators are in the [Creators](settings.md#creators) settings.

## Creating products

Products are created with **Creator** in the AYON sidebar; each creator adds its save node to the graph. The product name is built from the prefix, the unique name (when used) and the variant. Creating a second instance with the same product name fails with a name collision error.

- **Image**: **Keep image metadata** (on), **Force re-cook on publish** (off), **Extra prefix for file**, **Use unique product name** (on), **Unique name included in saved file**, **PNG Compression level** (0 to 9, default 4).
- **Video**: the image options without the compression level, with **Keep metadata** instead of **Keep image metadata**, plus **Output Format | Codec** (`MP4 | H.264`, `WEBM | AV1`, `WEBM | VP9`), **WebM omit audio** (off) and **WebM Compression (FFMPEG CRF)** (0 to 63, default 32).
- **3D Model**: the same options as for videos without the format and WebM ones, plus **Fallback export format** (`obj`, marked experimental, or `glb`), used when the node receives a mesh.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what ComfyUI adds.

### What a publish does

- **Collect**: the files are written by the ComfyUI save nodes, and the collectors read them back from ComfyUI:
  - `workfile`: the current graph.
  - `image`: the saved image files as a `png` representation, plus a thumbnail.
  - `render`: the saved video, `.mp4` or `.webm`, plus a `png` thumbnail.
  - `model`: the saved model, one of `.gltf`, `.glb`, `.obj`, `.fbx`, `.stl`, `.spz`, `.splat`, `.ply`, `.ksplat`.
- **Validate**: the addon has no validators of its own; core's [shared validators](../core/pipeline.md#shared-validators) run.
- **Extract**: none; the save nodes already wrote the files.
- **Integrate**: after a successful publish, **Increment Workfile**, which is optional, saves the workfile as a new version. It does nothing when a plugin failed.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Loader** in the AYON sidebar). Each loader adds a load node to the graph:

| Loader | Products | Formats |
|---|---|---|
| **Load image(s) into current graph.** | Any product | Image files |
| **Load video into current graph.** | Any product | Video files |
| **Load model into current graph.** | `model` | `.fbx`, `.splat`, `.ply`, `.obj`, `.stl`, `.spz`, `.ksplat`, `.gltf`, `.glb` |

:::warning The model loader isn't offered
**Load model into current graph.** isn't offered in the Loader for published models: it expects representation names with a dot, such as `.glb`, while the addon publishes them as `glb`. Until that is fixed, load the published file with a ComfyUI load node.
:::

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Scene Inventory** in the AYON sidebar) lists the load nodes, to update, switch or remove them.

## Workfiles

Workfiles are ComfyUI graphs saved as `.json`, opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Workfiles** in the AYON sidebar) or with the **Ayon Save Workfile** command. ComfyUI's own save writes inside ComfyUI, not to the AYON workfile path.

## Troubleshooting

- **The AYON sidebar is missing on a remote server**: the server has no `ayon_menu` in its `custom_nodes` folder, see [The `ayon_menu` plugin](#the-ayon_menu-plugin).
- **ComfyUI doesn't show in the wrapper page**: a reverse proxy blocks the embedding, see [Wrapper page](#wrapper-page). The heartbeat port can also be blocked or in use; change it in `ayon_menu/consts.py`.
- **Creating an instance fails with a name collision**: another instance has the same product name. Change the variant or the prefix, or turn on **Use unique product name**.

## Related

- [ComfyUI addon](index.md)
- [ComfyUI addon settings](settings.md)
