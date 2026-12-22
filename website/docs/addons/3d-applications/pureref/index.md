---
title: PureRef addon
icon: pureref
sidebar_label: Overview
description: "The AYON integration for PureRef, not released yet: requirements and setup, how PureRef is launched with a small AYON process, the AYON tools window, the workfile metadata, the image and workfile products it creates and publishes, the loaders, and where its settings are."
addon: pureref
addon_repo: ayon-pureref
addon_version: 0.1.0
addon_surfaces: [pipeline, settings]
addon_flags: [unreleased]
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-pureref/tree/0.1.0
  - https://github.com/ynput/ayon-applications/tree/1.4.6
---

# PureRef addon

<AddonInfo />

The PureRef addon connects [PureRef](https://www.pureref.com), a reference image board application, to AYON, for artists who collect reference boards on AYON tasks. It publishes a board as an image or as a workfile, and loads images and boards into PureRef.

## Requirements

- The <Icon name="pureref" /> PureRef versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up).

## Features

- **AYON menu**: the AYON tools in a window next to PureRef, see [AYON menu](pipeline.md#ayon-menu).
- **Workfiles**: `.pur` boards opened and saved in their task context, with the AYON data kept beside them, see [Workfiles](pipeline.md#workfiles).
- **Publish a board**: the board as an image, optionally reviewable, or as a workfile, see [Products](pipeline.md#products) and [Publishing](pipeline.md#publishing).
- **Load references**: images and boards added to PureRef, see [Loading](pipeline.md#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the PureRef versions are listed in `ayon+settings://applications/applications/pureref`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).

## Pipeline

How AYON works in PureRef, from the launch and the AYON tools window to publishing boards, loading references and workfiles, is described on [PureRef pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://pureref" scope="studio project" />

The settings are studio settings with project overrides, and hold the defaults of the Extract Image publish plugin: the image format, the resolution and the export options. See the [settings page](settings.md).

## Related

- [PureRef pipeline](pipeline.md)
- [AYON menu](../../../pipeline/ayon-menu.md)
- [Product types](../../../pipeline/product-types.md)
- [Publishing](../../../pipeline/publishing.md)
