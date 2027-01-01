---
title: "Publishing and loading in Nuke"
sidebar_label: "Publishing and loading"
description: "How to load, update and publish in Nuke with AYON: plates and renders, comps and precomps, common publish errors, and moving a script to another project."
icon: nuke
---

# Publishing and loading

A comp is mostly about keeping up: lighting renders again, the plate gets a new grade, and your script has to follow.

## Load plates and renders

Open **AYON → Load...**, right-click what you need and choose **Load Clip**. Cameras, geometry and other Nuke scripts are loaded in the same way.

![Loading a plate](assets/nuke-26.webp)

## Keep them up to date

When you open a script, AYON checks everything you've loaded and colors the nodes: **green** is up to date, **orange** has a newer version.

![An up-to-date and an outdated Read node](assets/nuke-28.webp)

Open **AYON → Manage...** to update them, or to go back to an older version if the new one broke something.

## Publish your comp

**Create the product.** Select the last node of your comp and create a **Render (write)**.

![The AYON Write node](assets/nuke-14.webp)

**Choose what happens.** In the Publisher, you decide if the frames are rendered now, on the farm, or have already been rendered. [Rendering and review](rendering-and-review.md) helps you choose.

**Publish.** Write a note for your supervisor, and click **Publish**. AYON publishes the frames, makes the review and saves your script as the next version.

## Publish a precomp

Is part of your script slow, but finished? Create a **Prerender** at that point. It works like the render, but it's meant for you and the others on the shot, not for final. Load it back in, and your script is fast again.

## When a check stops you

- **Something you've loaded is outdated.** Update it in **AYON → Manage...**, or switch the check off for this publish if you're using the old version on purpose.
- **This version already exists.** Save your script as a new version with **AYON → Work Files...**. If that isn't it, look for a Write node that came along when you copied nodes from another shot, and delete it.
- **An FBX camera didn't load.** It can happen when there's Alembic in the same script. Reload the file in the camera node, and check that its node name is set to the camera.

## Take your script to another project

**AYON → Push to Project** copies your script and the files of its Read nodes to another project, for example to a library. You choose the project, the folder and the task, and AYON tells you where it ended up. In the copy, what you loaded is no longer connected to AYON, and other files, such as geometry and cameras, still point to the old project.
