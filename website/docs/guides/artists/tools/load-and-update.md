---
title: "Load and update"
sidebar_label: "Load and update"
description: "How to load published work with AYON, choose versions, keep a scene up to date, and swap one asset for another."
help_article: [4345209, 9770233, 6062888]
---

# Load and update

What you load with AYON stays connected to its source. That's the difference between importing a file and loading a product: AYON can always tell you what it is, which version you have, and if there's a newer one.

## Load something

Open **AYON → Load...**. Find the shot or asset on the left, and the product in the middle. Right-click it to see the ways it can come in.

![The Loader window](../../../reference/pipeline/assets/loader/browser-table.webp)

You normally see the latest version of each product. For an older one, remove **Version: Latest** from the filter bar, and all the versions are listed.

**Too much in the list?** Filter it by product type, for example to see only cameras. **Something is missing?** Check the filter bar first, then click **Refresh**.

You can also load from **library projects**, where studios keep the things that are used in every show.

## Keep your scene up to date

Open **AYON → Manage...**. It lists everything you've loaded, and marks what's outdated in red.

![The Scene Inventory](../dcc/houdini/assets/houdini-27.webp)

Right-click a line to update it, or use the arrow at the top to update everything. Nothing changes until you decide to. If you're about to finish a shot, you may not want a new character in it.

**The new version is worse?** Choose **Set version** and go back.

In a big scene, show only the outdated items, or search by name. Remember to turn the filter off again. Otherwise, the list looks empty the next time.

## Swap one thing for another

To replace the oak with an elm, you don't need to delete and load. Right-click it in **Manage...** and choose **Switch Folder**. Pick another asset, another product or another format, and it takes the old one's place.

The other asset must have what you ask for. If the elm was never published as Alembic, AYON won't let you confirm.

## Follow the hero version

Some studios also keep a **hero** version. It always points to the version that's considered the good one. To find it, set the **Version** filter to **Hero**: it's shown with a star, such as `★ (v003)`. Load it if you always want that one, and don't care about the number.

## Dress your models

In Maya, a model comes in without its materials. The **Look Assigner** puts the published look on it, see [Dress a model](../dcc/maya/publishing-and-loading.md#dress-a-model).

## Working from home

If your studio syncs files between places, the Loader also shows if a file is on **your** machine. If it isn't, right-click it and choose **Download** before you load it.
