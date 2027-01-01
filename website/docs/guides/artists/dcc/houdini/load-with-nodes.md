---
title: "Load with nodes"
sidebar_label: "Load with nodes"
description: "How to load AYON products from inside a Houdini network: into any file parameter with the generic loader, with expressions, in loops, and per shot."
icon: houdini
help_article: 4210042
---

# Load with nodes

The Loader window is good for finding things. When a product is part of your setup, it's often easier to choose it on a node, like any other file.

## Load into a file parameter

Right-click a file parameter and choose **Load with AYON**. Pick the product and the version, and the parameter follows your choice.

![The Load with AYON action on a file parameter](assets/loader-hdas-02.webp)

It works on any node that reads a file, except ROPs. AYON adds a **Generic Loader** node behind it, and you can change the product there later.

You can also place an **AYON Generic Loader** yourself, from the TAB menu in Objects, SOPs or LOPs, and use its **File** parameter in several nodes.

![The generic loader with its parameters](assets/loader-hdas-03.webp)

## Load many products with one node

The parameters of the AYON loader nodes accept expressions, so one node can load a whole series.

This loop loads `pointcacherock_1`, `pointcacherock_2` and `pointcacherock_3` with a single loader:

![Three rocks loaded by one generic loader in a SOP loop](assets/loader-hdas-09.webp)

In the **Product** parameter, in SOPs:

```
pointcacherock_`detail("../foreach_count","iteration", 0)+1`
```

In LOPs:

```
pointcacherock_`@ITERATIONVALUE+1`
```

Plan for this when you publish: the names need to be the same except for the number.

The same idea works for shots. Put a context option in **Folder Path**, and switching the option loads another shot.

## Build your own on top

The loader nodes also work inside your own HDAs. Promote the parameters you want others to use, such as the product and the version, and your tool loads from AYON.

## Learn more

- [Loading in the pipeline reference](../../../../reference/addons/houdini/pipeline.md#loading): every loader, with the USD loaders **Load Asset** and **Load Shot**
