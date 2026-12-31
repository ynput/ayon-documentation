---
title: "Set up the Workflow Editor"
sidebar_label: "Workflow Editor"
description: "How to set up the AYON Workflow addon: the addon, the applications that its nodes start, the folder for farm jobs, workflows as actions in the web app, and the event processor for workflows that start on an event or a schedule."
icon: workflow
guide_for: workflow
---

# Set up the Workflow Editor

To let people build and run workflows in AYON:

1. [Add the Workflow addon to the production bundle](#add-the-workflow-addon-to-the-production-bundle).
2. [Set up Blender and Nuke for the Workflow nodes](#set-up-blender-and-nuke-for-the-workflow-nodes), if your workflows render.
3. [Set the folder for Workflow farm jobs](#set-the-folder-for-workflow-farm-jobs), if they run on the farm.
4. [Start workflows from the AYON web app](#start-workflows-from-the-ayon-web-app), as actions on folders and versions.
5. [Start workflows on an event or a schedule](#start-workflows-on-an-event-or-a-schedule), with the event processor.

## Add the Workflow addon to the production bundle

Install the **Workflow** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md). People then open **Workflow Editor** from the tray menu of the AYON launcher. The guide for them is [Your first workflows](../../artists/addons/workflow.md).

## Set up Blender and Nuke for the Workflow nodes

The render nodes start the versions that are set in the Applications addon, see [Set up Blender](../applications/blender.md) and [Set up Nuke](../applications/nuke.md).

## Set the folder for Workflow farm jobs

<SettingLocation uri="ayon+settings://workflow/dispatch_directory" scope="studio project" />

A workflow can be sent to [Deadline](deadline.md) or [Royal Render](royal-render.md). The render nodes read it from a folder, so set **Root directory (path)** to one on the shared storage, for each platform. The default is a temporary folder of the workstation, which render nodes can't reach. See [Dispatch directory](../../../reference/addons/workflow/settings.md#dispatch-directory).

## Start workflows from the AYON web app

<SettingLocation uri="ayon+settings://workflow/simple_actions" scope="studio project" />

Register the workflow in the Workflow Editor first, with **File > Registered Workflows > Register Current Workflow...**. It has to have the node `OnActionFromFolder` or `OnActionFromVersion`. Then add it under **From Folder** or **From Version**, with a label, and turn on **Enabled**.

- **Execute Locally** on: it runs on the workstation of the person, through the AYON launcher. Rendering and publishing need this.
- **Execute Locally** off: the event processor runs it.

## Start workflows on an event or a schedule

A registered workflow can also start on an AYON event, such as a new version, or at a fixed time. The event processor watches for them. Run **one**:

- **As a service**, on an [AYON Service Host](../set-up-ayon/service-host.md): for small steps. It can't render or publish.
- **On a workstation with the AYON launcher**: for all workflows, also the ones that render, publish or use the farm.

How to start each is in [WorkflowEventProcessor](../../../reference/addons/workflow/index.md#workfloweventprocessor).

## Learn more

- [Workflow addon](../../../reference/addons/workflow/index.md)
- [Workflow addon settings](../../../reference/addons/workflow/settings.md)
