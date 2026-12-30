---
title: "Publishing and loading in Wrap"
sidebar_label: "Publishing and loading"
description: "How to check the products loaded into a Wrap script, name write nodes for AYON, avoid overwriting files, and publish."
icon: wrap
---

# Publishing and loading

In Wrap, loading happens before you start, and publishing after you've saved.

## Check what was loaded

When you start Wrap, the list shows every file that AYON put into your script. Right-click a line to use another version.

![The loaded products](../assets/wrap/wrap-03.webp)

**Is something missing?** Usually, it hasn't been published for this asset yet. AYON tells you which product it was looking for.

![A product that wasn't found](../assets/wrap/wrap-04.webp)

## Name what you want to publish

Give the write node a name with three parts:

`AYON_` + the product + `_` + the format

So `AYON_modelMain_abc` publishes an Alembic called `modelMain`. Renders and images work the same way.

You can have as many other write nodes as you like. Without `AYON_`, they're ignored.

:::danger

Leave the node called `AYON_NODE_METADATA` where it is. Without it, AYON doesn't recognize the script.

:::

## Publish

Save your script, open the Publisher from AYON, and choose your asset and task on the left. Drop the script into the middle, click **Create**, then **Publish**.

![Publishing a Wrap script](../assets/wrap/wrap-05.webp)

Publishing runs **all** the write nodes, including the ones you're not publishing. To keep them from overwriting older files, put `{version}` in their paths:

```
$PROJECT_DIR/{version}/Frame######.obj
```
