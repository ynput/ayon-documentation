---
title: "What OpenUSD is good for"
sidebar_label: "What OpenUSD is good for"
description: "What OpenUSD changes for artists: layers instead of baked files, assets and shots, variants, and good places to learn more."
icon: openusd
help_article: 6167506
guide_for: usd
guide_main: false
---

# What OpenUSD is good for

Without USD, each department hands a finished file to the next. If the model changes, the rig, the look and the lighting have to be made again, or at least checked.

With USD, everybody adds a **layer** to the same asset. The model changes, and the look is still on top of it.

## Layers

Think of layers in Photoshop. The original stays untouched at the bottom, and what's above it can cover it. A lighter can hide a lamp that layout has placed, without opening the layout. Remove the lighter's layer, and the lamp is back.

A layer is simply a USD file. When you open a shot, USD puts all of them together.

![The layers of an asset](assets/what-is-openusd/what-is-openusd-03.webp)

## Assets and shots

AYON works with two kinds of USD, and you need to know which one you're working on:

- An **asset** is one thing, such as a jar or a character. It has a single root, so you can place it anywhere, and as often as you like.
- A **shot** is a whole scene: assets, cameras, lights. You don't place it somewhere. You open it and continue.

## Variants

An asset can have several versions of itself inside, for example a clean jar and a broken one. That's a **variant**. Whoever uses the jar chooses one, and can change their mind later. The file stays the same.

![Two variants of an asset](assets/what-is-openusd/what-is-openusd-04.webp)

## Heavy scenes

You can **unload** an asset. It's still in the scene, but only as a name, and takes no memory. In a city with a thousand buildings, you only load the street you're working on.

![An unloaded asset](assets/what-is-openusd/what-is-openusd-02.webp)

## Where to go next

- [Build assets and shots together](contribution-workflow.md) shows how you add your layer with AYON.
- [Book of USD](https://remedy-entertainment.github.io/USDBook/) is a friendly introduction to the terms.
- [USD Survival Guide](https://lucascheller.github.io/VFX-UsdSurvivalGuide/index.html) goes deeper, with many examples for Houdini.

Scenes to practice with:

- [ALab](https://dpel.aswf.io/alab/), a small laboratory with real production structure
- [Moana Island](https://www.disneyanimation.com/resources/moana-island-scene/), if your computer isn't afraid of anything
- [The Esper Room](https://j-cube.jp/solutions/multiverse/assets/), a good first scene
