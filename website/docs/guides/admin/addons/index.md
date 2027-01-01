---
title: "Set up an addon"
sidebar_label: "Overview"
description: "How to set up an AYON addon: install it from the Market, set its version in the bundle, change its settings, store its passwords as secrets and start its services, with links to the guide of each addon."
---

# Set up an addon

Each addon has a guide of its own:

[ArchivalTool](archival-tool.md) · [AWS Deadline Cloud](deadline-cloud.md) · [Batch Delivery](batch-delivery.md) · [Batch Ingest](batch-ingest.md) · [Clockify](clockify.md) · [Deadline](deadline.md) · [HiBob](hibob.md) · [MCP server](mcp-server.md) · [Node Graph](node-graph.md) · [Perforce](perforce.md) · [Planner](planner.md) · [Power Pack](power-pack.md) · [Premium burnins](premium-burnins.md) · [Reports](reports.md) · [Review](review.md) · [Royal Render](royal-render.md) · [Site Sync](site-sync.md) · [Slack](slack.md) · [Slate Editor](slate-editor.md) · [SyncSketch](syncsketch.md) · [Timers Manager](timers-manager.md) · [Tray Publisher](traypublisher.md) · [USD resolver](usd-resolver.md) · [Web Publisher](web-publisher.md) · [Workflow Editor](workflow.md) · [Ynput Cloud](ynput-cloud.md)

[Trackers](../trackers/ftrack.md), [sign-in](../sign-in/single-sign-on.md) and [applications](../applications/index.md) have their own sections. **Core**, **3rd party binaries** and **OCIO configs** come with every pipeline release and work without more steps.

The steps are the same for all of them:

1. [Install the addon and set its version in the bundle](#install-the-addon-and-set-its-version-in-the-bundle).
2. [Change the settings of the addon](#change-the-settings-of-the-addon).
3. [Start the services of the addon](#start-the-services-of-the-addon), if it has any.

## Install the addon and set its version in the bundle

Install the addon from the **Market**. An addon that runs on the server only can be set directly in the production bundle. The others need a new bundle, which is tested first. See [Install and update addons](../install-and-update-addons.md).

An addon that needs a subscription also needs the server to be [connected to Ynput Cloud](ynput-cloud.md).

## Change the settings of the addon

The settings are in the studio settings, under the name of the addon. Most can be overridden per project. How that works is in [Change the settings](../change-the-settings.md).

Passwords, tokens and keys don't belong in the settings. Store them as [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings), and choose the secret in the setting.

## Start the services of the addon

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create the services of the addon, with the addon version of the production bundle. An addon that isn't offered there has none. Services run on an [AYON Service Host](../set-up-ayon/service-host.md).

After an update of the addon, create its services again with the new version.

## Learn more

- [Addons](../../../reference/addons/index.md): what every addon does, and its settings.
