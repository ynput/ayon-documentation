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

## Add your engine

In the settings of the **Applications** addon, add a variant for each engine. Name it after the version with a dash, such as `5-4`. Any other name stops the launch.

## Provide the plugin

**To try it out, do nothing.** If AYON doesn't find the plugin, it builds one the first time Unreal starts. That needs a compiler on the machine, and some patience.

**For a studio, build it once.** Put the compiled plugin in a shared folder, and set `AYON_BUILT_UNREAL_PLUGIN` to it in the environment of that variant. Everyone uses the same one, and nobody waits.

Each engine version needs its own compiled plugin.

## If the AYON windows don't open

AYON installs a small library called PySide into Unreal. If that fails, often because of missing rights, install it by hand. Open a terminal as administrator:

```bat
cd "<Unreal folder>\Engine\Binaries\ThirdParty\Python3\Win64"
python.exe -m pip install --ignore-installed PySide6 --target Lib
```

For engines older than 5.4, use `PySide2`. The commands for the other systems are in the [addon page](../../../addons/unreal/index.md#installing-the-qt-binding-by-hand).

## Let UAssets keep their names

AYON renames files when it publishes them. An Unreal asset doesn't survive that, so it needs a publish template that keeps the name.

New projects have one, called `unrealuasset`. For an older project, open its **Anatomy**, go to **Templates → Publish** and add it:

- **Directory:** `{root[work]}/{project[name]}/{hierarchy}/{folder[name]}/publish/{product[type]}/{product[name]}/{@version}`
- **File:** `{originalBasename}.{ext}`

Then tell AYON to use it. In the **Core** settings, under the publish template profiles, add a profile for `uasset` with that template.

## Render on the farm

You need the Deadline addon and AYON's own Deadline plugin for Unreal, see [Setting up Deadline](../addons/deadline.md). Your projects also need a render queue and a render configuration, as described in the [Unreal guide](../../artists/dcc/unreal/rendering.md#prepare-the-project).
