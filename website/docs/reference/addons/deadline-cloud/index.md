---
title: AWS Deadline Cloud addon
icon: deadline-cloud
sidebar_label: Overview
description: "The AYON integration for AWS Deadline Cloud, not released yet: its requirements, how to set up the farm, storage profiles, workers and workstations, how it submits Maya, Houdini, Nuke and Blender renders through the Deadline Cloud submitters, Conda packages, the publishing step on a worker, its command line and its settings."
addon: deadline_cloud
addon_repo: ayon-deadline-cloud
addon_category: farm-managers
addon_version: 0.0.1
addon_surfaces: [pipeline, settings]
addon_flags: [unreleased]
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-deadline-cloud/tree/develop
  - https://github.com/ynput/ayon-deadline-cloud/blob/develop/README.md
  - https://docs.aws.amazon.com/deadline-cloud/latest/developerguide/provide-applications.html
  - https://docs.aws.amazon.com/deadline-cloud/latest/userguide/create-queue-environment.html
---

# AWS Deadline Cloud addon

<AddonInfo />

The AWS Deadline Cloud addon connects AYON to AWS Deadline Cloud, the managed render service of Amazon Web Services. It adds a **Deadline Cloud Render Job** creator to Maya, Houdini, Nuke and Blender. Publishing that instance builds a job with the Deadline Cloud submitter of the application and submits it to a Deadline Cloud farm and queue. The job renders the scene, then runs AYON on a worker that publishes the rendered files as a version, with reviews and thumbnails. How this fits the farm flow of AYON is described in [Farm](../../pipeline/farm.md#aws-deadline-cloud).

:::note Unreleased
The addon is not released yet. This page describes the state of the default branch (`develop`), version `0.0.1`.
:::

:::tip Deadline Cloud is not Deadline
AWS Deadline Cloud and Thinkbox Deadline are different products. This addon doesn't use Thinkbox Deadline; for that, see the [Deadline addon](../deadline/index.md).
:::

## Requirements

- The Deadline Cloud submitter of each application, importable there; the addon reuses it to build the job and doesn't install it, see [Workstations](../../../guides/admin/addons/deadline-cloud.md#prepare-the-workstations-for-aws-deadline-cloud).
- A farm and a queue in AWS Deadline Cloud, a fleet for rendering and a customer-managed fleet for publishing, see [Fleets and workers](../../../guides/admin/addons/deadline-cloud.md#set-up-the-aws-deadline-cloud-fleets).
- Deadline Cloud credentials on each workstation that submits; AYON doesn't manage them.
- A publishing worker with the AYON launcher available as `ayon`, a connection to the AYON server and access to the project roots.

## Features

- **Render jobs from Maya, Houdini, Nuke and Blender**: a **Deadline Cloud Render Job** creator in the [Maya](../maya/index.md), [Houdini](../houdini/index.md), [Nuke](../nuke/index.md) and [Blender](../blender/index.md) addons, with fields from the Deadline Cloud submitter, see [Creating products](pipeline.md#creating-products).
- **Publishing on a worker**: a publishing step that publishes the rendered files to AYON with reviews and thumbnails, see [Publishing on the worker](pipeline.md#publishing-on-the-worker).
- **Conda packages**: the application, its adaptor and renderers picked for the workers, see [Conda packages](pipeline.md#conda-packages).
- **Worker roles**: render and publishing steps kept on separate workers, see [Worker roles](../../../guides/admin/addons/deadline-cloud.md#set-the-roles-of-the-aws-deadline-cloud-workers).

## Pipeline

How a job goes from the Publisher to a new version, with the Conda packages, job attachments, the publishing step on the worker, the command line and the known limitations, is described on [AWS Deadline Cloud pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://deadline_cloud" scope="studio project" />

The settings override the farm and queue of the workstations' Deadline Cloud configuration, set the Conda packages and channels, the host requirement roles that separate render and publishing workers, and extra job parameters. All are studio settings with project overrides, and there are no site settings. See the [settings page](settings.md).

## Related

- [AWS Deadline Cloud pipeline](pipeline.md)
- [Farm](../../pipeline/farm.md): the farm flow and the other farm managers
- [Deadline addon](../deadline/index.md) for Thinkbox Deadline
- [AWS Deadline Cloud user guide](https://docs.aws.amazon.com/deadline-cloud/latest/userguide/)
