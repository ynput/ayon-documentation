---
title: "Turn a timeline into shots in Hiero and Nuke Studio"
sidebar_label: "Turn a timeline into shots"
description: "How to create shots and plates from a Hiero or Nuke Studio timeline with AYON: preparing tracks, naming, handles, previews and several plates per shot."
icon: hiero
---

import EditorialIdea from "../../../../_shared/guide-editorial-idea.md";

# Turn a timeline into shots

<EditorialIdea />

## Prepare the timeline

AYON publishes what you give it, so do the housekeeping first:

- **Convert camera files** before you cut them in. Publishing doesn't change the format, unless your studio has set that up.
- **Use as few tracks as you can**, and name them: `main`, `bg`, `fg01`.
- **Set the color transform** of each clip. It's published with the plate, and that's how Nuke knows how to read it. **AYON → Apply Colorspace Clips** can do this for you.
- **Put the offline** on a track called `review`, as an MP4 or a JPG sequence. It can be one long clip, and AYON cuts it to each shot.

![A timeline that's ready to publish](../assets/hiero/hiero-04.webp)

## Create the shots

Select the clips, open **AYON → Create...** and choose **Create Publishable Clip**.

![The options for creating shots](../assets/hiero/hiero-07.webp)

**Rename clips** numbers the shots for you, the hierarchy decides which folder they go in, and the handles add frames before and after the cut. Hover over a field if you're not sure what it does.

Click **Create**, and every clip gets an AYON tag.

## Publish

In the Publisher, there's a shot and a plate for each clip. Select one to change it, for example to give a single shot longer handles.

![Changing the handles of one shot](../assets/hiero/hiero-09.webp)

The plate and the audio have a **Task**. Your studio can choose it for you, or you pick one.

For a preview, turn on **Review** on the plate and choose the `review` track as its source.

Check the names, and click **Publish**.

## Shots with several plates

Put each plate on its own track, stacked on the main one. In the options, turn on **Enable Vertical Sync** and choose `main` as the hero track. Everything stacked on a hero clip joins its shot. A stacked clip can be shorter than the hero clip, but not longer.

With only a main and a review track, you don't need this.

## Publish only a few shots again

In a long sequence, you don't want to switch off a hundred shots to publish two. Your admin can set AYON to only pick up the **clips you've selected**. If nothing is selected, you still get them all.

## Lost your tags?

If you deleted or changed AYON's tags by accident, choose **AYON → Create Default Tags** to get them back.

<Embed src="https://www.youtube-nocookie.com/embed/mdIfbTY5fCc" title="Video: Publishing shots from Hiero" height="420px" />
