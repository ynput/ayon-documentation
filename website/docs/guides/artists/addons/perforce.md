---
title: "Working with Perforce in Unreal"
sidebar_label: "Perforce"
description: "How to use Perforce and AYON together in Unreal Engine: get the right state of the project, submit changes, and publish."
icon: perforce
help_article: 4584821
guide_for: perforce
---

# Working with Perforce in Unreal

Perforce and AYON don't compete. **Perforce keeps the Unreal project**, with every change anyone makes. **AYON shares the results**, such as an asset or a render, with the rest of the studio.

## Once on each computer

You need a Perforce workspace, and a first sync with P4V. Then enter your username, your password and the path of your workspace in AYON's site settings.

## Start Unreal

Start it from the AYON launcher. Before it opens, you see the list of changelists.

![Choosing a changelist](assets/perforce/perforce-02.webp)

Pick the newest one to work with what everyone has, or an older one if the project is broken right now. Click **Sync to**, and wait until it's done.

## Submit or publish?

You'll do both:

- **Submit in Perforce** while you work, as often as you like. Only the people in the Unreal project see it.
- **Publish in AYON** when something is ready for others.

When you publish, AYON **first submits everything you haven't submitted yet**. So before you click, make sure there's nothing half-finished in your project.

## Rendering on the farm

Your publish also contains a small product called `changelist_metadata`. It tells the farm which state of the project to render. Leave it on. Otherwise, the farm renders whatever happens to be on that machine.

## Learn more

- [Perforce addon](../../../reference/addons/perforce/index.md): what the addon adds and how it is set up.
