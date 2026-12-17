---
title: Harmony addon
icon: harmony
sidebar_label: Overview
description: "The AYON integration for Toon Boom Harmony: requirements, the AYON menu, zipped workfiles, the products Harmony can create, publish and load, and where its settings are."
addon: harmony
addon_repo: ayon-harmony
addon_version: 0.5.4
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.5.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-harmony/tree/0.5.4
  - https://github.com/ynput/ayon-harmony/releases
---

# Harmony addon

<AddonInfo />

The Harmony addon connects [Toon Boom Harmony](https://www.toonboom.com/) to AYON, for 2D animators who work on AYON tasks in Harmony. It adds an AYON menu with the pipeline tools, and creates, publishes and loads products from Harmony scenes.

## Requirements

- AYON server 1.1.2 or newer.
- The <Icon name="harmony" /> Harmony versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).

## Features

- **AYON menu**: the pipeline tools and the scene settings from the task, one menu away, see [AYON menu](pipeline.md#ayon-menu).
- **Zipped workfiles**: scenes stored as zip archives and edited in a local copy, see [Workfiles](pipeline.md#workfiles).
- **Render layers and passes**: renders from `Write` nodes or from color groups of layers, locally or on the farm, see [Products](pipeline.md#products).
- **Templates and palettes**: backdrops published as templates, and the scene's palettes published and linked, see [Products](pipeline.md#products) and [Loading](pipeline.md#loading).
- **Load and update**: images, sequences, Photoshop layers, templates, palettes and audio, see [Loading](pipeline.md#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the Harmony versions are listed in `ayon+settings://applications/applications/harmony`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. For farm rendering, set up a farm manager addon such as [Deadline](../../farm-managers/deadline/index.md).

## Pipeline

How AYON works in Harmony, from the AYON menu and workfiles to creating, publishing and loading, is described on [Harmony pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://harmony" scope="studio project" />

The Harmony settings cover color management, the local copy conflict dialog, and the loader, creator and publish plugins. See the [settings page](settings.md).

## Related

- [Photoshop addon](../photoshop/index.md)
- [TVPaint addon](../tvpaint/index.md)
- [Deadline addon](../../farm-managers/deadline/index.md)
