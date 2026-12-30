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

Make sure the Flame addon is in your bundle. Then open the settings of the **Applications** addon and find Flame.

## Point AYON to Flame

Check the executable of your version. Then look at the environment of that variant. These paths contain the version of Flame, so they have to match yours:

- `AYON_FLAME_PYTHON_EXEC`: Flame's Python
- `AYON_FLAME_PYTHONPATH`: its Python folder
- `AYON_WIRETAP_TOOLS`: the Wiretap tools

When you add a new version of Flame, copy these three and change the version in them. Forgetting it is the most common reason why Flame doesn't start.

## Connect to Wiretap

- `FLAME_WIRETAP_HOSTNAME`: leave it empty if Wiretap runs on the same machine as Flame.
- `FLAME_WIRETAP_VOLUME`: usually `stonefs`. To see what yours is called, run this on the Flame machine:

```bash
/opt/Autodesk/io/<your version>/bin/vic -v stonefs
```

Do you have your own Flame scripts? Add their folder to `FLAME_SCRIPT_DIRS`.

## Test it

Close Flame, and start it from the AYON launcher on an editorial task. It should open a project with the settings of that task. Then try [the Quick Start of the Flame guide](../../artists/dcc/flame/index.md).

## Learn more

- [Flame addon](../../../addons/flame/index.md) and its [settings](../../../addons/flame/settings.md)
