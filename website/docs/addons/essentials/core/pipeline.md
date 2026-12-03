---
title: Core pipeline
sidebar_label: Pipeline
description: "What the AYON core addon provides on workstations: the artist tools, the Loader actions, the shared publish plugins, the launch hooks, color management, paths and naming, and the launcher command line, each mapped to its page in the Pipeline section."
addon: core
addon_repo: ayon-core
addon_version: 1.10.10
addon_flags: []
verified: 2026-11-29
sources:
  - https://github.com/ynput/ayon-core/tree/1.10.10
---

# Core pipeline

<AddonInfo />

Most of the AYON pipeline on workstations comes from the [core addon](index.md): the tools artists use in every application, the publish plugins every application shares, and what happens when an application starts. Each part has its own page in the [Pipeline section](../../../pipeline/index.md); this page maps them.

## Artist tools

The tools open from the AYON menu of each application integration, and some also from the tray. See [Pipeline tools](../../../pipeline/pipeline-tools.md) for an overview.

- **Tray and Launcher window**: the tray menu, the Launcher with its projects, tasks and actions (**Explore here**, **Show in AYON**), the Console and the Publish report viewer. See [Tray and Launcher window](../../../pipeline/tray-and-launcher-window.md).
- **Workfiles**: opens, saves and versions the workfiles of a task, with workfile actions such as **Increment and open** and **Duplicate**. See [Workfiles](../../../pipeline/workfiles.md).
- **Publisher**: creates publish instances and publishes them. See [Publisher](../../../pipeline/publisher.md).
- **Loader** and **Browser**: browse products and versions and load them, or run loader actions; the Browser is the Loader opened from the tray. See [Loader](../../../pipeline/loader.md).
- **Scene Inventory**: lists what is loaded in the scene and updates, switches or removes it. See [Scene Inventory](../../../pipeline/scene-inventory.md).
- **Templated workfile builder**: builds new workfiles from a template with placeholders. See [Templated workfile builder](../../../pipeline/template-builder.md).
- **Experimental tools**, such as the Pyblish Debug Stepper. See [Experimental tools](../../../pipeline/experimental-tools.md).

## Loader actions

Core adds these actions to the Loader and the Browser; the ones for delivery and version clean-up are aimed at production and pipeline staff. All except **Deliver Versions**, **Push to project** and **Export OTIO** can be hidden in the settings. See [Loader actions](../../../pipeline/loader.md#actions).

- **Open file**, **Copy file path**, **Copy file**: open a published file or copy it, or its path, to the clipboard.
- **Deliver Versions**: copies published files to a delivery folder named by a delivery template, optionally through delivery recipes that pick a template per representation. See [Delivery](../../../pipeline/loader.md#delivery) and [Naming conventions: Delivery](../../../pipeline/naming-conventions.md#delivery).
- **Push to project**: copies versions of one folder into another project.
- **Delete Versions** and **Calculate Versions size**: remove old or selected versions and report their size. See [Delete versions](../../../pipeline/loader.md#delete-versions).
- **Create Hero Version**: see [Hero versions](../../../pipeline/publishing.md#hero-versions).
- **Export OTIO**: writes an OpenTimelineIO file for the selected versions.

## Publishing

Core holds the publish framework and the plugins that run in every application; host integrations add their own on top.

- **The publish process**: instances, stages, publish directories, version numbers and hero versions. See [Publishing](../../../pipeline/publishing.md).
- **Product types** and product names. See [Product types](../../../pipeline/product-types.md).
- **Review media, thumbnails and burn-ins**, made with FFmpeg and OpenImageIO. See [Review media](../../../pipeline/publishing.md#review-media).
- **OpenUSD contributions**: department layers combined into `usdAsset` and `usdShot`. See [OpenUSD](../../../pipeline/openusd.md#the-contribution-workflow).
- **Editorial**: OTIO-based collectors and extractors for shots, plates and review tracks. See [Editorial publishing](../../../pipeline/editorial-publishing.md).
- **Farm publishing**: the publish job after a farm render, and clean-up of its staging folders. See [Farm](../../../pipeline/farm.md#how-a-farm-publish-works).


## Shared validators

These validators of Core run in every application, next to the validators of the application's own addon. The addon pages refer to this list instead of repeating it.

- **Validate File Saved**: fails when the workfile has not been saved, so there is no current file. Its actions save a new version or open the Workfiles tool.
- **Validate Folder entities**: fails when an instance has no folder to publish to, for example in the Tray Publisher.
- **Validate Product Uniqueness**: fails when two instances in the workfile publish to the same folder and product.
- **Validate Version**: fails when the version to publish is not newer than the latest version in AYON. Set per host in [Validate Version](settings.md#validators-validate-version).
- **Validate Outdated Containers**: fails when a loaded product is not the latest version; integrations can limit the check to the products the published instances use. Its action opens the Scene Inventory. Set per host in [Validate Outdated Containers](settings.md#validators-validate-outdated-containers).
- **Validate Intent**: fails when no intent is set for the publish. See [Validate Intent](settings.md#validators-validate-intent).
- **Validate publish dir**: fails when files published in place, with the `source` template, are outside the project's roots.
- **Resources**: fails when files linked from the workfile, such as textures or caches, are missing, or when two of them would publish to the same file.
- **Validate File Sequences**: fails when a farm publish job collected no file sequences.

## Launch hooks

When the launcher starts an application, Core prepares it: it copies a template workfile or adds the last workfile to the launch arguments, creates extra work folders, sets the OCIO environment, removes launcher paths from the environment and filters the environment of farm jobs. The context of the launch is passed to the application as environment variables, such as `AYON_PROJECT_NAME`, `AYON_FOLDER_PATH`, `AYON_TASK_NAME` and `AYON_WORKDIR`; they are listed in [The AYON context](../../../developer/addon-development/host-integration.md#the-ayon-context). See [Launching in context](../../../pipeline/launcher.md#launching-in-context), [Color management on launch](../../../pipeline/color-management-on-launch.md#launch-hook) and [How render nodes get the task environment](../../../pipeline/farm.md#how-render-nodes-get-the-task-environment).

## Color management

Core chooses the OCIO config of each context from profiles, assigns colorspaces to files by rules, and uses colorspace data when it makes review media, thumbnails and transcoded representations. See [Color management on launch](../../../pipeline/color-management-on-launch.md) and [Color management in publishing](../../../pipeline/color-management-in-publishing.md).

## Paths and naming

Workfile, publish, hero, delivery and staging paths come from the project anatomy combined with Core settings. See [Naming conventions](../../../pipeline/naming-conventions.md) and [Storage](../../../ayon/how-ayon-works/storage.md). **Disk mapping** is applied when the launcher starts, see [Start-up](../../../pipeline/launcher.md#start-up).

## Command line

Core provides the commands of the AYON launcher executable, such as `publish`, `browser` and `publish-report-viewer`. They are listed in [Launcher command line](../../../pipeline/launcher-command-line.md#commands).

## Related

- [Core addon](index.md)
- [Core addon settings](settings.md)
- [Pipeline](../../../pipeline/index.md)
- [Pipeline tools](../../../pipeline/pipeline-tools.md)
