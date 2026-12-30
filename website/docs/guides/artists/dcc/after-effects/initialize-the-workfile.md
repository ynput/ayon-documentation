---
title: "Initialize the workfile in After Effects"
sidebar_label: "Initialize the workfile"
description: "How to use and make After Effects templates with AYON: placeholders that load footage and create compositions that are ready to publish."
icon: after-effects
---

# Initialize the workfile

If you make the same kind of composition for every shot, build it once and let AYON fill it in.

## Start from a template

Open an empty project and click **Build Workfile from template** in the AYON panel. Your studio decides which template belongs to your task.

## How a template works

A template is a normal project with two kinds of **placeholders**:

- A **load placeholder** stands in for footage. It says, for example: *the image called `imageMain` of the asset I'm working on*.
- A **create placeholder** is a composition that will be published. When the template is built, it becomes a real render product.

Put them together, and you have a title card that fills itself in: a create placeholder composition, with your logo and guides, and a load placeholder as one of its layers.

![A template with both placeholders](../assets/after-effects/after-effects-13.webp)

When you build it, the image takes the place of the placeholder layer. Everything else stays where you put it.

![The same project after building it](../assets/after-effects/after-effects-14.webp)

## Make your own

1. Click **Create placeholder** in the AYON panel, choose **create**, and name the product.

   ![The options of a create placeholder](../assets/after-effects/after-effects-12.webp)

2. Create a **load** placeholder, and choose what it should load. Add it to your composition as a layer.

   ![The options of a load placeholder](../assets/after-effects/after-effects-11.webp)

3. Add everything that stays the same: guides, text, logos.
4. Save the project, and ask your admin to add it to the After Effects settings.

One template works for every asset or shot, because the placeholders always look at the task you're on.
