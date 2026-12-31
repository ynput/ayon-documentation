---
title: "Set up Tray Publisher"
sidebar_label: "Tray Publisher"
description: "How to set up the AYON Tray Publisher addon: the addon in the production bundle, the simple creators that decide which files can be published, and the editorial and CSV creators."
icon: ayon
guide_for: traypublisher
---

# Set up Tray Publisher

To publish files that weren't made in an application with AYON:

1. [Add the Tray Publisher addon to the production bundle](#add-the-tray-publisher-addon-to-the-production-bundle).
2. [Choose which files the Tray Publisher accepts](#choose-which-files-the-tray-publisher-accepts). Twelve kinds are there by default.
3. [Set up editorial and CSV publishing in the Tray Publisher](#set-up-editorial-and-csv-publishing-in-the-tray-publisher), if you use it.

## Add the Tray Publisher addon to the production bundle

Install the **Tray Publisher** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Choose which files the Tray Publisher accepts

<SettingLocation uri="ayon+settings://traypublisher/simple_creators" scope="studio project" />

Each item is one kind of file that people can publish, such as a plate or a model. Remove the ones that the studio doesn't use. To add one, set at least:

- **Product base type**, for example `plate`.
- **Label**, the name in the Publisher.
- **Extensions**, for example `.exr`. With an empty list, it accepts any file.
- **Allow sequences**, for image sequences.

See [Simple create plugins](../../../reference/addons/traypublisher/settings.md#simple-create-plugins).

## Set up editorial and CSV publishing in the Tray Publisher

<SettingLocation uri="ayon+settings://traypublisher/editorial_creators" scope="studio project" />

- **Editorial**: two creators make shots and their products from an edit file, such as an EDL. Turn off the one you don't use, see [Editorial creators](../../../reference/addons/traypublisher/settings.md#editorial-creators).
- **CSV**: one file publishes many products, see [CSV ingest](../../../reference/addons/traypublisher/pipeline.md#csv-ingest).

Editorial publishing needs OpenTimelineIO 0.16.0 or newer, which comes with a recent dependency package.

## Learn more

- [Tray Publisher addon](../../../reference/addons/traypublisher/index.md)
- [Tray Publisher addon settings](../../../reference/addons/traypublisher/settings.md)
- [Tray Publisher](../../artists/addons/tray-publisher/index.md): the guide for artists.
