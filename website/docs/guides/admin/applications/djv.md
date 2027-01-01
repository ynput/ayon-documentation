---
title: "Set up DJV"
sidebar_label: "DJV"
description: "How to set up DJV for AYON: add the DJV addon to the production bundle and set the DJV executable in the DJV addon."
icon: djv
guide_for: djv
---

# Set up DJV

To use DJV with AYON:

1. [Add the DJV addon to the production bundle](#add-the-djv-addon-to-the-production-bundle).
2. [Set the DJV executable in the DJV addon](#set-the-djv-executable-in-the-djv-addon). DJV isn't in the Applications addon.

## Add the DJV addon to the production bundle

Install the **DJV** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the DJV executable in the DJV addon

<SettingLocation uri="ayon+settings://djv/djv_path" scope="studio" />

Install DJV on the workstations, and set the path of its executable for each platform. AYON uses the first path in the list that exists, see [DJV paths](../../../reference/addons/djv/settings.md#djv-paths).

## Learn more

- [DJV addon](../../../reference/addons/djv/index.md)
- [DJV addon settings](../../../reference/addons/djv/settings.md)
