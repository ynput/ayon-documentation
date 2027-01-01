---
title: "Initialize the workfile in Nuke"
sidebar_label: "Initialize the workfile"
description: "How to set up a Nuke script for a shot with AYON: frame range, resolution and colorspace, building a script from a template, and making templates with placeholders."
icon: nuke
help_article: 4097838
---

# Initialize the workfile

A new script from AYON is ready for its shot. This page is for the other cases: the shot changed, or you don't want to start from nothing.

## Match the script to the shot

**AYON → Apply All Settings** sets the resolution, the frame range and the colors again. You can also apply them one by one.

![The frame range with its handles in the viewer](assets/nuke-07.webp)

In the viewer, the in and out points mark the shot, and the frames outside them are the handles.

If the values themselves are wrong, tell your supervisor. They're set on the shot, not in your script.

## Start from a template

Your studio may have a template for your task: a slap comp that loads the plate and the latest renders, already merged. Open an empty script and choose **AYON → Template Builder → Build Workfile from template**.

## How placeholders work

A template is an ordinary script with **placeholders** in it. A placeholder is a red node that stands in for something that comes later:

- a **load** placeholder is replaced by a product, for example the latest beauty.
- a **create** placeholder is replaced by a Write node that's ready to publish.

The new node takes over the connections of the placeholder, so wire it the way you'd wire the real one.

![A placeholder connected in the node graph](assets/workflow-tutorials-06.webp)

If a placeholder finds nothing to load, it's skipped, and stays in the script unless your studio has it removed.

## Make your own

1. Start with an empty script, and build the comp you'd like to begin with.
2. For each thing that should come in, choose **Template Builder → Create Place Holder** and fill in what to load or create.

   ![The placeholder options](assets/workflow-tutorials-04.webp)

3. Connect the placeholders.
4. Save the script, and ask your admin to add it to the Nuke settings.

Test it on a real shot. To change a placeholder later, select it and choose **Update Place Holder**.
