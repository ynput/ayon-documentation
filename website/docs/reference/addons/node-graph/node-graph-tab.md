---
title: Node Graph tab
sidebar_label: Node Graph tab
description: "The Node Graph tab that the Node Graph addon adds to AYON projects: the Hierarchy and Links modes, nodes, the side panel, the top bar and node tools, creating and deleting links and who may do it, sharing a graph, and the keyboard shortcuts."
addon: nodegraph
addon_repo: ayon-nodegraph
addon_version: 0.3.0
addon_flags: [licensed]
addon_private: true
verified: 2026-12-31
ui_purpose: "Draws the folder hierarchy and the entity links of a project as a node graph, and creates and deletes links between entities."
ui_location: "Project tab row > Node Graph"
ui_url: /projects/<project_name>/addon/nodegraph
ui_access: "Every user who can open the project"
sources:
  - https://github.com/ynput/ayon-nodegraph/tree/0.3.0/frontend/src
---

# Node Graph tab

<PageInfo />

<!-- screenshot: the Node Graph tab in Links mode, with the hierarchy sidebar, the side panel and a few linked nodes -->

The Node Graph tab draws the entities of a project as nodes, connected either by the hierarchy or by the entity links of the project, and creates and deletes links by connecting nodes. The folder hierarchy of the project is on the left, and the folders selected there are added to the graph as pinned nodes. The graph grows from there with the [node tools](#node-tools); deselecting a folder doesn't remove its node. The tab has no entry points in other pages of the web app. The same links can also be edited in the link columns of the Overview and Lists tables, see [Links manager](../../web-ui/links-manager.md).

## Graph

### Modes

| Mode | What the graph shows |
|---|---|
| **Hierarchy** | The nodes connected by the project structure. Folders have folders, products and tasks as children, products have versions, tasks have versions and workfiles, versions have representations. Edges are drawn parent to child. This is the default mode. |
| **Links** | The nodes connected by the entity links of the project instead of the hierarchy. Pinned nodes are in both modes. Each edge is drawn in the color and line style (solid or dashed) of its link type. |

### Nodes

| Node | Content |
|---|---|
| Entity node | Label of the entity with an icon taken from the project anatomy (folder type, task type) or from the product type. Selecting or hovering a node shows the names of its parent entities in a tooltip. |
| Leaf nodes | Representations and workfiles end the hierarchy and cannot be expanded. |
| Pinned node | A node that stays visible when the entity filters hide its type. A pin icon marks it. Folders added from the hierarchy and the nodes a graph is rebuilt around are pinned. |

### Side panel

| Panel | What it provides |
|---|---|
| Filters | One toggle per entity type: Folder, Product, Task, Version, Representation and Workfile. A hidden type disappears from the graph, except pinned nodes. |
| Tooltips | Controls the parent-name tooltips of nodes: **Always**, **Hover** (default) or **Off**. |
| Links | Lists the link types of the project with their color, line style and the entity types of both ends. |

The panel can be collapsed.

## Managing links

Links are stored in the AYON server, so they are the same links that the [links manager](../../web-ui/links-manager.md) shows. Only link types defined in the [project anatomy](../../web-ui/project/anatomy.md#link-types) can be used: task-to-task links, for example task dependencies, need a link type between tasks there.

| Action | Behavior |
|---|---|
| Create a link | Connecting the output handle of one node to the input handle of another creates a link if the project has a link type whose input and output types match the two entity types. Connecting nodes of several selected entities creates a link for each valid pair. Without a matching link type, nothing happens. |
| Choosing the link type | With a link type chosen in the top bar that fits the two entity types, that type is used. Otherwise a menu offers the matching link types. |
| Connecting in Hierarchy mode | The page switches to Links mode first, and the link type has to be chosen again. |
| Failed or duplicate link | A short error message appears at the target node. A link that already exists is not created twice. |
| Delete a link | The close button on a link edge deletes the link on the server. If the server rejects the deletion, the edge is restored and an error message is shown. |

:::note Who can create and delete links
The AYON server decides this, not the addon:

- **Creating a link**: any link type, unless an access group of the user limits the link types with the **Restrict entity links creation** permission, see [Permissions](../../web-ui/studio/permissions.md).
- **Deleting a link**: update access to at least one of the two linked entities.

Managers and admins can create and delete any link.
:::

## Controls and interactions

### Top bar

| Control | What it does |
|---|---|
| Mode switch | Switches between **Hierarchy** and **Links**, see [Modes](#modes). |
| Link type selector | The link type used for new links, see [Managing links](#managing-links). |
| **Share** | Shows a URL that restores the current graph, see [Sharing a graph](#sharing-a-graph). |

### Node tools

Selected nodes show a toolbar with four tools. Each tool also has a keyboard shortcut that acts on the node under the pointer or on the selection.

| Tool | Key | What it does |
|---|---|---|
| Upstream | `A` | Toggles the nodes that feed into the selected nodes (their inputs in the current mode). |
| Regraph | `S` | Rebuilds the Hierarchy and Links graphs around the selected nodes, with their parents, children and linked entities. |
| Pin | `W` | Pins or unpins the selected nodes. |
| Downstream | `D` | Toggles the nodes that the selected nodes feed into (their outputs in the current mode). |

Upstream, Downstream and Regraph are disabled for representations and workfiles. Pin is disabled for workfiles. A short message at the node reports a shortcut that is not available.

### Sharing a graph

**Share** (also `Shift+S`) opens a dialog with a URL of the current page that stores the graph state: pinned nodes, expanded upstream and downstream nodes and node positions, compressed into a `d` query parameter. Opening that URL restores the graph. Above 2000 characters the dialog warns that older browsers may not support the length, and above 8192 characters the URL cannot be copied.

### Keyboard shortcuts

| Key | Action |
|---|---|
| `A`, `S`, `D`, `W` | Upstream, Regraph, Downstream, Pin on the hovered or selected nodes |
| `Shift+Q` | Switch between Hierarchy and Links mode |
| `Shift+M` | Collapse or expand the side panel |
| `Shift+S` | Share |
| `Shift+I` | Cycle the tooltips setting |
| `Shift+F`, `Shift+P`, `Shift+T`, `Shift+V`, `Shift+R`, `Shift+W` | Toggle the Folder, Product, Task, Version, Representation and Workfile filter |

The canvas pans with the scroll wheel or with the middle and right mouse buttons, and a drag on empty canvas selects nodes.

## Related

- [Node Graph addon](index.md)
- [Links manager](../../web-ui/links-manager.md)
