---
title: "Publishing and loading in Mocha Pro"
sidebar_label: "Publishing and loading"
description: "How to load clips into Mocha Pro with AYON, and publish tracking data and shapes in several export formats."
icon: mocha-pro
---

# Publishing and loading

One Mocha project can feed several applications. You choose the export formats once, and AYON publishes them all together.

## Load a clip

The Loader gives you two choices:

- **Load Trackable Clip** is for the footage you're tracking. A project has only one, so loading another clip replaces it. That's also how you switch to a new version of the plate.
- **Load Clip** is for everything else, such as a clean plate or an insert.

## Publish tracks

**Create the product.** Open the Publisher and create **Track points**.

**Choose the layers.** Use the selected layers, or all of them.

**Choose the exporters.** They're the same ones as in Mocha's own export window. Pick as many as you need, for example one for Nuke and one for After Effects. They all go into the same version.

**Publish.** The product stays in your project, with its exporters. After the next change, you only publish again.

## Publish shapes

Shapes work exactly like tracks. Create the shape product, choose the layers and the exporters, and publish.

:::tip AYON windows feel slow?

Mocha gives scripts little time to run. On Windows, your admin can speed it up with the `Python.VentilateInterval_msec` value in Mocha's registry settings: `30` instead of the default `300`.

:::
