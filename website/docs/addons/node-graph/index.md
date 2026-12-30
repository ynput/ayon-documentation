---
title: Node Graph addon
icon: node-graph
sidebar_label: Overview
description: "The AYON Node Graph addon: the Node Graph tab it adds to projects, which draws the folder hierarchy and the entity links of a project as a node graph and creates and deletes links between entities."
addon: nodegraph
addon_repo: ayon-nodegraph
addon_category: production-tracking
addon_version: 0.3.0
addon_surfaces: [frontend]
addon_flags: [licensed]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-nodegraph/tree/0.3.0
---

# Node Graph addon

<AddonInfo />

The Node Graph addon adds a **Node Graph** tab to every project of the AYON web app, which draws the project as a graph of nodes: its structure around the selected folders, and the entity links between them. Links are created and deleted there by connecting nodes. Producers, supervisors and pipeline TDs use it to see and edit how the entities of a project are linked. The same links can also be edited without the addon, in the link columns of the Overview and Lists tables, see [Links manager](../../ayon/web-ui/links-manager.md).

## Requirements

- The link types to create, in the project anatomy, see [Link types](../../ayon/web-ui/project/anatomy.md#link-types): the addon creates links only of existing link types and adds no link types of its own. Every project has the link types `breakdown`, `template`, `generative` and `reference`; other types, such as links between tasks, have to be added to the anatomy first.

## Features

- **Hierarchy graph**: folders, products, tasks, versions, representations and workfiles around the selected folders, see [Modes](node-graph-tab.md#modes).
- **Links graph**: the entity links of the project, drawn in the color and line style of their link type, see [Modes](node-graph-tab.md#modes).
- **Creating and deleting links**: links made by connecting nodes, stored on the server, see [Managing links](node-graph-tab.md#managing-links).
- **Shared graphs**: a URL that restores the current graph, see [Sharing a graph](node-graph-tab.md#sharing-a-graph).

## Setting up

Install the addon from the [Market](../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).

## Frontend

- [Node Graph tab](node-graph-tab.md), in the project tab row: the node graph of the project, with the folder hierarchy on the left. Every user who can open the project sees the tab.

## Related

- [Links manager](../../ayon/web-ui/links-manager.md)
