---
title: "A task from start to finish"
sidebar_label: "A task from start to finish"
description: "Follow an artist through one task in AYON: the assignment, the scene, the first publish, the notes and the approval."
---

# A task from start to finish

Ida is a modeler. This morning, the coordinator assigned a new task to them: model a chair. Let's follow the chair until it's approved, to see how the parts of AYON fit together.

## The task arrives

The task shows up on Ida's **Tasks** page, in the column **Ready to start**, with a note about the reference. Ida drags it to **In progress**, so everyone can see that someone's on it.

![A task moved to In progress](../../reference/web-ui/assets/home-tasks/drag-single.webp)

## The scene opens in the right place

Ida clicks the AYON icon in the tray, picks the chair and its modeling task, and starts Blender.

![The Launcher window](../../reference/pipeline/assets/tray-and-launcher-window/launcher-window.webp)

Blender now knows what Ida is working on. That's the **context**, and everything after this depends on it: where files are saved, what they're called, and where the finished model will show up. Ida never types a file name.

## Work comes in

There's a concept image of the chair. Ida opens the **Loader**, finds it and loads it into the scene. It isn't a loose copy. AYON remembers which version it is, so if the concept changes, Ida will know.

## Work goes out

The chair is ready to be seen. Ida selects it, creates a **Model** and clicks **Publish**.

AYON checks the model first. It finds an object that's still in edit mode, and stops. Ida fixes it and tries again, and this time it goes through. The chair is now a **product** called `modelMain`, and this is version 1 of it.

From this moment, others can use it. Ida can keep working in the scene without disturbing anyone, because the published version doesn't change.

Ida sets the task to **Pending review**.

## The notes come back

The supervisor gets a message in their inbox, opens the version in the browser, and writes on frame 12: *the legs are too thin*.

![A comment linked to a frame](../../reference/web-ui/assets/web-viewer/frame-comment.png)

The note appears in Ida's inbox, right next to the work it's about.

## Round two

Ida opens the same task. The last scene opens by itself. Thicker legs, publish, version 2. There's nothing to create this time, because AYON remembers the product.

Meanwhile, a layout artist has already placed version 1 in a set. Their scene now tells them there's a newer chair, and they update it with one click, when it suits them.

The supervisor compares both versions, and sets the new one to **Approved**. The chair is done.

## What to remember

- **The task gives you the context.** Start from it, and AYON takes care of names and places.
- **Publishing is how work is shared.** Until you publish, it's only yours.
- **Versions never change.** You can always go back, and nobody's scene changes behind their back.

Ready to try? Find your application in [Working with AYON](index.md).
