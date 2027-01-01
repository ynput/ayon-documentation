---
title: "Set up xStudio"
sidebar_label: "xStudio"
description: "How to set up xStudio for AYON: add the xStudio addon to the production bundle and set the xStudio executable in the xStudio addon."
icon: xstudio
guide_for: xstudio
---

# Set up xStudio

To use xStudio with AYON:

1. [Add the xStudio addon to the production bundle](#add-the-xstudio-addon-to-the-production-bundle).
2. [Set the xStudio executable in the xStudio addon](#set-the-xstudio-executable-in-the-xstudio-addon). xStudio isn't in the Applications addon.

## Add the xStudio addon to the production bundle

The **xStudio** addon isn't in the Market yet. When its version is on the server, set it in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the xStudio executable in the xStudio addon

<SettingLocation uri="ayon+settings://xstudio/xstudio_path" scope="studio" />

Install xStudio on the workstations, and set the path of its executable for each platform. AYON uses the first path in the list that exists, see [xStudio paths](../../../reference/addons/xstudio/settings.md#xstudio-paths).

## Learn more

- [xStudio addon](../../../reference/addons/xstudio/index.md)
- [xStudio addon settings](../../../reference/addons/xstudio/settings.md)
