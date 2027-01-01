---
title: "Shots and sequences in Unreal Engine"
sidebar_label: "Shots and sequences"
description: "How to build shot sequences in Unreal Engine with AYON, load layouts, cameras and animation into them, and add levels for lighting and environments."
icon: unreal
---

# Shots and sequences

In a linear project, each shot has its own level and its own level sequence, and a master sequence puts them in order. You don't have to build that by hand.

## Build the shot structure

Choose **AYON → Build sequence hierarchy...**, and pick the folders you want, for example a whole sequence.

![Choosing the folders](../assets/unreal/unreal-05.webp)

AYON makes a map and a level sequence for each shot, and a sequence above them that switches between the shots at the right frames.

![The result in the Content Browser](../assets/unreal/unreal-06.webp)

## Load a layout

Load the layout of a shot with **Load Layout**. It brings in every model and rig in it and puts them in their place. If the shot structure isn't there yet, it's created.

Are the assets already in your level? Use **Load Layout on Existing Scene**. It matches the layout to what you have instead of importing it all again.

:::danger Update the layout, not its parts

When something in a layout changes, update the **layout** in **AYON → Manage...**. If you update a rig or a model inside it, the two no longer match.

:::

## Add the camera and the animation

Load them like any other product. Then, in **AYON → Manage...**, select the animation together with the layout, right-click and choose **Actions → Connect Fbx Animation to Level Sequence**, or the one for Alembic. The characters now move in your sequence.

![Connecting the animation](../assets/unreal/unreal-15.webp)

If the sequence already has a camera cut track, remove it first.

## Add lighting and environment

The levels AYON makes should only hold what came from the layout. Keep your lights and your environment in levels of their own, and add them to the master level: open **Windows → Levels**, choose **Add Existing...**, and set the level to **Always Loaded** if it belongs in every shot.

![Adding a level](../assets/unreal/unreal-11.webp)

## Working on a game?

Your studio can set AYON to interactive mode. Then a layout or a camera gets a single level sequence, without the shots around it. Create your own master level, and add the layout's level to it as a streaming level.
