---
title: Silhouette addon
icon: silhouette
sidebar_label: Overview
description: "The AYON integration for Boris FX Silhouette: requirements, the AYON menu, matte shapes, track points and render products with their export formats, loading sources, shapes and trackers, templated workfile build, and where its settings are."
addon: silhouette
addon_repo: ayon-silhouette
addon_category: compositing-editorial-applications
addon_version: 0.2.3
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-silhouette/tree/0.2.3
  - https://github.com/ynput/ayon-silhouette/releases
---

# Silhouette addon

<AddonInfo />

The Silhouette addon connects Boris FX Silhouette to AYON, for roto and paint artists who work on AYON tasks. It adds an AYON menu to Silhouette, publishes roto shapes, trackers and renders in several interchange formats, publishes the project as a workfile, and loads sources, shapes and trackers.

## Requirements

- The <Icon name="silhouette" /> Silhouette versions and executables in the [Applications addon](../applications/index.md), see [Setting up](#setting-up).
- Silhouette 2023.5 or newer, since the integration is loaded through `SFX_SCRIPT_IMPORTS`. Silhouette 2024.5.0 to 2024.5.3 crash on a Qt bug; 2024.5.4 or newer is recommended.

## Features

- **AYON menu**: the pipeline tools, the task's frame range and resolution, and the template builder, in Silhouette's menu bar, see [AYON menu](pipeline.md#ayon-menu).
- **Shapes and trackers in many formats**: matte shapes for Nuke, Silhouette, Shake and Fusion, and trackers for After Effects and Nuke, see [Publishing](pipeline.md#publishing).
- **Renders**: Output nodes rendered and published as `render` products, see [Products](pipeline.md#products).
- **Load sources, shapes and trackers**: media as project sources, shapes into Roto nodes and trackers into tracker nodes, see [Loading](pipeline.md#loading).
- **Workfile templates**: new projects built from templates with placeholders, see [Templated workfile build](pipeline.md#templated-workfile-build).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../applications/settings.md#applications-definitions) settings, check that the Silhouette versions are listed in `ayon+settings://applications/applications/silhouette`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../applications/settings.md#applications-filters).

## Pipeline

How AYON works in Silhouette, from the AYON menu to publishing shapes, trackers and renders, loading and workfile templates, is described on [Silhouette pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://silhouette" scope="studio project" />

The Silhouette settings cover the AYON menu and its shortcuts, the session defaults, color management, the loaders, the creators, the shape and tracker extractors, and the workfile templates. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Mocha Pro addon](../mocha-pro/index.md)
- [Nuke addon](../nuke/index.md)
