---
title: "Shots from an edit"
sidebar_label: "Shots from an edit"
description: "How to create shots and publish their plates from an EDL and a movie or media folder with the Tray Publisher."
---

# Shots from an edit

The client sends one long movie and an edit list. An hour later, your project should have forty shots, each with its own piece of the movie.

You don't need an editing application for it. If you have one, [Hiero](../../dcc/hiero/turn-a-timeline-into-shots.md), [Resolve](../../dcc/resolve/turn-a-timeline-into-shots.md) and [Flame](../../dcc/flame/turn-a-sequence-into-shots.md) give you more control.

## One movie and an edit list

**Choose where it goes.** Select the folder and the task for the edit list itself, for example the sequence and its `edit` task. Depending on your studio's settings, the new shots are created there too.

**Choose Editorial Simple**, and drop the EDL and the movie.

![Editorial Simple](../assets/tray-publisher/tray-publisher-03.webp)

**Set the timing.** Enter the frame rate, the first frame of each shot and the handles. If the timecode of the list doesn't match the movie, correct it with **Timeline offset**, in frames.

**Choose what you want for each shot**, such as a plate, a review movie and audio.

**Click Create.** AYON reads the list, and shows every shot with its products. Check the names here, before they exist. Then click **Publish**.

The movie is cut into pieces, and the shots are created with their frame ranges.

:::caution

The list also contains the edit list itself. Leave it on, because the shots depend on it.

:::

## Separate files for each shot

If you got a folder with EXRs, movies and audio for every shot, choose **Editorial Advanced**. You drop the edit list and the **folder**. AYON finds the files that belong to each shot, and takes the version from the file name.

![Editorial Advanced](../assets/tray-publisher/tray-publisher-06.webp)

How the folder has to be organized is part of the settings, so ask your admin the first time.

## A finished timeline

If someone gave you an `.otio` file with its media, choose **Editorial package** and drop the folder. It stays together as one product, and [Resolve](../../dcc/resolve/share-the-edit.md) can open it.
