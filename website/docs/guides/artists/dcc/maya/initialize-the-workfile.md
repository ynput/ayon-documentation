---
title: "Initialize the workfile in Maya"
sidebar_label: "Initialize the workfile"
description: "How to set up a Maya scene for a task with AYON: frame range, resolution and colorspace, and building the scene from a template with placeholders."
icon: maya
---

# Initialize the workfile

Before you start working, the scene has to fit the task. AYON can do most of it for you.

## Match the scene to the task

Under **AYON → Set workfile attributes**, you can set the frame range, the resolution, the colorspace and the render settings from your task. Use them when something has changed, or for a scene you brought in from somewhere else.

## Start from a template

Your studio may have prepared a template for your task, for example a lighting scene that already loads the animation, the set and the light rig. Open an empty scene and choose **AYON → Build Workfile (Templates) → Build from Template**.

If your studio uses the simpler version, it's called **Build Workfile (Legacy)**.

## Make your own

A template is an ordinary Maya scene with **placeholders** in it. A placeholder marks the spot where something should come in: *here goes the model of whatever asset I'm working on*.

1. Build the scene the way you'd like to start.
2. Choose **Build Workfile (Templates) → Create Placeholder** and say what it should load.
3. Move or parent the placeholder to where the product should end up.
4. Save the scene, and ask your admin to add it to the Maya settings.

Placeholders can also assign a look to what they've loaded, so a template can give you the model with its materials.

Test it on a real task. A placeholder that finds nothing to load is skipped.
