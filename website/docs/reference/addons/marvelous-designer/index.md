---
title: Marvelous Designer addon
icon: marvelous-designer
sidebar_label: Overview
description: "The AYON integration for Marvelous Designer: requirements, what it adds to Marvelous Designer, and where its pipeline and settings pages are."
addon: marvelous_designer
addon_repo: ayon-marvelous-designer
addon_category: 3d-applications
addon_version: 1.1.5
addon_surfaces: [pipeline, settings]
addon_compatible: {core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-marvelous-designer/tree/1.1.5
  - https://github.com/ynput/ayon-marvelous-designer/releases
---

# Marvelous Designer addon

<AddonInfo />

The Marvelous Designer addon (addon name `marvelous_designer`) connects [Marvelous Designer](https://www.marvelousdesigner.com) to AYON, for artists who make garments and fabrics on AYON tasks. It publishes garments as geometry and fabrics as `.zfab` presets, and loads avatars, animated caches and fabrics.

## Requirements

- <Icon name="marvelous-designer" /> Marvelous Designer and <Icon name="clo" /> CLO 3D, added in the [Applications addon](../applications/index.md).
- PySide6 for the Python of Marvelous Designer. The launch installs it, see [Installing the Qt binding by hand](../../../guides/admin/applications/marvelous-designer.md#install-pyside6-in-marvelous-designer-by-hand).

## Features

- **AYON menu**: the AYON tools in a dialog opened from the **ayon_plugins** plugin of Marvelous Designer, see [AYON menu](pipeline.md#ayon-menu).
- **Supported products**: garments as static or animated geometry, fabric presets and the workfile, see [Products](pipeline.md#products).
- **Publishing**: garments as Alembic, OBJ and FBX, fabrics as `.zfab`, see [Publishing](pipeline.md#publishing).
- **Loading**: avatars, animated caches and fabrics, tracked in the [Scene Inventory](../../pipeline/scene-inventory.md), see [Loading](pipeline.md#loading).
- **Prepared launch**: the launch installs PySide6, registers the **ayon_plugins** plugin and opens a workfile, see [Workfiles](pipeline.md#workfiles).

## Pipeline

How AYON works in Marvelous Designer, from the ayon_plugins tools dialog to publishing garments and fabrics, loading and workfiles, is described on [Marvelous Designer pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://marvelous_designer" scope="studio project" />

The settings are studio settings with project overrides. They cover the folders the launch uses, the product types of the creators, the switches of the extractors and the scale of the point cache loader; see the [settings page](settings.md).

## Related

- [Marvelous Designer pipeline](pipeline.md)
- [AYON menu](../../pipeline/ayon-menu.md)
- [Product types](../../pipeline/product-types.md)
- [Publishing](../../pipeline/publishing.md)
