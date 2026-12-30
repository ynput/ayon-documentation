---
title: "Set up Marvelous Designer"
sidebar_label: "Marvelous Designer"
description: "How to set up Marvelous Designer and CLO for AYON: the executable, the Qt binding, who gets it, and the export formats."
icon: marvelous-designer
help_article: 2112433
guide_for: marvelous-designer
---

# Set up Marvelous Designer

You set up a path, a folder for a library, and who should get it. CLO works the same way, so do it twice if you use both.

You need the Marvelous Designer addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

## Add the application

In the settings of the **Applications** addon, enable **Marvelous Designer**, add your version as a variant and enter its executable.

Then decide who sees it. Under **Applications Filters**, add it to the profiles for **Modeling** and **CharacterFX**, or whoever makes clothes in your studio.

## Let AYON open its windows

AYON's tools need the PySide library inside Marvelous Designer. AYON downloads it at the first launch, but it has to know where to put it.

Open the settings of the Marvelous Designer addon and set the **Qt Binding Directory**. On Windows, it's normally:

```
C:\Users\Public\Documents\MarvelousDesigner\Configuration\python311\Lib\site-packages
```

The first launch needs internet access, and the right to write to that folder. If a machine has neither, copy the library there yourself. The [addon page](../../../reference/addons/marvelous-designer/index.md#installing-the-qt-binding-by-hand) has the commands.

Check the **Plugins Directory** below it, too. It's the folder with the file `pluginSettings.json`, where AYON adds its plugin.

Each artist then [adds the AYON menu](../../artists/dcc/marvelous-designer/publishing-and-loading.md#add-the-ayon-menu) once.

## Choose the formats

Garments are exported as Alembic, OBJ and FBX. For each format, you decide:

- **Enabled:** does it exist at all?
- **Optional:** may the artist switch it off?
- **Active:** is it on at first?

If nobody uses OBJ, disable it, and every publish gets quicker.

## If the AYON window doesn't open

It's almost always the Qt folder. Check that the path is right for **this** version, that the library is in it, and that the artist can read it.
