---
title: "Rendering on Deadline"
sidebar_label: "Deadline"
description: "How rendering on Deadline works from AYON: the render and publish jobs it submits, setting priority, group and pools in the Publisher, rendering custom frames, job dependencies, and split export and render jobs in Houdini."
icon: deadline
help_article: 8138091
---

# Rendering on Deadline

## Overview

AYON provides a streamlined workflow for rendering with Deadline. It uses a web service for job submissions, functioning independently of workflows within specific DCCs. This ensures consistency and reliability across the pipeline.

## General Workflow

![General Workflow](assets/deadline/deadline-01.webp)

By default, when setting a render target that specifies `farm rendering`, AYON sends two jobs to Deadline:

1. **Render Job**: Handles the actual rendering process.
2. **AYON Publish Job**: Processes and publishes the rendered output to AYON.

![General Workflow](assets/deadline/deadline-02.webp)

As part of the submission, AYON creates a JSON file detailing the expected files to be published.

![General Workflow](assets/deadline/deadline-03.webp)

## Setting Job Parameters

![Setting Job Parameters](assets/deadline/deadline-04.webp)

You can configure job publishing parameters in the Publisher UI. This lets you customize settings such as Priority, Group, and Pools, among others.

Admins can set default values and decide which settings to expose in the Publisher through [Render Job Settings](../../admin/addons/deadline.md#render-job-settings).   
Only admins can modify Publish Job parameters in the [Publish Job Settings](../../admin/addons/deadline.md#publish-job-settings).

### Exposed Render Settings

Admins can expose various render job settings to the publisher tool for artists. These include options like groups, pools, and priority. To enable this, admins need to configure **Exposed Overrides** setting under[**Render Job Settings Profiles**](../../admin/addons/deadline.md).

:::note

When exposing **groups and pools**, the publisher queries Deadline to retrieve a list of available options.

![Exposed Render Settings](assets/deadline/deadline-05.webp)

:::

### Render Custom Frames

The `Use Custom Frames` option allows you to specify custom frame numbers or ranges to render on Deadline.

Here are the available modes:

1. Task Frame Range: Uses the standard frame range defined in your current scene file which is usually the same as the frame range of your task.

   ![Render Custom Frames](assets/deadline/deadline-06.webp)
2. Custom Frames Only: Overrides the scene's standard frame range. It will only render the specific frame numbers or ranges you have manually entered in the `Custom Frames` field.

   ![Render Custom Frames](assets/deadline/deadline-07.webp)
3. Reuse from Last Version: This mode instructs AYON to first include the full frame range that was successfully published in the previous version. It then overwrites any existing frames within that range with the specific frame numbers or ranges you have manually entered in the `Custom Frames` field. This makes it ideal for quickly fixing a handful of broken frames without needing to re-render the entire sequence.

   ![Render Custom Frames](assets/deadline/deadline-08.webp)

   :::info

   This `Reuse from Last Version` option is bounded to the frame range of the last version; therefore, you **cannot** use this option to extend the frame range beyond what the last version covered.

   :::

**Custom Frames** field supports the [Deadline frame range format](https://www.youtube.com/watch?v=K1H4ZHAG1AU), such as:

- `1001, 1004, 1005`
- `1002-1006`
- `1001-1100x5` (every fifth frame)

:::caution

The `Use Custom Frames` option is available only for farm rendering on Deadline.

For local rendering, the `Reuse from Last Version` mode is replaced with `frames to fix` option.

![Render Custom Frames](assets/deadline/deadline-09.webp)

:::

If your custom frame range has gaps, AYON will follow the **Handle Missing Frames** setting within [**Extract Review**](../../../addons/core/settings.md) to fill those gaps. This setting is managed by your admin. Depending on the configuration, you can expect one of the following outcomes:

- **Use closest existing**: Copies the nearest existing rendered frame repeatedly.
- **Generate blank frame**: Creates a black frame for the missing ones.
- **Use previous version**: Searches for the last published version and uses frames from it.
- **Use only rendered**: Creates the review using only the rendered frames.

For Nuke, there is a separate configuration under [**Extract Review Intermediates**](../../../addons/nuke/settings.md). This is because generating review intermediates is a unique feature in Nuke.

## Deadline Jobs Dependencies

In AYON, submitted jobs follow a specific dependency structure. The publish job always depends on the render job. This ensures that the publish process only begins once the rendering is complete.

:::caution

In some DCCs like Houdini, the native Deadline workflow allows for more complex dependencies. For example, you can submit multiple render and cache jobs that depend on each other—such as a render job waiting for a cache job to finish before starting.

However, this type of multi-level job dependency is not currently supported when publishing from AYON, as each publish instance operates independently and does not specify a dependency on other publish instances.

**In these cases, you can manually set dependencies in Deadline or manage the execution order by assigning a higher priority to the job you want to run first.**

:::

## Special Cases

### Houdini Split Export and Render Jobs

Houdini Deadline offers an extra feature that allows it to split the rendering process into two separate tasks: exporting intermediate render files (export job) and rendering those files (render job). This approach helps optimize Houdini license usage by limiting Houdini's role to file generation.

![Houdini Split Export and Render Jobs](assets/deadline/deadline-10.webp)

To support this, we’ve added a dedicated render target in Houdini: `Farm Rendering - Split Export & Render Jobs`. You can configure the render settings and export job settings directly in the Publisher UI.

When submitting using this render target from Ayon, three Deadline jobs are created in the following order:

![Houdini Split Export and Render Jobs](assets/deadline/deadline-11.webp)

1. **Export Job**: Handles exporting caches or intermediate render files, like `.ass` or `.ifd` using Houdini.
2. **Render Job**: Handles the actual rendering process. It uses a separate Deadline plugin from Houdini to process these intermediate files, such as `Arnold` for `.ass` or `Mantra` for `.ifd`.
3. **AYON Publish Job**: Processes and publishes the rendered output to AYON.

*The dependency between these jobs follows the same sequence.*

:::caution

Again, when publishing from AYON, each publish instance is independent and does not specify a dependency on other publish instances. The dependency outlined earlier applies solely to the three submitted jobs: Export, Render, and AYON Publish.

:::

## Learn more

- [Deadline addon](../../../addons/deadline/index.md): what the addon adds and how it is set up.
- [Setting up Deadline](../../admin/addons/deadline.md): the setup, for admins.
- [Farm](../../../pipeline/farm.md): how farm publishing works.
