---
title: "Set up Batch Ingest"
sidebar_label: "Batch Ingest"
description: "How to set up the AYON Batch Ingest addon: the addon and the Tray Publisher in the production bundle, a preset with the products and representations of a delivery, and finding or creating the folders of the files."
icon: ayon
guide_for: batch-ingest
---

# Set up Batch Ingest

To publish whole folders of files with Batch Ingest:

1. [Add the Batch Ingest addon to the production bundle](#add-the-batch-ingest-addon-to-the-production-bundle), with the Tray Publisher.
2. [Add a Batch Ingest preset](#add-a-batch-ingest-preset): which files become which product.
3. [Let Batch Ingest find the folders of the files](#let-batch-ingest-find-the-folders-of-the-files), from their paths. It's off by default.

## Add the Batch Ingest addon to the production bundle

Install the **Batch Ingest** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md). The files are published in the [Tray Publisher](traypublisher.md), so its addon has to be in the same bundle.

## Add a Batch Ingest preset

<SettingLocation uri="ayon+settings://batchingest/presets" scope="studio project" />

People choose a preset when they ingest files. The preset `default` has six products. Change it, or add a preset for each kind of delivery that the studio gets:

- **Products**: each has a **Product base type** and a **File pattern**, a regular expression for the paths of its files. The first product that matches is used, so put the specific ones on top.
- **Representations** of a product: the extensions it accepts, for example `.exr`.
- **Ignored path patterns**: the files that are skipped. Hidden files are by default.

The patterns use `/` as the folder separator, also on Windows. All fields are described in [Presets](../../../reference/addons/batch-ingest/settings.md#presets).

## Let Batch Ingest find the folders of the files

Turn on **Folder hierarchy** in the preset. AYON then finds the folder and task of each file from its path, and can create the ones that are missing when the files are published. See [Folder hierarchy](../../../reference/addons/batch-ingest/settings.md#folder-hierarchy).

## Learn more

- [Batch Ingest addon](../../../reference/addons/batch-ingest/index.md)
- [Batch Ingest addon settings](../../../reference/addons/batch-ingest/settings.md)
