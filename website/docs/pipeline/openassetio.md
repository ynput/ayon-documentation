---
title: OpenAssetIO
description: "How AYON relates to OpenAssetIO: the experimental AYON manager plugin that resolves ayon+entity:// URIs in applications that support OpenAssetIO, how it compares to the AYON USD resolver, what works today, and how AYON tools could map onto the native actions of an application with full OpenAssetIO support."
verified: 2026-12-14
sources:
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/README.md
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/plugin/ayon_openassetio_manager/manager_interface.py
---

# OpenAssetIO

[OpenAssetIO](https://openassetio.org/) is an open standard of the Academy Software Foundation for how an application asks an asset management system for its data: the application keeps a reference to an entity instead of a file path, and a **manager plugin** of the asset system answers what that reference stands for. AYON has such a manager plugin. It is a Python package that the application loads, not an AYON addon, and it is experimental. Its setup is described in [AYON OpenAssetIO Manager Plugin](../developer/api/openassetio-manager.md).

## OpenAssetIO and OpenUSD

Both let an application work with [AYON URIs](../ayon/glossary/index.md) of published entities, such as `ayon+entity://<project>/<folder>?product=<product>&version=<version>&representation=<name>`, instead of file paths:

| | [AYON USD resolver](openusd.md#the-ayon-usd-resolver) | AYON manager plugin |
|---|---|---|
| Where URIs are used | Asset paths inside USD layers | The file fields of the application, for example the file knob of a Nuke Read node |
| What the application needs | USD with its resolver plugins, which most 3D applications have | Support for OpenAssetIO in the application itself |
| State | Part of the [USD addon](../addons/pipeline-features/usd/index.md) | Experimental, set up by hand |

The reach of the manager plugin depends on the applications: only an application that has OpenAssetIO built into its handling of files can pass a URI to it. Of the major applications, Nuke 15 and newer has it. Most applications need deep changes in how they handle file paths before they can support it.

## What works today

In an application that supports OpenAssetIO, an `ayon+entity://` URI of a representation resolves to its published files, and the plugin describes the entity with traits aligned with OpenAssetIO MediaCreation, as the [representation traits](../developer/addon-development/traits.md) of AYON are. In Nuke, a URI pasted into the file knob of a Read node loads the published frames, with the frame range of the version.

![Nuke 16 with a Read node whose File knob holds the ayon+entity:// URI of a Houdini render; the Viewer shows the frame and the Frame Range knobs read 1001 to 1002](assets/openassetio/nuke-read-node-uri.webp)

## Where it could go

With an application that supports OpenAssetIO fully, AYON's tools could take the place of the application's own dialogs. This is not available in shipped applications; it was shown as a proof of concept with Katana at the [OpenAssetIO Virtual Town Hall 2025](https://www.youtube.com/watch?v=VhfruPvJTCE&t=2070):

- The application's **Browse** button for loading opens the AYON [Loader](loader.md).
- Loading through a URI applies the representation's data, such as the frame range, and the loaded item shows in the [Scene Inventory](scene-inventory.md).
- **Open file** opens the [Workfiles](workfiles.md) tool.
- **Render** and **Export** publish through the [Publisher](publisher.md).

An application would then work with AYON without a host integration of its own.

## Related

- [AYON OpenAssetIO Manager Plugin](../developer/api/openassetio-manager.md): developer setup
- [OpenUSD](openusd.md): the contribution workflow and the AYON USD resolver
- [OpenAssetIO](https://openassetio.org/)
