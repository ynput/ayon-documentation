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

Click the AYON icon in the tray, open the **Perforce** menu and sign in with your Perforce name and password. AYON creates your workspace when you first start Unreal.

## Start Unreal

Start it from the AYON launcher. Before it opens, you see the list of changelists.

![Choosing a changelist](assets/perforce/perforce-02.webp)

Pick the newest one to work with what everyone has, or an older one if the project is broken right now. Click **Sync to**, and wait until it's done.

## Submit or publish?

You'll do both:

- **Submit in Perforce** while you work, as often as you like. Only the people in the Unreal project see it.
- **Publish in AYON** when something is ready for others.

**Submit first, then publish.** If there are changes you haven't submitted, the publish stops. Click **Repair**, revert the files you don't want to keep, and submit the others with a message.

## Rendering on the farm

The farm renders the state of the project you've last submitted. AYON tells it which one that is, so you can keep working in the meantime.

## Learn more

- [Perforce addon](../../../reference/addons/perforce/index.md): what the addon does, in detail.
