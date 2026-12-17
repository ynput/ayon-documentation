---
title: TVPaint addon
icon: tvpaint
sidebar_label: Overview
description: "The AYON integration for TVPaint Animation: requirements, the AYON plugin and AYON Tools panel, workfiles, the products TVPaint can create, publish and load, and where its settings are."
addon: tvpaint
addon_repo: ayon-tvpaint
addon_version: 1.0.3
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.8.2"}
addon_compatible: {jobqueue: ">=1.1.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-tvpaint/tree/1.0.3
  - https://github.com/ynput/ayon-tvpaint/releases
---

# TVPaint addon

<AddonInfo />

The TVPaint addon connects [TVPaint Animation](https://www.tvpaint.com/) to AYON, for 2D animators who work on AYON tasks in TVPaint. A native TVPaint plugin adds an AYON Tools panel with the pipeline tools, and the addon creates, publishes and loads products from TVPaint scenes.

## Requirements

- AYON server 1.1.2 or newer.
- The <Icon name="tvpaint" /> TVPaint Animation versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up). Windows, Linux and macOS are supported.
- On macOS, and on Linux without write access to the TVPaint installation, a TVPaint user profile: start TVPaint once without AYON to create it, see [Plugin installation](pipeline.md#plugin-installation).

## Features

- **AYON Tools panel**: the pipeline tools in a TVPaint panel, see [AYON Tools panel](pipeline.md#ayon-tools-panel).
- **AYON plugin**: installed into the TVPaint user profile on launch, and a running TVPaint reused for the next launch, see [Launch](pipeline.md#launch).
- **Render layers and passes**: renders of color groups and their layers, see [Products](pipeline.md#products).
- **Publishing**: image sequences, review and workfile, with scene validators, see [Publishing](pipeline.md#publishing).
- **Load and update**: images, sequences, sound and workfiles, see [Loading](pipeline.md#loading).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the TVPaint Animation versions are listed in `ayon+settings://applications/applications/tvpaint`, and add missing ones as variants with their executables. Make the variants available to the projects with the [Applications Filters](../../essentials/applications/settings.md#applications-filters).
3. On macOS, start TVPaint once on each workstation without AYON, so that its user profile exists.

## Pipeline

How AYON works in TVPaint, from the launch and the AYON Tools panel to creating, publishing and loading, is described on [TVPaint pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://tvpaint" scope="studio project" />

The TVPaint settings cover color management, stopping the timer on exit, the creator, publish and loader plugins, and the workfile builder. See the [settings page](settings.md).

## Related

- [Harmony addon](../harmony/index.md)
- [Timers Manager addon](../../integrations/timers-manager/index.md)
- [Publisher](../../../pipeline/publisher.md)
