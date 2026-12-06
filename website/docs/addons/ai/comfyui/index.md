---
title: ComfyUI addon
icon: comfyui
sidebar_label: Overview
description: "The AYON ComfyUI integration: requirements, local and remote ComfyUI profiles, the AYON tools and nodes inside ComfyUI, the image, video and 3D model products it creates, publishes and loads, and where its settings are."
addon: comfyui
addon_repo: ayon-comfyui
addon_version: 0.0.28
addon_surfaces: [pipeline, settings]
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-comfyui/tree/0.0.28
---

# ComfyUI addon

<AddonInfo />

The ComfyUI addon connects [ComfyUI](https://github.com/Comfy-Org/ComfyUI), a node-based interface for generative image, video and 3D workflows, to AYON, for artists who generate content on AYON tasks. It launches a local ComfyUI or connects to a ComfyUI server that is already running, and adds AYON tools and nodes inside ComfyUI to open workfiles, load products and publish what ComfyUI generates.

## Requirements

- The <Icon name="comfyui" /> ComfyUI application in the [Applications addon](../../essentials/applications/index.md), with the name and host name `comfyui` (lowercase).
- For local launches, ComfyUI installed on the workstation, with its folder set in the [ComfyUI local launch options](settings.md#comfyui-local-launch-options). The addon adds its `ayon_menu` plugin at launch.
- For a remote ComfyUI server, the addon's `ayon_menu` plugin copied into the `custom_nodes` folder of the server, see [The `ayon_menu` plugin](pipeline.md#the-ayon_menu-plugin).

## Features

- **Local or remote ComfyUI**: profiles that start ComfyUI on the workstation or connect to a running server, see [Launch and connection](pipeline.md#launch-and-connection).
- **AYON tools in ComfyUI**: a sidebar with Workfiles, Creator, Loader, Scene Inventory and Publisher, and a save command for workfiles, see [AYON tools inside ComfyUI](pipeline.md#ayon-tools-inside-comfyui).
- **AYON nodes**: context, save and load nodes in the graph, see [AYON nodes](pipeline.md#ayon-nodes).
- **Supported products**: images, videos, 3D models and workfiles, see [Products](pipeline.md#products).
- **Load and switch versions**: images, videos and models loaded into the graph, see [Loading](pipeline.md#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Add a `comfyui` application in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings and make it available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Define the local profiles in [ComfyUI local launch options](settings.md#comfyui-local-launch-options), the remote profiles in [ComfyUI remote launch options](settings.md#comfyui-remote-launch-options), or both.
4. For a remote ComfyUI server, copy the `ayon_menu` plugin into its `custom_nodes` folder.

## Pipeline

How AYON works with ComfyUI, from launching and connecting to creating, publishing and loading, is described on [ComfyUI pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://comfyui" scope="studio project" />

The ComfyUI settings hold the local and remote launch profiles and the defaults of the creators. See the [settings page](settings.md).

## Related

- [Applications addon](../../essentials/applications/index.md)
- [Pipeline tools](../../../pipeline/pipeline-tools.md)
