---
title: Multi-shot workflow
description: "Working on several shots from one shot in one timeline: a publish instance for each shot, how it compares to editorial publishing, the context validators to turn off, and the multi-shot features of the Maya and Houdini addons."
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-maya/blob/develop/client/ayon_maya/plugins/create/create_multishot_layout.py
  - https://github.com/ynput/ayon-maya/blob/develop/client/ayon_maya/plugins/publish/validate_instance_in_context.py
  - https://github.com/ynput/ayon-houdini/blob/develop/client/ayon_houdini/plugins/publish/collect_usd_rop_layer_and_stage.py
  - https://github.com/ynput/ayon-houdini/blob/develop/client/ayon_houdini/plugins/publish/validate_instance_in_context.py
  - https://github.com/ynput/ayon-nuke/blob/develop/client/ayon_nuke/plugins/publish/validate_asset_context.py
  - https://github.com/ynput/ayon-aftereffects/blob/develop/client/ayon_aftereffects/plugins/publish/validate_instance_in_context.py
  - https://github.com/ynput/ayon-photoshop/blob/develop/client/ayon_photoshop/plugins/publish/validate_instance_context.py
---

# Multi-shot workflow

In a multi-shot workflow an artist works on several shots from one shot, often a hero shot, in one timeline: for example the layout or the lighting of a whole sequence in one workfile. The workfile holds a publish instance for each shot, so each shot gets its own products.

## Multi-shot and editorial publishing

It works like the edit task of [editorial publishing](editorial-publishing.md), where the products of many shots are published from one timeline. The difference is the hierarchy: editorial publishing creates the shot folders and their tasks from the cut, while a multi-shot workflow creates no folders or tasks. The shots and their tasks have to exist in AYON before publishing.

## How it works

- **One instance per shot**: each publish instance has its own folder and task, set in the context of the instance in the [Publisher](publisher.md), which highlights the folder and task that differ from the current ones. The workfile itself stays in the context of the shot it was opened in.
- **Context validators**: several hosts check that an instance belongs to the current context, with an optional validator such as **Instance in same Context** in Maya, Houdini, 3ds Max and Fusion, **Validate Folder context** in Nuke, **Validate Instance in Context** in After Effects or **Validate Instance Folder** in Photoshop. Turn it off in the Publisher for the instances of other shots.

## Host support

Some host addons have features made for multi-shot work:

| Host | Multi-shot support |
|---|---|
| [Maya](../addons/maya/pipeline.md#layout-and-set-dress) | The **Multi-shot Layout** creator makes a layout instance for each shot under a parent folder, ordered by their clip in and clip out, and sets up the shots in the Camera Sequencer. |
| [Houdini](../addons/houdini/pipeline.md#loader-hdas) | Two possible ways: a USD render ROP for each shot, each publishing to its shot, or Houdini's context options holding the shot, so that the AYON Load Shot node loads the USD of the shot the option is set to and a USD ROP publishes its stage with the context options set on the ROP. See the [Solaris example](https://community.ynput.io/t/multi-shot-workflow-solaris/2670) on the community forum. |

## Related

- [Editorial publishing](editorial-publishing.md)
- [Publisher](publisher.md)
- [OpenUSD](openusd.md)
