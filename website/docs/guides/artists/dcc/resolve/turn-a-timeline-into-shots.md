---
title: "Turn a timeline into shots in DaVinci Resolve"
sidebar_label: "Turn a timeline into shots"
description: "How to create shots and plates from a DaVinci Resolve timeline with AYON: clip colors, shot naming, previews and several plates per shot."
icon: resolve
---

import EditorialIdea from "../../../../_shared/guide-editorial-idea.md";

# Turn a timeline into shots

<EditorialIdea />

## Prepare the timeline

Let's do it with three shots on two tracks: `main` with the plates, and `review` with the offline edit.

**Name the tracks** after what's on them. Common names are `main`, `bg`, `fg01` and `review`. They end up in your product names, so keep them short, and always have a `main`.

**Color the clips** you want to publish **Chocolate**.

## Create the shots

Open **AYON → Create...** and choose **Create Publishable Clip**. The options look like a lot, but they answer three questions:

**What are the shots called?** With **Rename Shots/Clips** on, AYON numbers them for you. `sh###`, counted from 10 in steps of 10, gives you `sh010`, `sh020` and `sh030`. Turn it off to keep the clip names.

**Where do they go?** The shot hierarchy, for example `shots/sq01`, is the folder in your project. It's created if it isn't there.

![The naming and hierarchy options](../assets/resolve/resolve-07.webp)

**What do people see?** Choose `review` as the **Reviewable Source**, and each shot gets its piece of the offline as a preview.

Click **Create**. The clips turn **Pink**, and each has a marker with its shot name.

## Publish

Open **AYON → Publish...**. There's a shot and a plate for each clip.

![The shots in the Publisher](../assets/resolve/resolve-13.webp)

Check the names, because this is the last easy moment to change them. Then click **Publish**. The artists can start.

## Shots with several plates

Put each plate on its own track, above the main one. In the options, turn on **Enable Vertical Sync** and choose `main` as the hero track.

![The option for the hero track](../assets/resolve/resolve-10.webp)

Everything stacked on a hero clip joins its shot. A stacked clip can be shorter than the hero clip, but not longer.

With only a main and a review track, you don't need this.
