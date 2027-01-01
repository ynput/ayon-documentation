---
title: "Set up Node Graph"
sidebar_label: "Node Graph"
description: "How to set up the AYON Node Graph addon: the addon in the production bundle, and the link types that a project needs, for example to link tasks."
icon: node-graph
guide_for: node-graph
---

# Set up Node Graph

To see and edit the links of a project as a graph:

1. [Add the Node Graph addon to the production bundle](#add-the-node-graph-addon-to-the-production-bundle).
2. [Add link types for the Node Graph to the project](#add-link-types-for-the-node-graph-to-the-project), for example to link tasks.

## Add the Node Graph addon to the production bundle

Install the **Node Graph** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Add link types for the Node Graph to the project

The Node Graph creates links only of the link types in the anatomy of the project. Every project has `breakdown`, `template`, `generative` and `reference`. For others, such as links between two tasks, add a link type with these entity types in the anatomy of the project, see [Link types](../../../reference/web-ui/project/anatomy.md#link-types).

To have it in every new project, add it to the anatomy preset.

## Learn more

- [Node Graph addon](../../../reference/addons/node-graph/index.md)
- [Node Graph tab](../../../reference/addons/node-graph/node-graph-tab.md): the graph and managing links.
