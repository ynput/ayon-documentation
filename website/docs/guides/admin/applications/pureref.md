---
title: "Set up PureRef"
sidebar_label: "PureRef"
description: "How to set up PureRef for AYON: add the PureRef addon to the production bundle, set the PureRef executable and choose the tasks that offer PureRef."
icon: pureref
guide_for: pureref
---

# Set up PureRef

To use PureRef with AYON:

1. [Add the PureRef addon to the production bundle](#add-the-pureref-addon-to-the-production-bundle).
2. [Set the PureRef executable in the Applications addon](#set-the-pureref-executable-in-the-applications-addon).
3. [Choose the tasks that offer PureRef](#choose-the-tasks-that-offer-pureref) in the Applications Filters. By default, every task does.

## Add the PureRef addon to the production bundle

Install the **PureRef** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the PureRef executable in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/pureref/variants" scope="studio" />

The [PureRef entry](../../../reference/addons/applications/settings.md#pureref) in the settings of the Applications addon has one variant, `2.1.3`. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The default is:

```text title="Executables > Windows"
C:\Program Files\PureRef\PureRef.exe
```

Check that this path exists on the workstations, and change it if yours is different.

## Choose the tasks that offer PureRef

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the PureRef variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use PureRef. Without a matching profile, PureRef isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Learn more

- [PureRef addon](../../../reference/addons/pureref/index.md): what it adds to PureRef.
- [PureRef addon settings](../../../reference/addons/pureref/settings.md)
