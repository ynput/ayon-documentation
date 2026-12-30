---
title: "Rendering and review in Nuke"
sidebar_label: "Rendering and review"
description: "How to render and publish comps from Nuke with AYON: local, farm and existing frames, fixing only some frames, versions while rendering, and the review."
icon: nuke
---

# Rendering and review

The only real question is whether you want to look at the frames before everyone else does.

## Choose where it renders

![A chart that leads from two questions to the way to render and publish](assets/nuke-22.webp)

- **I want to check it first.** Render the Write node like any other, on your machine or on the farm. The node has a button that loads the result. When you're happy, publish with **Use existing frames**, and only the review still has to be made.
- **I trust it.** Publish with the **farm**, and rendering, review and publishing all happen there. You can go on to the next shot.
- **It's quick.** Publish with **local** rendering, and wait for it.

## Fix a few frames

If only some frames are wrong, there's no need to render them all. In the Publisher, enter them in **Frames to Fix**, for example `1005,1010-1015`. AYON renders those and takes the others from the last version.

![Frames to fix in the Publisher](assets/nuke-24.webp)

You normally get a new, complete version. Turn on **Rewrite Latest Version** if you'd rather repair the last one.

## One render at a time

While you work, your frames have no version number. They get one when they're published. That's handy, because you can render a part of the shot again over what's already there.

It also means that two renders of the same shot write to the same files. If you send two versions to the farm, for example with different grades, **wait for the first to be published** before you send the second.

## What happens to your review

With **Review** on, AYON makes the preview your supervisor will see. It loads your frames into Nuke, applies the viewer LUT, and makes the videos your studio needs, with burn-ins if they're set up.

It's made in the same place as the render: on your machine if you publish locally, or on the farm.
