---
title: USD addon
icon: openusd
sidebar_label: Overview
description: "The AYON USD addon: the AYON USD asset resolver and the entity URIs it resolves, how the resolver is distributed to Maya, Houdini and Unreal, the launch hooks that set it up, the USD publish plugins, and its settings."
addon: usd
addon_repo: ayon-usd
addon_category: pipeline-features
addon_version: 0.1.9
addon_surfaces: [pipeline, settings]
addon_requires: {applications: ">=1.4.0", core: ">=1.5.3"}
addon_compatible: {deadline: ">=0.3.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-usd/tree/0.1.9
  - https://github.com/ynput/ayon-usd/releases
---

# USD addon

<AddonInfo />

The USD addon supplies the AYON USD asset resolver to applications, for studios that work with [OpenUSD](../../pipeline/openusd.md). The resolver is an OpenUSD plugin that turns AYON entity URIs (`ayon://...`) into file paths when a USD stage is opened, so USD files can point to the latest or the hero version of a published product without path edits. The URIs themselves come from the AYON server, not from this addon: the resolver asks the server for the file of each URI.

:::info This addon ships the USD resolver, not the AYON OpenUSD workflow
The [USD contribution workflow](../../pipeline/openusd.md#the-contribution-workflow), which combines department layers into `usdAsset` and `usdShot` products, comes from the [Core addon](../core/pipeline.md#publishing), with its publish plugins and settings. The creators and loaders that use it in an application come from that application's addon, such as [Houdini](../houdini/index.md), [Maya](../maya/index.md) or [Blender](../blender/index.md). The workflow works without this addon, writing file paths into the layers; this addon is needed only when the layers refer to each other with `ayon://` URIs, see [Paths written into the layers](../../pipeline/openusd.md#paths-written-into-the-layers).
:::

## Requirements

- lakeFS access keys from Ynput support, so the addon can download the resolver binaries from `https://lake.ayon.cloud`. Resolver binaries already installed in a local folder work too, see [Resolver distribution](#resolver-distribution).

## Features

- **Entity URI resolving**: `ayon://` paths in USD files resolved to published files through the AYON server, see [Entity URI](#entity-uri).
- **Resolver distribution**: the resolver build of the launched application downloaded or found locally, see [Resolver distribution](#resolver-distribution).
- **Launch setup**: the application environment prepared for the resolver, also on the farm, see [Launch hooks](#launch-hooks).
- **Publish plugins**: relative asset paths in published USD files, and pinning files for farm renders, see [Publish plugins](#publish-plugins).

## Setting up

[Setting up the USD resolver](../../../guides/admin/addons/usd-resolver.md) goes through it step by step. This is where each part is set:

| Part | Where |
|---|---|
| Distribution of the resolver | [Binary distribution](settings.md#binary-distribution) |
| lakeFS access keys and application aliases | [LakeFS Distribution Settings](settings.md#lakefs-distribution-settings) |
| A resolver from a folder of the studio | [Local Distribution Settings](settings.md#local-distribution-settings) |
| Log level and pinning | [AYON USD Resolver Config](settings.md#ayon-usd-resolver-config) and [Publish plugins](settings.md#publish-plugins) |

## Pipeline

### Entity URI

A USD file refers to a published representation with a URI of the following form (the scheme `ayon+entity://` is accepted too):

```
ayon://{project_name}/{folder_path}?product={product_name}&version={version}&representation={representation_name}
```

When a USD stage opens, the resolver sends each URI to the server, which returns the file path of the representation for the current site. The version values, such as `latest` and `hero`, and why to use URIs are described in [The AYON USD resolver](../../pipeline/openusd.md#the-ayon-usd-resolver).

### Resolver distribution

The resolver comes from one of two distribution types:

- **lakeFS** (default): the addon downloads the resolver zip of the application and platform from a lakeFS server, extracts it, and downloads it again when the file on the server has changed.
- **Local**: the addon uses a resolver directory that is already installed.

Binary distribution is off by default; then no resolver is set up. When it is on but no resolver is found for the application, the launch continues without it and a warning is logged. Which build is used for which application, the preset list of builds and the paths of local builds are set on the [settings page](settings.md#binary-distribution).

The builds are for Maya, Houdini and Unreal only: there is no standalone resolver for other OpenUSD applications, such as usdview.

### Launch hooks

- **Initialize the resolver** (Maya, Houdini and Unreal; local and farm publish launches): finds or downloads the resolver for the application and adds its environment, with the logging settings, to the launch environment.
- **Set up the resolver in Maya** (local launches): when the resolver was initialized, adds the startup folder of the addon to `PYTHONPATH`; its `userSetup.py` makes `AyonUsdResolver` the preferred USD resolver in Maya.
- **Pinning roots** (Blender, Maya, Unreal and Houdini; farm publish launches): when the environment names a pinning file, expands its root and sets the project roots, so that the farm job can use the pinning file.

### Publish plugins

- **Process USD files to use relative paths**: for `usd` products in any application, rewrites the asset paths of the published USD layer to be relative to the published file, right before integration. Off by default, see [Publish plugins](settings.md#publish-plugins).
- **Extract Skeleton Pinning JSON**: in Houdini, for `usdrender` instances published on the farm, writes a `<name>_pin.json` file next to the exported USD file with the file path of every dynamic entity URI, so the farm doesn't resolve them again, and adds the location of the file to the environment of the farm job. See [Pinning on the farm](../../pipeline/openusd.md#pinning-on-the-farm).

## Settings

<SettingLocation uri="ayon+settings://usd" scope="studio project" />

The settings cover the binary distribution (lakeFS and local), the logging of the resolver, the USD debug variable and the USD publish plugins. The settings of the USD contribution workflow are in Core and the application addons. See the [settings page](settings.md).

## Related

- [OpenUSD](../../pipeline/openusd.md)
- [Houdini addon](../houdini/index.md)
- [Maya addon](../maya/index.md)
