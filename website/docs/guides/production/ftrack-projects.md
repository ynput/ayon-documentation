---
title: "ftrack projects"
sidebar_label: "ftrack projects"
description: "How to prepare ftrack projects for AYON, sync them, and avoid the names and changes that cause trouble."
icon: ftrack
help_article: 0474911
guide_for: ftrack
guide_kind: manage
---

# ftrack projects

You keep planning in ftrack. For AYON to follow, a project has to be prepared once, and a few rules help to keep it that way.

## Bring a project over

1. **Create it in ftrack**, the way you always do.
2. Open its actions, and run **AYON Admin → Prepare Project for AYON**. Check the frame rate, the resolution and the frame range, because every shot inherits them.
3. **Create your shots, assets and tasks.**
4. Run **AYON Admin → Sync to AYON**.

If something doesn't fit, you get a list that says what and where. Correct it in ftrack and sync again.

Then turn on **AYON auto-sync** on the project. From now on, changes arrive by themselves. Always run the first sync by hand before you do that.

## Names that work

AYON turns names into folders, so it's stricter than ftrack:

- Only letters, numbers and underscores.
- **Each name only once** in a project. If every sequence has a `sh010`, call them `sq01_sh010` and `sq02_sh010`.
- Tasks belong to a shot or an asset, never directly to the project.

## Changes that hurt

As long as nobody has worked on a shot, you can rename, move or delete it. **As soon as something has been published in it, don't.** The files are already in a folder with the old name.

If it has to change, omit the old shot and create a new one. When you're not sure, ask your TD first. The same goes for renaming the project.

## Learn more

- [ftrack addon](../../reference/addons/ftrack/index.md): every action, and what's synced.
