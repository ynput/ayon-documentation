---
title: "Set up Royal Render"
sidebar_label: "Royal Render"
description: "How to set up Royal Render for AYON: the Royal Render addon and its switch, the RR_ROOT folders, the AYON files in RR_ROOT, and the AYON launcher and its variables on the render nodes."
icon: royal-render
guide_for: royal-render
---

# Set up Royal Render

To render on Royal Render from Maya and Nuke with AYON:

1. [Add the Royal Render addon to the production bundle](#add-the-royal-render-addon-to-the-production-bundle).
2. [Enable the Royal Render addon](#enable-the-royal-render-addon) in the studio settings. It's off by default.
3. [Set the RR_ROOT folders of Royal Render](#set-the-rr_root-folders-of-royal-render).
4. [Copy the AYON files into RR_ROOT](#copy-the-ayon-files-into-rr_root), and again when an addon update changes them.
5. [Prepare the Royal Render nodes](#prepare-the-royal-render-nodes): the AYON launcher and three environment variables.

## Add the Royal Render addon to the production bundle

Install the **Royal Render** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Enable the Royal Render addon

<SettingLocation uri="ayon+settings://royalrender/enabled" scope="studio" />

Turn on **Enabled** in the studio settings. The project settings show the switch too, but it has no effect there.

## Set the RR_ROOT folders of Royal Render

<SettingLocation uri="ayon+settings://royalrender/rr_paths" scope="studio" />

Set the folder of the Royal Render installation for each platform in the entry `default`. Projects use this entry unless they choose another one.

With more than one Royal Render, add an entry for each, and choose the ones of a project under [Selected Royal Render Paths](../../../reference/addons/royal-render/settings.md#selected-royal-render-paths), at `ayon+settings://royalrender/selected_rr_paths`. AYON uses the first one whose folder exists on the machine.

## Copy the AYON files into RR_ROOT

Copy the content of the folder `ayon_royalrender/rr_root` of the addon into `RR_ROOT`. On a workstation with AYON, the addon is in the addons folder of the launcher, on Windows:

```text
%LOCALAPPDATA%\Ynput\AYON\addons\royalrender_<version>\ayon_royalrender\rr_root
```

The files add AYON as a render application to Royal Render, see [Files for RR_ROOT](../../../reference/addons/royal-render/index.md#files-for-rr_root). They expect the launcher in its default folder; if yours is somewhere else, change the paths in `Ayon.cfg`, in `render_apps/_install_paths`. For Linux nodes, change `ayon_console` to `ayon` there too, since the launcher has `ayon_console` on Windows only.

Updating the addon in the bundle doesn't update these files. Copy them again when they have changed.

## Prepare the Royal Render nodes

The publish job registers the rendered frames in AYON from a render node. On every node:

1. Install the [AYON launcher](../set-up-ayon/workstations.md#set-up-render-nodes-for-ayon), and give the node access to the project storage.
2. Set these environment variables:

| Variable | Value |
|---|---|
| `AYON_EXECUTABLE` | The path of the AYON launcher on the node |
| `AYON_SERVER_URL` | The address of the AYON server |
| `AYON_API_KEY` | The key of a [service user](../service-users-and-secrets.md) |

## Learn more

- [Royal Render addon](../../../reference/addons/royal-render/index.md): what it submits, and the job options in the Publisher.
- [Royal Render addon settings](../../../reference/addons/royal-render/settings.md)
