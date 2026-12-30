---
title: "Set up Unreal Engine"
sidebar_label: "Unreal Engine"
description: "How to set up Unreal Engine for AYON: the AYON plugin, the Qt binding, publishing UAssets and rendering on the farm."
icon: unreal
help_article: 1738168
guide_for: unreal
---

# Set up Unreal Engine

Unreal needs a plugin from AYON inside the engine. You can let AYON build it on every machine, but for a whole studio, there's a better way.

You need the Unreal addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

## Add your engine

In the settings of the **Applications** addon, add a variant for each engine. Name it after the version with a dash, such as `5-4`. Any other name stops the launch. Then add it to the [filters](../applications-and-tools.md#decide-who-gets-it) of the tasks that should have it.

## Provide the plugin

**To try it out, do nothing.** If AYON doesn't find the plugin, it builds one the first time Unreal starts. That needs a compiler on the machine, and some patience.

**For a studio, build it once.** Put the compiled plugin in a shared folder, and set `AYON_BUILT_UNREAL_PLUGIN` to it in the environment of that variant. Everyone uses the same one, and nobody waits.

Each engine version needs its own compiled plugin.

**Or install it from Fab**, where it's called *AYON Pipeline Integration*.

## Decide how projects start

When a task has no Unreal project yet, AYON makes one. In the settings of the Unreal addon, under **Project setup**, you can give it a template project of your studio. If your projects come from Perforce, turn off **Allow project creation**.

## If the AYON windows don't open

AYON installs a small library called PySide into Unreal. If that fails, often because of missing rights, install it by hand. Open a terminal as administrator:

```bat
cd "<Unreal folder>\Engine\Binaries\ThirdParty\Python3\Win64"
python.exe -m pip install --ignore-installed PySide6 --target Lib
```

For engines older than 5.4, use `PySide2`. The commands for the other systems are in the [addon page](../../../reference/addons/unreal/index.md#installing-the-qt-binding-by-hand).

## Let UAssets keep their names

AYON renames files when it publishes them. An Unreal asset doesn't survive that, so it needs a publish template that keeps the name.

New projects have one, called `unrealuasset`. For an older project, open its **Anatomy**, go to **Templates → Publish** and add it:

- **Directory:** `{root[work]}/{project[name]}/{hierarchy}/{folder[name]}/publish/{product[type]}/{product[name]}/{@version}`
- **File:** `{originalBasename}.{ext}`

AYON already uses this template for `uasset` and `umap`. If you've changed the **Template name profiles** in the Core settings, check that they're still in there.

## Render on the farm

You need the Deadline addon and AYON's own Deadline plugin for Unreal, see [Setting up Deadline](../addons/deadline.md). Your projects also need a render queue and a render configuration, as described in the [Unreal guide](../../artists/dcc/unreal/rendering.md#prepare-the-project).
