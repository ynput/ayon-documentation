---
title: USD addon
icon: openusd
sidebar_label: Overview
description: "The AYON USD addon: the AYON USD asset resolver and the entity URIs it resolves, how the resolver is distributed to Maya, Houdini and Unreal, the launch hooks that set it up, the USD publish plugins, and its settings."
addon: usd
addon_repo: ayon-usd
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

The USD addon supplies the AYON USD asset resolver to applications, for studios that work with [OpenUSD](../../../pipeline/openusd.md). The resolver is an OpenUSD plugin that turns AYON entity URIs (`ayon://...`) into file paths when a USD stage is opened, so USD files can point to the latest or the hero version of a published product without path edits.

:::info This addon ships the USD resolver, not the AYON OpenUSD workflow
The [USD contribution workflow](../../../pipeline/openusd.md#the-contribution-workflow), which combines department layers into `usdAsset` and `usdShot` products, comes from the [Core addon](../../essentials/core/pipeline.md#publishing), with its publish plugins and settings. The creators and loaders that use it in an application come from that application's addon, such as [Houdini](../../3d-applications/houdini/index.md), [Maya](../../3d-applications/maya/index.md) or [Blender](../../3d-applications/blender/index.md). The workflow works without this addon, writing file paths into the layers; this addon is needed only when the layers refer to each other with `ayon://` URIs, see [Paths written into the layers](../../../pipeline/openusd.md#paths-written-into-the-layers).
:::

## Requirements

- lakeFS access keys from Ynput support, so the addon can download the resolver binaries from `https://lake.ayon.cloud`. The support channels of each edition are listed in [Plans](../../../ayon/plans.md). Resolver binaries already installed in a local folder work too, see [Resolver distribution](#resolver-distribution).

## Features

- **Entity URIs**: `ayon://` paths in USD files resolved to published files, see [Entity URI](#entity-uri).
- **Resolver distribution**: the resolver build of the launched application downloaded or found locally, see [Resolver distribution](#resolver-distribution).
- **Launch setup**: the application environment prepared for the resolver, also on the farm, see [Launch hooks](#launch-hooks).
- **Publish plugins**: relative asset paths in published USD files, and pinning files for farm renders, see [Publish plugins](#publish-plugins).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Turn on the binary distribution and set the lakeFS access keys, or the local resolver paths, in the [settings](settings.md#binary-distribution).

## Pipeline

### Entity URI

The resolver handles URIs of this form; the scheme `ayon+entity:` is accepted too:

```
ayon://{project_name}/{folder_path}?product={product_name}&version={version}&representation={representation_name}
```

`version` is an integer, a padded value such as `v004`, or the keyword `latest` or `hero`.

### Resolver distribution

The resolver comes from one of two distribution types:

- **lakeFS** (default): a zip file on a lakeFS server. The addon looks up the file for the application and platform in **Resolver Application Paths** (or **Resolver Application Overrides**), downloads and extracts it, and downloads it again when the file on the server has a different modified time than the local copy.
- **Local**: a resolver directory that is already installed, looked up for the application and platform in **Resolver Paths**. Named roots can be defined and used as `{resolver_root}` in these paths.

Binary distribution is off by default; then no resolver is set up. When it is on but no resolver is found for the application, the launch continues without it and a warning is logged.

The preset lakeFS list covers Maya 2024, 2025 and 2026 (Windows, Linux), Houdini 19.5, 20.0, 20.5, 21.0 and 22.0 with several Python variants (Windows, Linux), and Unreal 5.4 (Windows). An **Application Alias** list lets one entry serve other variants, for example the patch versions of one Houdini release. The builds are for these applications only: there is no standalone resolver for other OpenUSD applications, such as usdview.

### Launch hooks

- **Initialize the resolver** (Maya, Houdini and Unreal; local and farm publish launches): finds or downloads the resolver for the application and adds its environment, with the logging settings, to the launch environment.
- **Set up the resolver in Maya** (local launches): when the resolver was initialized, adds the startup folder of the addon to `PYTHONPATH`; its `userSetup.py` makes `AyonUsdResolver` the preferred USD resolver in Maya.
- **Pinning roots** (Blender, Maya, Unreal and Houdini; farm publish launches): when the environment names a pinning file, expands its root and sets the project roots, so that the farm job can use the pinning file.

### Publish plugins

| Plugin | Applications | What it does |
|---|---|---|
| Process USD files to use relative paths | All | For `usd` products, rewrites the asset paths of the published USD layer to be relative to the published file, right before integration. |
| Extract Skeleton Pinning JSON | Houdini | For `usdrender` instances published on the farm, writes a `<name>_pin.json` file next to the exported USD file, listing the file path of every dynamic entity URI, so the farm doesn't resolve them again. It adds the location of the pinning file to the environment of the farm job. |

## Settings

<SettingLocation uri="ayon+settings://usd" scope="studio project" />

The settings cover the binary distribution (lakeFS and local), the logging of the resolver, the USD debug variable and the USD publish plugins. The settings of the USD contribution workflow are in Core and the application addons. See the [settings page](settings.md).

## Related

- [OpenUSD](../../../pipeline/openusd.md)
- [Houdini addon](../../3d-applications/houdini/index.md)
- [Maya addon](../../3d-applications/maya/index.md)
