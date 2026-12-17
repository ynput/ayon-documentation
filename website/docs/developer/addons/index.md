---
title: Addons
sidebar_label: Overview
description: "Developer guides for specific AYON addons: how to work with them in code and extend them, such as the Qt widget library of the core addon and its visual tests, custom ftrack actions, and scripting workflows, writing custom nodes and event-triggered workflows for the Workflow addon."
---

# Addons

This group has developer guides for specific addons. They explain how to work with an addon in code and what developers can do with it, with examples, such as writing custom nodes for the Workflow addon.

- **The generated reference** of an addon's Python code is linked from the [Addons API](../index.md#addons-api) cards on the Developer page.
- **What an addon does** and how to set it up is on its page in the [addons catalogue](../../addons/index.md).
- **Building an addon** of one's own is described in [Addon development](../addon-development/overview.md).

## Core

The [core addon](../../addons/essentials/core/index.md) is the base of the pipeline, and also has the Qt widget library of the AYON desktop tools.

- [UI library](core-ui.md): the AYON style, variants, the paginated table model and the components of `ayon_core.ui`.
- [UI tests](core-ui-testing.md): the visual regression tests of the components, and writing one for a new component.

## ftrack

The [ftrack addon](../../addons/third-party-trackers/ftrack/index.md) runs ftrack actions in the AYON tray and in its `processor` service.

- [Custom ftrack actions](ftrack-event-handlers.md): adding user and server actions from another addon.

## Workflow

The [Workflow addon](../../addons/automation/workflow/index.md) runs node-based workflows, in an application, in the launcher or on a render farm.

- [Scripting and custom nodes](workflow-scripting.md): writing and running workflows in Python, sending them to a render farm, and writing custom nodes.
- [Event-triggered workflows](workflow-events.md): starting workflows from server events and on a schedule, with the workflow event processor.
