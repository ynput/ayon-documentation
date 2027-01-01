---
title: "Set up Open RV"
sidebar_label: "Open RV"
description: "How to set up Open RV for AYON: add the Open RV addon to the production bundle, set the Open RV executable, choose the tasks that offer Open RV and check the network port of Open RV."
icon: open-rv
guide_for: open-rv
---

# Set up Open RV

To use Open RV with AYON:

1. [Add the Open RV addon to the production bundle](#add-the-open-rv-addon-to-the-production-bundle).
2. [Set the Open RV executable in the Applications addon](#set-the-open-rv-executable-in-the-applications-addon). There is no default path.
3. [Choose the tasks that offer Open RV](#choose-the-tasks-that-offer-open-rv) in the Applications Filters. By default, every task does.
4. [Check the network port of Open RV](#check-the-network-port-of-open-rv), if port 45124 is taken on the workstations.

## Add the Open RV addon to the production bundle

Install the **Open RV** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Open RV executable in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/openrv/variants" scope="studio" />

The [Open RV entry](../../../reference/addons/applications/settings.md#openrv) in the settings of the Applications addon has one variant, `1.0.0`. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. There is no default path: set the executable for each platform that the workstations use. `rvpkg` has to be next to it, as in the Open RV installation, since each launch installs the AYON menu with it. OpenUTV works in the same way: set its executable instead.

## Choose the tasks that offer Open RV

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Open RV variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Open RV. Without a matching profile, Open RV isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check the network port of Open RV

<SettingLocation uri="ayon+settings://openrv/network" scope="studio project" />

AYON and Open RV talk through port 45124 of the workstation. When another program uses it, change **Connection Port**, see [Network Settings](../../../reference/addons/open-rv/settings.md#network-settings).

## Learn more

- [Open RV addon](../../../reference/addons/open-rv/index.md): what it adds to Open RV.
- [Open RV addon settings](../../../reference/addons/open-rv/settings.md)
