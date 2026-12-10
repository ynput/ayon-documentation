---
title: Photoshop addon
icon: photoshop
sidebar_label: Overview
description: "The AYON integration for Adobe Photoshop: requirements, the AYON panel, the image, review and workfile products it creates, publishing, remote publishing, loading, and where its settings are."
addon: photoshop
addon_repo: ayon-photoshop
addon_version: 0.4.11
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.8.2"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-photoshop/tree/0.4.11
  - https://github.com/ynput/ayon-photoshop/releases
---

# Photoshop addon

<AddonInfo />

The Photoshop addon connects [Adobe Photoshop](https://www.adobe.com/products/photoshop.html) to AYON, for artists who paint, design or retouch on AYON tasks in Photoshop. A CEP extension shows an AYON panel with the pipeline tools, and the addon creates, publishes and loads images from Photoshop documents (`.psd`, `.psb`).

## Requirements

- AYON server 1.1.2 or newer.
- The <Icon name="photoshop" /> Photoshop versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).
- The AYON extension in Photoshop, installed by the launch hook when **Install AYON Extension** is on, see [General](settings.md#general).

## Features

- **AYON panel**: the Workfiles tool, Loader, Publisher, Scene Inventory and scripts in a Photoshop panel, see [AYON panel](pipeline.md#ayon-panel).
- **Images from layers**: images published from layers, layer groups or the whole document, in several formats, see [Products](pipeline.md#products).
- **Review**: a flattened preview of the published images, see [Extractors](pipeline.md#extractors).
- **PSD and PSB workfiles**: large documents saved as PSB, see [Workfiles](pipeline.md#workfiles).
- **Remote publishing**: images, review and workfile published without an artist, from color-coded layers, see [Remote publishing](pipeline.md#remote-publishing).
- **Color management**: the document's color profile mapped to an OCIO colorspace, see [Color management](pipeline.md#color-management).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Photoshop versions are listed in `ayon+settings://applications/applications/photoshop`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. Leave **Install AYON Extension** on in the [General](settings.md#general) settings, or install the extension on the workstations another way.

## Pipeline

How AYON works in Photoshop, from the AYON panel and workfiles to creating, publishing and loading images, is described on [Photoshop pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://photoshop" scope="studio project" />

The Photoshop settings cover the extension install and default workfile extension, color management, the creator and publish plugins, and the workfile builder. See the [settings page](settings.md).

## Related

- [Harmony addon](../harmony/index.md)
- [Web Publisher addon](../../pipeline-features/web-publisher/index.md)
- [Product types](../../../pipeline/product-types.md)
