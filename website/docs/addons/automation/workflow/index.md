---
title: Workflow addon
icon: workflow
sidebar_label: Overview
description: "The AYON Workflow addon: node-based automation with a browser editor, local, farm and event-triggered execution, simple actions in the AYON web app, the WorkflowEventProcessor service, registered workflows on the server with their endpoints and events, the command line, and the demo workflows and scripts that ship with it."
addon: workflow
addon_repo: ayon-workflow
addon_version: 0.4.7
addon_surfaces: [frontend, pipeline, services, server, settings]
addon_compatible: {core: ">=1.7.0", deadline: ">=0.5.2", royalrender: ">=0.4.0"}
addon_flags: [licensed, studio-only]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-workflow/tree/0.4.7
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Workflow addon

<AddonInfo />

The Workflow addon is a node-based automation framework for AYON, for pipeline TDs who automate rendering, publishing and production tasks. A workflow is a graph of nodes, each node performing one task such as resolving a context, rendering in Blender or Nuke, or publishing a version; it is edited in a browser editor, stored as a JSON file, and executed on a workstation, split into jobs for a render farm, or started by a schedule, an AYON event or an action in the AYON web app.

In the Workflow addon pages, a workflow always means such a graph, also called a workflow graph; the [pipeline workflows](../../../pipeline/index.md#workflows), such as the templated workfile builder or editorial publishing, are a different thing.

:::info Initial development
The Workflow addon is in initial development: backwards incompatible changes are marked by minor version bumps.
:::

## Requirements

- A subscription that includes the addon, linked to the server on [Ynput Cloud](../../../ynput-cloud/index.md).
- The [Applications addon](../../essentials/applications/index.md), for the nodes that start Blender and Nuke.
- A farm manager addon, [Deadline](../../farm-managers/deadline/index.md) or RoyalRender, for farm submission.

## Features

- **Workflow editor**: a browser editor started from the tray or the command line, see [Workflow editor](#workflow-editor).
- **Nodes**: built-in nodes for context, flow control, event triggers, applications and publishing, see [Workflow nodes](nodes.md).
- **Execution modes**: in memory, from a backend directory, on a farm, or from an event, see [Execution modes](#execution-modes).
- **Simple actions**: registered workflows as actions on folders and versions in the web app, see [Frontend](#frontend).
- **Event processor**: workflows started by AYON events and cron schedules, see [`WorkflowEventProcessor`](#workfloweventprocessor).
- **Registered workflows**: workflow files stored on the server, see [Registered workflows](#registered-workflows).
- **Demo workflows**: trigger templates and Python examples, see [Demo workflows](#demo-workflows).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Set up Blender and Nuke in the [Applications addon](../../essentials/applications/settings.md#applications-definitions) when workflows use the application nodes, and a farm manager addon for farm submission.
3. For dispatched workflows, set a [dispatch directory](settings.md#dispatch-directory) that the dispatching machine and the farm machines can reach.
4. Start one event processor, in Light Server Mode (the `WorkflowEventProcessor` service) or in Full Pipeline Mode (from a workstation), see [`WorkflowEventProcessor`](#workfloweventprocessor).
5. Register workflows from the editor, and expose them as [simple actions](settings.md#simple-actions) where needed.

## Frontend

- **Simple actions**: a registered workflow that starts with an `OnActionFromFolder` or `OnActionFromVersion` node can be exposed in the actions menu of folders or versions in the web app. Each exposed workflow is configured in the [Simple actions settings](settings.md#simple-actions) and appears under the category `workflow` with the configured label, and can be run on several selected entities. When **Execute Locally** is on, the action starts `ayon addon workflow process-event` for the generated event on the user's machine, through the AYON launcher; otherwise the server emits an event and the event processor runs the workflow (see [Events](#events)).

## Pipeline

### Workflow editor

The [Workflow editor](workflow-editor.md) builds workflows in the browser, runs them, submits them to a farm through dispatch graphs, and registers them on the server. It is opened from **Workflow editor** in the AYON [tray menu](../../../pipeline/tray-and-launcher-window.md#tray-menu), or with `ayon addon workflow editor`. The editor palette lists the built-in nodes, described on [Workflow nodes](nodes.md); any addon can register more.

### Execution modes

| Mode | Description |
|---|---|
| In memory | The whole workflow runs in one process on the machine that starts it (`execute`). |
| From backend | A workflow is split by a dispatch graph into slices. The slices run as separate jobs that share a backend directory (`execute-slice-flow`). |
| Farm submission | The dispatch graph is submitted to a farm (`submit`). Supported managers in the dispatch nodes are Deadline Thinkbox and RoyalRender. |
| From event | An event, cron tick or simple action starts a registered workflow (`process-event` or the event processor). |

The execution engine is based on TaskFlow. The engine provides revert handling for failed workflows: when a node fails, the nodes that already ran undo their work where they support it, for example `SetStatus` restores the previous status. The run log is made of the log messages of the nodes, including the output of the applications that the application nodes start.

A saved workflow records the version of each node. It runs with the installed node of the same version or a newer compatible one: the same major version, or below 1.0 the same minor version. With an incompatible node version the run fails with an error naming the node. The backend directory used for dispatch is set in the [Dispatch directory settings](settings.md#dispatch-directory).

### Command line

The Workflow addon adds these commands to `ayon addon workflow`:

| Command | Purpose |
|---|---|
| `execute` | Runs a workflow file in memory. Options: `--workflow-path` (required), `--inputs-path`, `--project`. |
| `execute-slice-flow` | Runs one slice of a dispatched workflow. Options: `--graph-path`, `--backend-dir`, `--slice-flow-id`, `--full-flow-id` (all required), `--project`. |
| `submit` | Submits a workflow to a farm. Options: `--workflow-path` (required), `--backend-dir`, `--dispatch-graph-name`, `--inputs-path`, `--project`. |
| `process-event` | Processes one event with the registered workflows. Option: `--event-id` (required). |
| `editor` | Starts the web editor backend. Options: `--host`, `--port`. |
| `event-processor` | Starts the event processor. Option: `--token`. |

### Demo workflows

The demos come with the nodes repository and are installed with the addon, in `ayon_workflow/plugins/demo/` inside the addon folder of the AYON launcher (for example `%LOCALAPPDATA%\Ynput\AYON\addons\workflow_0.4.7\` on Windows). They are also in the [ayon-workflow-nodes](https://github.com/ynput/ayon-workflow-nodes/tree/develop/demo) repository.

The files in `demo/workflow_from_events/` are trigger templates: they show how a registered workflow is started, one per trigger. Apart from the watchers demo, which is a complete automation, the work they do is a placeholder: a `NoOp` job sent to Deadline, to be replaced with real nodes. All except the watchers demo need a working Deadline setup to show a result.

| Demo | Trigger node | What it shows |
|---|---|---|
| `on_task_assignees_changed_watch_parent_folder.json` | `OnTaskAssigneesChanged` | A complete automation: adds the new assignees of a task as watchers of its parent folder (`GetParentContext`, `SetEntityWatchers`). Runs without a farm. |
| `trigger_from_version_created_event.json` | `OnVersionCreated` | Continuing only for versions of one project (`Demo`), checked with an `If` node. A DCC publish, the Tray Publisher and an upload in the web app all start it. |
| `trigger_from_cron.json` | `OnSchedule` | A scheduled run, every minute (`*/1 * * * *`); the result shows in the Deadline Monitor. |
| `trigger_from_simple_action_folder.json` | `OnActionFromFolder` | A folder action, set up below to run on the user's machine. |
| `trigger_from_simple_action_version.json` | `OnActionFromVersion` | A version action, set up below to run on the event processor. |

To try a trigger template:

1. In the editor, open it with **File > Load...**.
2. Register it with **File > Registered Workflows > Register Current Workflow...** and give it a name. From then on the event processor runs it when its trigger fires.
3. For the action demos, add an entry in the [Simple actions settings](settings.md#simple-actions): a label, the registered workflow, and **Execute Locally** on for the folder demo and off for the version demo. Entries are disabled when added, so enable the entry. The action then appears in the actions menu of folders or versions.

The Python scripts in `demo/` are examples for developers rather than editor graphs. Each one builds a workflow in code and runs it, started with `ayon run <script>`:

| Script | What it shows |
|---|---|
| `example.py` | Creating, connecting, editing and deleting nodes from Python, saving and loading the workflow, and running it in memory and through the command line. |
| `demo_publish_render.py` | A Blender render and a Nuke render, followed by publishing the results as versions. Needs a folder with a `Generic` task, and Blender and Nuke set up in the Applications addon. |
| `example_workflow_deadlinethinkbox.py`, `example_workflow_royalrender.py` | The same Blender and Nuke work dispatched to Deadline or Royal Render, each application in its own job, so it uses its own pool or license. |
| `example_workflow.py`, `example_workflow_split.py` | Running a workflow from a backend directory, as one dispatch graph or several. |
| `example_workflow_chunk.py` | Splitting an image sequence into frame chunks that run as separate jobs. |
| `example_revert.py` | What the nodes that already ran undo when a later node fails. |

## Services

### `WorkflowEventProcessor`

The event processor runs the registered workflows whose trigger fires. It scans the registered workflows periodically, so new workflows are found without a restart. Its triggers:

| Trigger | Node | Source |
|---|---|---|
| Version created | `OnVersionCreated` | Event `entity.version.created` |
| Task assignees changed | `OnTaskAssigneesChanged` | Event `entity.task.assignees_changed` |
| Simple action | `OnActionFromFolder`, `OnActionFromVersion` | Event `workflow.from_simple_action.remote` (the `.local` variant is handled on the user's machine) |
| Schedule | `OnSchedule` | Cron expression |

The event processor can run in two ways, and only one should run at a time:

**Light Server Mode**: the AYON service `WorkflowEventProcessor`, started on the [Services](../../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **Workflow** and service **WorkflowEventProcessor**. It runs workflows in memory next to the server; the nodes `NukeRender`, `BlenderRender`, `BlenderWorkfile`, `Publish` and `Representation` are not available there.

:::note Credentials for the service
The service image needs credentials to be pulled. Reach out to Ynput to get them before spawning the service.
:::

**Full Pipeline Mode**: the event processor started on a machine with the [AYON launcher](../../../pipeline/launcher-command-line.md) installed, from the folder of the launcher. It supports all nodes and farm submission. The launcher never starts it by itself: start it by hand, or set it up as a system service of the machine, such as a Windows service or a systemd unit, so it starts with the machine and keeps running. Run it with a service API key as the token:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
ayon_console.exe addon workflow event-processor --token <key>
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
ayon addon workflow event-processor --token <key>
```

</TabItem>
</Tabs>

## Server

### Registered workflows

Registered workflows are workflow JSON files stored on the server in `/storage/addons/workflow/registered_workflows`. The editor registers them, the event processor runs them, and the [Simple actions settings](settings.md#simple-actions) offer the registered workflows that contain the matching trigger node.

### Endpoints

Under `/api/addons/workflow/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /registered_workflows` | Lists the names of the registered workflows. |
| `GET /registered_workflows/{name}` | Returns a registered workflow. |
| `POST /upload` | Registers a workflow file. |
| `DELETE /registered_workflows/{name}` | Deletes a registered workflow. |

The endpoints need a signed-in user or a service; registering and deleting need a manager, an administrator or a service.

### Events

| Event | When | Used by |
|---|---|---|
| `workflow.from_simple_action.local` | A simple action with **Execute Locally** on is started. | `ayon addon workflow process-event` on the user's machine, which the action starts through the AYON launcher. |
| `workflow.from_simple_action.remote` | A simple action with **Execute Locally** off is started. | The event processor, which runs the workflow. |

## Settings

<SettingLocation uri="ayon+settings://workflow" scope="studio project" />

The Workflow settings hold the dispatch directory and the simple actions that expose registered workflows in the web app. The simple actions are read from the project settings when the action is started in a project, and from the studio settings otherwise. See the [settings page](settings.md).

## Related

- [Workflow nodes](nodes.md)
- [Automations](../../../pipeline/automations.md)
- [Addon services](../../../ayon/how-ayon-works/services.md)
