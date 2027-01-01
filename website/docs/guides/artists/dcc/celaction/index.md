---
title: "Working with CelAction"
sidebar_label: "CelAction"
description: "How to work with AYON in CelAction2D: open your scene from the launcher, and publish and render it from CelAction's own submit dialog."
icon: celaction
guide_for: celaction
---

# Working with CelAction

**CelAction is different from the other apps: there's no AYON menu inside it.** AYON opens the right scene for you, and takes over when you submit it.

## Quick Start

:::warning Submitting doesn't work out of the box

The publish window that the submit command opens is no longer part of AYON. Unless your studio has added one of its own, submitting stops with the error **No Pyblish GUI found**, and nothing is published. Ask your admin, or see [Publishing](../../../../reference/addons/celaction/pipeline.md#publishing).

:::

Start CelAction from the AYON launcher, on the shot you want to animate. AYON remembers that task, and calls it your **context**. It opens the last version of your scene. If there isn't one yet, you get a new scene from a template, already saved with the right name.

Animate the way you always do, and save as usual.

When it's ready, use CelAction's own **submit** command. A publish window opens with your scene and its render already in the list. It isn't the Publisher of the other apps. Click **Publish**, and the farm renders your shot. What you publish is called a **product**, and each publish adds a new version of it.

:::tip Does AYON need a specific way of doing things?

Yes: always start from the launcher. That's when AYON prepares the submit command, so a scene you open with a double-click can't be published.

:::

## Walkthroughs

<Cards>
<Card icon="send" title="Submit your scene" href="/docs/guides/artists/dcc/celaction/publishing-and-loading">Publish the scene and send the render to the farm in one go.</Card>
</Cards>

## Learn more

- [CelAction addon](../../../../reference/addons/celaction/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/celaction/pipeline.md): every product, loader and publish check.
