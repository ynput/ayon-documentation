---
title: Workflow editor
sidebar_label: Workflow editor
description: "The Workflow editor of the AYON Workflow addon: a browser editor that builds, runs and submits workflows, with the palette, canvas, inspector and output panels, dispatch graphs and their groups for farm submission, the File, Edit and Dispatch Graph menus, registered workflows, recent drafts, and the keyboard and mouse controls."
addon: workflow
addon_repo: ayon-workflow
addon_version: 0.4.7
addon_flags: [licensed, studio-only]
addon_private: true
verified: 2027-01-01
ui_purpose: "Builds workflows as node graphs, runs them on the local machine, submits them to a farm through dispatch graphs, and registers them on the AYON server for the event processor."
ui_location: "Workflow editor in the AYON tray menu, or the command ayon addon workflow editor; opens in the browser at http://127.0.0.1:8079"
ui_access: "Every user who runs the AYON launcher with the Workflow addon in the bundle"
sources:
  - https://github.com/ynput/ayon-workflow/tree/0.4.7/frontend/src
  - https://github.com/ynput/ayon-workflow/tree/0.4.7/client/ayon_workflow/web_editor
---

# Workflow editor

<PageInfo />

![The Workflow editor with a workflow named Render a Blender File on Farm: (1) the header with the File and Edit menus, the workflow name, the Completed status, the Deadline Dispatch menu and the Execute, Submit, Reset, Palette, Inspector, Output and Stop buttons; (2) the canvas with Context, ImageSequence, BlenderRender and Publish nodes in two groups; (3) the palette; (4) the inspector of Publish1; (5) the output panel with the logs of Publish1](assets/editor/workflow-editor.webp)

The Workflow editor of the [Workflow addon](index.md) builds workflows in the browser: nodes from the palette are connected on a canvas, set up in the inspector, and run on the local machine or submitted to a farm. A workflow is saved as a JSON file, and can be registered on the AYON server so that the [event processor](index.md#workfloweventprocessor) runs it when its trigger fires. The built-in nodes are described on [Workflow nodes](nodes.md).

## Layout

### Header

- **File** and **Edit** menus, see [File menu](#file-menu) and [Edit menu](#edit-menu).
- **Workflow name**: clicking it edits the name and description. Hovering it shows the file path, the number of nodes and edges, the active dispatch graph with its groups, and when the workflow was saved.
- **Status**: Idle, Running, Completed or Failed.
- **Dispatch Graph** menu, named after the active dispatch graph, see [Dispatch graphs](#dispatch-graphs).
- **Execute**: runs the workflow on the local machine, in the editor backend. It needs at least one node.
- **Submit**: submits the workflow to the farm through the active dispatch graph, see [Submitting to a farm](#submitting-to-a-farm). It needs an active dispatch graph with at least one group.
- **Reset**: clears the execution state and the messages of the graph.
- **Palette**, **Inspector** and **Output**: show or hide the panels. The **Output** button pulses when there is new output while the panel is hidden.
- **Stop**: closes the editor backend.

### Canvas

The canvas holds the nodes and their connections. A badge at the top left shows the workflow name, the number of nodes, edges, groups and selected items, and the status. The buttons at the bottom left zoom in and out, fit the view, and lay out the graph or the selected nodes. A minimap appears when nodes are outside the view. An empty canvas shows a short guide, which can be closed and opened again with **?**.

Connections are checked by type: a connection between an output and an input of different types is refused with a type mismatch message, and an input takes one connection unless it accepts several.

### Palette

The palette lists the nodes, sorted by name and grouped by first letter, with a search by name, family or description. Clicking a node adds it to the canvas; dragging it places it where it is dropped. The dispatch group types are in the same list. Nodes from other addons appear here too.

### Inspector

The inspector edits the selected node:

- **Header**: the node name with its type and version, for example `NoOp1 (NoOp 0.0.1)`.
- **Label**: the name shown on the canvas, with a color swatch for the node color.
- **Parameters**: the inputs of the node. A change is saved when the field loses focus or with <kbd>Enter</kbd>. Lists can be reordered by dragging. A connected input shows its connections instead of a field, numbered, each with a button to remove it.

New nodes are named after their type with a number, such as `Publish1`.

### Output

The output panel shows the logs of a run, for the whole graph (**Graph Details**) or for one node with its status and duration. Selecting a node on the canvas shows its logs. The logs can be searched and filtered by level: **DEBUG**, **INFO**, **WARNING** and **ERROR**. Errors and hints to fix them are shown at the top. During a run, node cards show their status: running, completed or failed.

## Dispatch graphs

<Columns widths="60 40">
<Column>

A dispatch graph splits a workflow into jobs for a farm. Each job is a group: a frame on the canvas around the nodes that run in it. A workflow can have several dispatch graphs, for example one per farm, and one of them is active. The nodes stay the same; switching the dispatch graph only changes which groups are shown.

The **Dispatch Graph** menu in the header switches between them, and has **New...**, **Rename...** and **Delete**. **New...** asks for a name and a dispatcher type:

- **GenericDispatchTask**: groups for no farm in particular, for running the slices from a script. **Submit** fails with it, since it has no farm manager.
- **DeadlineThinkbox**: Deadline jobs, with job name, priority, pool, group, limit groups, task failure detection, user name and comment. It needs the [Deadline addon](../deadline/index.md).
- **RoyalRender**: Royal Render jobs, with job name, priority, user name, required license and required plugin. It needs the [Royal Render addon](../royal-render/index.md).

</Column>
<Column>

![A dispatch graph with two groups: Render, around the Context1, BlenderRender1 and ImageSequence1 nodes, and Publish, around the Publish1 node; the inspector shows the Render group of type DeadlineThinkbox](assets/editor/dispatch-groups.webp)

</Column>
</Columns>

### Groups

A group is added like a node, from the palette, with <kbd>Tab</kbd>, or with <kbd>Ctrl</kbd>+<kbd>G</kbd>, which offers only the dispatcher types. The selected nodes become its members, and the frame wraps them. Nodes dropped into a frame join the group; <kbd>Ctrl</kbd>+drag pulls a node out of it. The inspector of a group sets its label and its job parameters, including the chunking of one node input, which splits a job into chunks of frames, see [Execution modes](index.md#execution-modes). A node can be in one group only, and trigger nodes can't be in a group; the nodes outside the groups run on the submitting machine before the jobs are sent.

### Submitting to a farm

**Submit** sends the active dispatch graph to the farm:

1. It asks for a shared backend directory. Without one, the [Dispatch directory](settings.md#dispatch-directory) of the settings is used.
2. It asks for a project name for a rootless submission, which is optional.
3. It submits the jobs, and shows the state of each node in the output panel as the jobs write their results to the backend directory.

:::caution The backend directory must be reachable from the farm
The farm machines read and write the dispatch data in the backend directory. It can be deleted when the jobs are done, unless they may be restarted.
:::

## Controls and interactions

### Opening the Workflow editor

- **Tray**: **Workflow editor** in the AYON [tray menu](../../pipeline/tray-and-launcher-window.md#tray-menu). The first start installs the editor's Python packages, with a progress dialog. Choosing the entry again while the editor runs only opens the browser again, and quitting the tray stops the editor.
- **Command line**: `ayon addon workflow editor`, with `--host` and `--port`, see [Command line](index.md#command-line). It opens the browser after a moment. The default address is `http://127.0.0.1:8079`; when that port is busy and no port is given, a free port is used.

The editor is a local backend on the machine of the user, with the page in the browser. File dialogs open on that machine.

:::caution Closing the browser tab doesn't stop the editor
The backend keeps running when the tab is closed. **Stop** in the header shuts it down, and marks running workflows as cancelled.
:::

### File menu

| Entry | What it does |
|---|---|
| **New** | Starts a new workflow with a name and description. |
| **Load...** | Opens a workflow JSON file. |
| **Save...** | Saves the workflow as a JSON file. It always asks for the file. |
| **Registered workflows** | **Register current workflow...** registers the workflow on the AYON server under a new name; the event processor then runs it when its trigger fires. Below it, the registered workflows can be loaded, or deleted with their **×**. |
| **Recent files** | The last ten workflows, with <kbd>Alt</kbd>+<kbd>0</kbd> to <kbd>Alt</kbd>+<kbd>9</kbd>. |

:::note Recent files are drafts in the browser
The editor saves the open workflow as a draft in the browser's storage half a second after each change, also before it is saved to a file. **Recent files** opens these drafts. The editor has no unsaved-changes warning: **New**, **Load...** and the recent files replace the open workflow at once, and the drafts are the way back.
:::

### Edit menu

**Undo**, **Redo** and **Clear History**. The history keeps 100 steps, and is cleared when another workflow is opened.

### Keyboard shortcuts

Shortcuts don't apply while typing in a field.

| Shortcut | What it does |
|---|---|
| <kbd>Tab</kbd> | Opens the quick create list of nodes, at the mouse position. <kbd>Tab</kbd>, <kbd>Shift</kbd>+<kbd>Tab</kbd> or the arrow keys move in the list, <kbd>Enter</kbd> creates, <kbd>Esc</kbd> closes. |
| <kbd>Ctrl</kbd>+<kbd>G</kbd> | Quick create of a group, around the selected nodes. |
| <kbd>F</kbd> | Fits the view to the graph. |
| <kbd>L</kbd> | Lays out the selected nodes, or the whole graph. |
| Hold <kbd>C</kbd> and drag | Cuts the connections the line crosses. |
| <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copies and pastes the selection as workflow JSON. |
| <kbd>Delete</kbd>, <kbd>Backspace</kbd> | Deletes the selected nodes, or the selected connections. |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo. |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>, <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Redo. |
| <kbd>Alt</kbd>+<kbd>0</kbd> to <kbd>Alt</kbd>+<kbd>9</kbd> | Opens a recent file; <kbd>Alt</kbd>+<kbd>0</kbd> is the most recent. |

On macOS, <kbd>Cmd</kbd> replaces <kbd>Ctrl</kbd>.

### Mouse

| Mouse | What it does |
|---|---|
| Drag on the empty canvas | Selects the nodes in the rectangle. |
| Middle or right drag | Pans the view. |
| <kbd>Shift</kbd>, <kbd>Ctrl</kbd> + click | Adds to the selection. |
| <kbd>Alt</kbd> + drag a node and shake it | Disconnects all connections of the node. |
| <kbd>Ctrl</kbd> + drag a node in a group | Takes the node out of the group. |

## Related

- [Workflow addon](index.md)
- [Workflow nodes](nodes.md)
- [Workflow addon settings](settings.md)
