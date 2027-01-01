---
title: "Publishing and loading in 3DEqualizer"
sidebar_label: "Publishing and loading"
description: "How to load plates into 3DEqualizer with AYON, and publish matchmove scripts for Maya and Nuke and lens distortion for Nuke."
icon: 3dequalizer
---

# Publishing and loading

A matchmove usually ends up in two places: the camera goes to 3D, and the lens distortion goes to comp. You publish both from the same project.

## Load a plate

Open **Load ...**, find the plate of your shot and load it. You get a new sequence camera with the image path and the frame range filled in.

If the plate is replaced later, **Manage ...** shows that yours is outdated and lets you switch to the new version. Your tracking stays where it is. Don't rename the camera, because AYON finds it by its name.

## Publish the camera

Say the shot is solved, and layout is waiting for the camera.

**Create the product.** Open the Publisher and create a **Match Move**.

**Choose what goes in.** Three choices matter most:

- **Which cameras:** the current one, all of them, only the sequence cameras or only the reference cameras.
- **The models:** turn them on if your 3D models or proxy geometry should go along.
- **For whom:** a script for Maya, for Nuke, or both.

**Publish.** AYON runs 3DEqualizer's own export scripts, so the options for units, overscan and point sets are the ones you already know.

The product stays in your project. After the next solve, you only publish again.

## Publish the lens distortion

Comp needs the distortion to put 3D back on the original plate. Create the **Lens Distortion** product and publish it: Nuke artists get a distortion node.

It's made from the **current camera**, so make the right one active before you publish.
