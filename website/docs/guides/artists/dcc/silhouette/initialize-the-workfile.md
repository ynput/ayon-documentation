---
title: "Initialize the workfile in Silhouette"
sidebar_label: "Initialize the workfile"
description: "How to set up a Silhouette project for a shot with AYON, use templates, and make your own with load placeholders."
icon: silhouette
---

# Initialize the workfile

Roto and paint shots tend to start the same way: plate in, a few nodes, output. That's a good job for a template.

## Match the project to the shot

**Set Frame Range** and **Set Resolution** in the **AYON** menu take both from your task.

## Make a template

Build the graph you'd like to start with. Then use **AYON → Template Builder** to add a **load placeholder** where the plate should come in, and connect it like the real source.

![The Template Builder menu](../assets/silhouette/silhouette-05.webp)

Save the project, and ask your admin to add it to the Silhouette settings. From then on, a new shot can start with the plate, the shapes and the trackers already loaded.

Two things to know:

- A placeholder can load **several plates**, but only the last one stays connected. Use one placeholder for each input that matters.
- **A create placeholder** adds the product, but doesn't connect its node to anything. It's easier to put a real product in the template instead. After building, select your products in the Publisher and set them to the right shot.
