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
2. Open its actions, and run **AYON Admin → Prepare Project for AYON**. Check the frame rate, the resolution and the frame range, because every shot inherits them. To have later changes arrive by themselves, turn on **Enable auto-sync**. AYON then creates the project, and brings over what's already in it.
3. **Create your shots, assets and tasks.** Without auto-sync, run **AYON Admin → Sync to AYON** when they're ready, and again after every change.

If something doesn't fit, you get a list that says what and where. Correct it in ftrack and sync again.

You can also turn on **AYON auto-sync** later, in the attributes of the project in ftrack. It starts with a full sync.

## Names that work

AYON turns names into folders, so it's stricter than ftrack:

- Use only letters, numbers and underscores. AYON replaces everything else in the name, and shows what you typed as the label.
- **Each name only once** under the same parent, also when one is a shot and the other a task. The second one isn't synced. The same `sh010` in two sequences is fine.
- Tasks belong to a shot or an asset, never directly to the project.

## Changes that hurt

As long as nobody has worked on a shot, you can rename, move or delete it. **As soon as something has been published in it, don't.** The files are already in a folder with the old name.

If it has to change, omit the old shot and create a new one. When you're not sure, ask your TD first. The same goes for renaming the project.

## Learn more

- [ftrack addon](../../reference/addons/ftrack/index.md): every action, and what's synced.
