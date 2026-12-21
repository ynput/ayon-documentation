---
title: Zbrush addon
icon: zbrush
sidebar_label: Overview
description: "The AYON integration for Zbrush: requirements, setup, what it adds to Zbrush, and where its pipeline and settings pages are."
addon: zbrush
addon_repo: ayon-zbrush
addon_version: 0.4.2
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-zbrush/tree/0.4.2
  - https://github.com/ynput/ayon-zbrush/releases
---

# Zbrush addon

<AddonInfo />

The Zbrush addon connects [Zbrush](https://www.maxon.net/en/zbrush) to AYON, for modelers and sculptors who work on AYON tasks in Zbrush. It adds an AYON palette that opens the pipeline tools, publishes the active tool as a model, and loads published meshes as subtools.

## Requirements

- The <Icon name="zbrush" /> Zbrush versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).

## Features

- **AYON menu**: the AYON tools in a palette in the Zbrush interface, see [AYON menu](pipeline.md#ayon-menu).
- **Model publishing**: the active tool exported as Alembic, FBX or OBJ at a chosen subdivision level, see [Products](pipeline.md#products).
- **Mesh loading**: published meshes imported as subtools, updated in the Scene Inventory, see [Loading](pipeline.md#loading).
- **Workfiles tool**: open, save and version up `.zpr` files with their AYON data, see [Workfile metadata](pipeline.md#workfile-metadata).
- **Timer stop on exit**: the running timer stopped when Zbrush closes, see [Workfiles](pipeline.md#workfiles).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Zbrush versions are listed in `ayon+settings://applications/applications/zbrush`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).

## Pipeline

How AYON works in Zbrush, from the AYON palette to publishing models, loading meshes and workfiles, is described on [Zbrush pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://zbrush" scope="studio project" />

The settings cover stopping the timer when Zbrush closes and the product types of the Model creator. Both are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
