---
title: Mocha Pro addon
icon: mocha-pro
sidebar_label: Overview
description: "The AYON integration for the Mocha Pro standalone application: requirements, the AYON menu, track points, shape data and workfile products published through Mocha's exporters, loading clips, and where its settings are."
addon: mocha
addon_repo: ayon-mocha
addon_category: compositing-editorial-applications
addon_version: 1.1.1
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.13.0", core: ">=1.8.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-mocha/tree/1.1.1
  - https://github.com/ynput/ayon-mocha/releases
---

# Mocha Pro addon

<AddonInfo />

The Mocha Pro addon connects the standalone [Mocha Pro](https://borisfx.com/products/mocha-pro/) application to AYON, for tracking and roto artists who work on AYON tasks. It adds an AYON menu to Mocha Pro, manages `.mocha` workfiles, loads clips, and publishes tracking and shape data through Mocha's own exporters.

## Requirements

- The <Icon name="mocha-pro" /> Mocha Pro versions and executables in the [Applications addon](../applications/index.md), see [Setting up](#setting-up).
- The standalone Mocha Pro application; the Mocha Pro plugins inside other applications are not supported.
- The project notes of a Mocha project hold the AYON data, so they can't be used for anything else, see [Where AYON stores its data](pipeline.md#where-ayon-stores-its-data).

## Features

- **AYON menu**: the pipeline tools and the task's frame range and frame rate, in Mocha Pro's main window, see [AYON menu](pipeline.md#ayon-menu).
- **Track points and shapes**: tracking and shape data of chosen layers, exported in one or more formats per version, see [Products](pipeline.md#products).
- **Load clips**: published images as the trackable clip or as separate clips, see [Loading](pipeline.md#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../applications/settings.md#applications-definitions) settings, check that the Mocha Pro versions are listed in `ayon+settings://applications/applications/mochapro`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../applications/settings.md#applications-filters).

## Pipeline

How AYON works in Mocha Pro, from the AYON menu to publishing tracking and shape data and loading clips, is described on [Mocha Pro pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://mocha" scope="studio project" />

The Mocha Pro settings set which exporters the track points and shape data creators preselect for each Mocha version, and the product types they can make. They are studio settings with project overrides, described on the [settings page](settings.md).

## Related

- [Silhouette addon](../silhouette/index.md)
- [Nuke addon](../nuke/index.md)
