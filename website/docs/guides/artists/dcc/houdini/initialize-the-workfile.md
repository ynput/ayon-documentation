---
title: "Initialize the workfile"
sidebar_label: "Initialize the workfile"
description: "How to set up a Houdini scene for a task with AYON: frame range and variables, starting from a template, placeholders that load, create or run scripts, and making your own template."
icon: houdini
---

# Initialize the workfile

Before you start working, the scene has to fit the task: the right frame range, the right variables, and whatever your department always begins with. AYON can do most of it for you.

## Match the scene to the task

A new scene opened from AYON already has the frame range and FPS of its task. Use the **AYON** menu when they change, or for a scene you brought in from somewhere else:

- **Set Frame Range** applies the frame range and FPS.
- **Update Houdini Vars** updates variables such as `$JOB`, and shows what changes.

### Move a scene to another task

Save it to the other task with **Work Files...**. AYON offers to reset the FPS and the frame range, and to move your publish instances along. Leave all three on if you want to continue the same work on the new task.

## Start from a template

A template is a hip file that's ready to work in. It can hold anything a scene can: networks, lights, cameras, render settings and ROPs. On top of that, it can load the products of your task, prepare what you're going to publish, and run your own scripts.

It's similar to a `456.py` script, except that you make it in Houdini, and it knows your task in AYON.

Choose **AYON → Template Builder → Build Workfile from template**. Your studio decides which template belongs to which task, and may build it for you when you open an empty scene.

The template is added to the scene you have open, so start with an empty one.

## How placeholders work

A placeholder is a node that marks the spot where something should come in. There are three kinds:

| Placeholder | What it does |
|---|---|
| **Houdini Load** | Loads products, for example the model or the camera. |
| **Houdini Create** | Adds a ROP that's ready to publish. |
| **Run Python Script** | Runs your own code while the scene is built. |

### How a placeholder is replaced

When you build, the loaded product takes the place of its **Houdini Load** placeholder: the same network, the same position, and the same connections. So wire the placeholder the way you want the real node to be wired.

Two cases work a little differently:

- **In SOPs,** an **Object Merge** takes the place of the placeholder and points to the loaded product.
- **Into a Merge,** the product is added as a new input. A placeholder that loads five assets gives you five inputs.

:::caution More than one product?

If a placeholder can load several products, connect it to a **Merge**. Any other input holds only one node, so only the last product stays connected.

:::

After that, the placeholder is removed, or kept if your studio's settings say so. A **Houdini Create** placeholder adds its ROP to `/out` and doesn't pass on any connections.

## Make your own

1. Build the scene the way you'd like to start: networks, lights, render settings.
2. Choose **Template Builder → Create Placeholder...** and pick **Houdini Load**.
3. Choose what to load: the product type, for example `model`, and the loader to use.
4. Wire the placeholder [like the node that will replace it](#how-a-placeholder-is-replaced).
5. Add a **Houdini Create** placeholder for each thing you always publish.
6. Save the file, and ask your admin to add it to the Houdini settings.

Test it on a real task with **Build Workfile from template**. A placeholder that finds nothing to load is skipped.

## Load the right things

**Folder Builder Type** decides where a placeholder looks, and it's the option that makes a template useful for more than one task:

- **Current folder** for work on an asset: look development loads the model of the same asset.
- **Linked folders** for shots: every asset that's linked to the shot is loaded, so one template works for all shots.
- **All folders** with a **Folder filter**, for things that every scene needs, such as a light rig.

If the order matters, give the placeholders an **Order**. Lower numbers go first.

## Update a scene

When more products have been published, choose **Update Workfile from template** to run the placeholders again. This works when your studio keeps the placeholders in the scene. For newer versions of what's already loaded, use **Manage...** as usual.

## Learn more

- [Templated workfile builder](../../../../reference/pipeline/template-builder.md): every option, and the settings for admins
