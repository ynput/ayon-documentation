---
title: "Turn a sequence into shots in Flame"
sidebar_label: "Turn a sequence into shots"
description: "How to create shots, plates and audio from a Flame sequence with AYON: naming, handles, previews, several plates per shot, retimes and overrides."
icon: flame
help_article: 4734449
---

import EditorialIdea from "../../../../_shared/guide-editorial-idea.md";

# Turn a sequence into shots

<EditorialIdea />

## Prepare the sequence

Let's do it with a master edit of three shots.

**Name the segments** after your shots: `0010`, `0020`, `0030`. **Name the tracks** after their plates, for example `P01`, by right-clicking the track and choosing **Rename Track**.

## Create the shots

Select the segments, right-click, open **AYON → Create...** and choose **Create Publishable Clip**.

![The options for creating shots in Flame](assets/editorial-walkthrough-04.webp)

- **Start frame:** the first frame of every shot, for example `1001`.
- **Handles:** how many frames to keep before and after the cut.
- **Enable Vertical Sync:** only if a shot has [several plates](#shots-with-several-plates).

Click **Create**. Each segment gets a marker, which is how AYON recognizes it.

![AYON's marker on a segment](assets/editorial-walkthrough-05.webp)

## Publish

Right-click the segments and open **AYON → Publish...**. For each one there's a shot and a plate, and audio if you included it.

![The shots in the Publisher](assets/editorial-walkthrough-07.webp)

For a preview, turn on **Review** on the plate, and choose where it comes from: a track with your offline, or the clip's own media.

Check the names, and click **Publish**. Shots that already exist aren't created twice. They just get a new version.

## Check the result

Open **AYON → Load...** and load a shot you've just published. It appears in the **AYON_Reels**, and you can compare it with your sequence.

![The published shots in the Loader](assets/editorial-walkthrough-09.webp)

## Shots with several plates

Stack the extra plates on tracks above the main one. When you create the shots, turn on **Enable Vertical Sync** and choose your main track as the hero. Everything stacked on a hero segment joins its shot.

![Plates stacked on the hero track](assets/flame-06.webp)

A stacked segment can be shorter than the hero segment, but not longer.

## Retimes

A **TimeWarp** on a segment is published with the plate, so comp knows about the retime. Simple speed changes are safe. With unusual curves, compare the result before you rely on it.

## Give one shot its own settings

Does a single shot need a different resolution? Add a comment to its segment:

```
width=1920;height=1080;
```

Your studio decides which values you can override in this way.
