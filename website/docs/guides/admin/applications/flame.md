---
title: "Set up Flame"
sidebar_label: "Flame"
description: "How to set up Autodesk Flame for AYON: the executable, the Wiretap server, the storage volume and the environment."
icon: flame
help_article: 3647766
guide_for: flame
---

# Set up Flame

AYON prepares a Flame project before Flame opens, with the resolution and frame rate of your task. To do that, it talks to Flame's **Wiretap** server, and that's what you have to set up.

You need the Flame addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

Then open the settings of the **Applications** addon and find Flame. Flame Assist and Flare have their own entries there, and are set up the same way.

## Point AYON to Flame

Check the executable of your version. Then look at the environment of that variant. These paths contain the version of Flame, so they have to match yours:

- `AYON_FLAME_PYTHON_EXEC`: Flame's Python
- `AYON_FLAME_PYTHONPATH`: its Python folder
- `AYON_WIRETAP_TOOLS`: the Wiretap tools

When you add a new version of Flame, copy these three and change the version in them. Forgetting it is the most common reason why Flame doesn't start.

Then add Flame to the [filters](../applications-and-tools.md#decide-who-gets-it) of the tasks that should have it.

## Connect to Wiretap

- `FLAME_WIRETAP_HOSTNAME`: leave it empty if Wiretap runs on the same machine as Flame.
- `FLAME_WIRETAP_GROUP`: the group that owns the Flame projects, usually `staff`. If you set another one, it has to exist on the Wiretap machine.
- `FLAME_WIRETAP_VOLUME`: usually `stonefs`. Flame 2026 and newer don't need it. To see what yours is called, run this on the Flame machine:

```bash
/opt/Autodesk/io/<your version>/bin/vic -v stonefs
```

Do you have your own Flame scripts? Add their folder to `FLAME_SCRIPT_DIRS`.

## Tell AYON where your Flame projects are

In the settings of the Flame addon, look at **Flame project roots**. If your projects aren't in `/opt/Autodesk/project`, enter the folder there. AYON puts its bookmarks and export presets into the project it finds in it.

## Test it

Close Flame, and start it from the AYON launcher on an editorial task. It should open a project with the settings of that task. Then try [the Quick Start of the Flame guide](../../artists/dcc/flame/index.md).

## Learn more

- [Flame addon](../../../reference/addons/flame/index.md) and its [settings](../../../reference/addons/flame/settings.md)
