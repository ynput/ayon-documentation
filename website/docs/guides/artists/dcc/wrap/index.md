---
title: "Working with Wrap"
sidebar_label: "Wrap"
description: "How to work with AYON in Wrap: start from a template that loads your products, name the write nodes to publish, and prepare templates with placeholders."
icon: wrap
help_article: 1462992
guide_for: wrap
---

# Working with Wrap

AYON fills your Wrap script with the right scans and models before it opens, and publishes the result when you're done.

## Quick Start

:::caution Does AYON need a specific way of doing things?

Yes. **Wrap has no AYON menu**, so AYON works from outside, and finds its way around your script by the **names** in it. A write node called `AYON_modelMain_abc` is published, and one called `Write1` isn't.

:::

Start Wrap from the AYON launcher, on the asset you want to work on. AYON remembers that task, and calls it your **context**. If there's more than one template for your task, choose one.

Before Wrap opens, AYON shows you what it has loaded into the template. **Close that window, or Wrap won't start.** Your script then opens with the files in place.

Do your wrapping. Check that the write node you want to publish is called `AYON_modelMain_abc`, and save.

Now go back to AYON and open the Publisher. Choose your asset and task, drop your script into the middle column, click **Create**, then **Publish**. You have version 1 of your model. What you publish is called a **product**, and each publish adds a new version of it. If you don't find **Wrap** in the list, see [Publish](publishing-and-loading.md#publish).

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/wrap/publishing-and-loading">Check what was loaded, name your write nodes, and publish the script.</Card>
<Card icon="start" title="Prepare a template" href="/docs/guides/artists/dcc/wrap/prepare-a-template">Build a script that loads the right products for any asset.</Card>
</Cards>

## Learn more

- [Wrap addon](../../../../reference/addons/wrap/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/wrap/pipeline.md): every product, loader and publish check.
