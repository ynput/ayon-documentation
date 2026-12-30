---
title: "Layout in Maya"
sidebar_label: "Layout"
description: "How to build sets and layouts from published assets in Maya with AYON, load them again, and lay out several shots in one scene."
icon: maya
---

# Layout

A layout doesn't contain any geometry. It remembers which assets you used and where you put them, so it stays light, and every asset in it can still be updated.

## Build a set

Load your assets with **AYON → Load...**, and place them. Then select them all and create a **Layout** or a **Set Dress**. The two work the same, so follow what your studio uses.

Only assets that came in through the Loader count. A cube you made yourself has to be published as a model first.

When someone loads your layout, Maya brings in every asset at the right place.

## Lay out many shots at once

If you lay out a sequence in one scene, **Multi-shot Layout** saves you from doing the setup by hand. Choose it in **AYON → Create...**, and set:

- **Shot Parent Folder:** the sequence your shots are in.
- **Associated Task Name:** the task the layouts belong to, for example `layout`. Every shot needs to have it.
- **Group Loaded Assets:** keeps the assets of a layout together in a group when it's loaded.

AYON creates one layout for each shot, and sets up the Camera Sequencer with the right times. Fill each layout with the assets of its shot, and publish them all together.
