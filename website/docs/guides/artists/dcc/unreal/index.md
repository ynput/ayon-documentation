---
title: "Working with Unreal Engine"
sidebar_label: "Unreal Engine"
description: "How to work with AYON in Unreal Engine: load assets, build the sequences of your shots, load layouts and animation, and publish renders."
icon: unreal
help_article: 2228078
guide_for: unreal
---

# Working with Unreal Engine

AYON brings your models, rigs, layouts and animation into Unreal, and turns the shots of your project into levels and sequences.

## Quick Start

<Columns widths="68 32">
<Column>

Start Unreal from the AYON launcher, and not from the Epic Games Launcher. AYON opens the Unreal project that belongs to your task, and calls that task your **context**.

Look in the Content Browser. The folder `/Content/Ayon` follows the folders of your project, and everything you load ends up there.

Now load something. Open **AYON → Load...**, find a model and right-click it to import it as a static mesh. Drag it from the Content Browser into your level.

To publish something, select an asset in the Content Browser, open the Publisher, create a **Static Mesh (FBX)** and click **Publish**. What you publish is called a **product**, and each publish adds a new version of it.

</Column>
<Column>

![The AYON menu in Unreal Engine](../assets/unreal/unreal-03.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

It needs its folder. Leave the structure in `/Content/Ayon` as it is, and don't use the `AyonAssetContainer` assets you'll find there. That's how AYON knows which version you have. Your own work can live anywhere else.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/unreal/publishing-and-loading">Import models, rigs and textures, keep them up to date, and publish from Unreal.</Card>
<Card icon="movie_edit" title="Shots and sequences" href="/docs/guides/artists/dcc/unreal/shots-and-sequences">Build the levels and sequences of your shots, and fill them with layouts, cameras and animation.</Card>
<Card icon="theaters" title="Rendering" href="/docs/guides/artists/dcc/unreal/rendering">Render your sequences with the Movie Render Queue, and publish the frames.</Card>
</Cards>

## Learn more

- [Unreal Engine addon](../../../../reference/addons/unreal/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/unreal/pipeline.md): every product, loader and publish check.
