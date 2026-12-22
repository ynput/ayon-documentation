---
title: "Working with OpenRV"
sidebar_label: "OpenRV"
description: "Working with OpenRV in AYON, for artists: OpenRV as video player, OpenRV as a standalone app."
icon: open-rv
help_article: 5906891
---

# Working with OpenRV

## Overview

[Open RV](https://github.com/AcademySoftwareFoundation/OpenRV) is an image and sequence viewer for VFX and animation artists. Open RV is high-performant, hardware accelerated, and pipeline-friendly.

## OpenRV as video player

you can load and play any reviewable item directly from Tray Loader or any DCC.

![Play in OpenRV](assets/open-rv/open-rv-01.webp)

## OpenRV as a standalone app

### AYON Tools

Once everything is set up, when launching OpenRV via AYON launcher, you’ll be able to find and use AYON tools.

- **AYON Global Tools**

  - [Workfiles](../../../pipeline/workfiles.md)
  - [Publisher](../../../pipeline/publisher.md)
  - [Loader](../../../pipeline/loader.md)
  - [Scene Inventory](../../../pipeline/scene-inventory.md)

### Launching OpenRV

When you launch OpenRV you will be met with the Workfiles app. If you don't have any previous workfiles, you should create initial one or just close this window. Created workfile with proper naming is necessary for publishing though.

You should find `Ayon` menu next to `Window`. All Ayon target publish operations are triggered from there.

### Load

You can load any image, image sequences or movies (`.mov`, `.mp4`) via `Load` option in `Ayon` menu which opens [Loader](../../../pipeline/loader.md) dialog.

![Ayon Loader](assets/open-rv/open-rv-02.webp)

(You could confirm or re-arrange order of loaded elements in `Tools > Session Manager`).

### Manage

`Manage` option opens [Scene Inventory](../../../pipeline/scene-inventory.md) tool which shows a list of loaded elements and allows to update them to latest version if necessary.

![Ayon Scene Inventory](assets/open-rv/open-rv-03.webp)

### Publish

Whenever you are ready to publish final product of a review, press `Publish` button. This will open [Publisher](../../../pipeline/publisher.md) dialog.

An instance of `workfile` product type will be created automatically for you. This a primary product type that gets versioned and tracked in `Ayon`. It produces versioned `.rv` workfile.

![Ayon Publish](assets/open-rv/open-rv-04.webp)

Hit `Publish` button in bottom right corner whenever ready. If there are no validation issues, `workfile` instance should be published and current `working` workfile versioned up.

## Learn more

- [OpenRV addon](../../../addons/review-and-media-players/open-rv/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../addons/review-and-media-players/open-rv/pipeline.md): the menus, products, loaders and publish checks.
