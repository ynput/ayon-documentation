---
title: CelAction addon
icon: celaction
sidebar_label: Overview
description: "The AYON integration for CelAction2D: what it adds to CelAction2D, and where its pipeline and settings pages are."
addon: celaction
addon_repo: ayon-celaction
addon_category: 2d-drawing-applications
addon_version: 0.2.5
addon_surfaces: [pipeline, settings]
addon_requires: {server: ">=1.1.2", core: ">=1.8.0"}
addon_compatible: {applications: ">=0.2.0"}
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-celaction/tree/0.2.5
  - https://github.com/ynput/ayon-celaction/releases
---

# CelAction addon

<AddonInfo />

The CelAction addon connects CelAction2D, a 2D animation application, to AYON, for animators who render CelAction scenes on the farm. It starts CelAction with the task's workfile and submit values, and publishes a workfile and a farm render when a scene is submitted from CelAction.

## Requirements

- <Icon name="celaction" /> CelAction2D, added in the [Applications addon](../applications/index.md). CelAction2D runs on Windows only, and the launch hook runs only for local launches.
- A farm manager for the render, the [Deadline addon](../deadline/index.md) with the Deadline `CelAction` plug-in. The CelAction addon itself does not submit jobs.

## Features

- **Launch with a workfile**: CelAction starts with the task's workfile, created from a template when it is missing, see [Launching CelAction](pipeline.md#launching-celaction).
- **Submit from CelAction**: CelAction's own submit command publishes the scene and a farm render through AYON. It doesn't work without a Pyblish GUI of the studio, see [Publishing](pipeline.md#publishing).
- **Submit overrides**: chunk size, frame range and resolution passed from the submit dialog, see [Workfile](settings.md#workfile).

## Pipeline

How AYON works with CelAction, from the launch with a workfile to publishing the scene and a farm render from the submit dialog, is described on [CelAction pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://celaction" scope="studio project" />

The CelAction settings cover color management, the values passed from the submit dialog, and the render path template of the Collect Render Path plugin. See the [settings page](settings.md).

## Related

- [Deadline addon](../deadline/index.md)
- [Publisher](../../pipeline/publisher.md)
- [Color management on launch](../../pipeline/color-management-on-launch.md)
