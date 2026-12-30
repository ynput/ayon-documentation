---
title: "Why and what is OpenUSD"
sidebar_label: "Why and what is OpenUSD"
description: "What OpenUSD is and why studios use it, explained for artists: how AYON uses USD for assets and shots, how layers and variants work, and where to find guides and example USD files."
icon: openusd
help_article: 6167506
---

# Why and what is OpenUSD

## Why USD

[USD Explainer Guide](https://www.foundry.com/insights/film-tv/usd-explainer-guide) article provides great insights about why USD is very useful.

Let me paraphrase it:

> Traditional pipeline production followed a waterfall model, where each stage involved a "baking" process. To make any alterations, you would need to return to the start and re-bake at each step along the way.   
> Conversely, USD enables the seamless continuation of decisions throughout the pipeline by allowing live updates to existing USD layers. This is achieved through the creation of higher-order layers that can override an attribute or a value, thereby eliminating the need for baking the existing layers.   
> Thus, USD significantly enhances team collaboration by enabling multiple individuals to work on different layers of the same assets or shots simultaneously. Team members can override each other's work in a non-destructive manner, preserving the integrity of the overall project.

## What is USD

**USD**, short for **Universal Scene Description**, is a robust ecosystem featuring a versatile file format, layering system, a composition engine, a rich toolset, and a comprehensive library API.

- **Versatile File Format**: **Each USD file is a USD layer**, and it can store a wide range of 3D data, including scene hierarchies, geometries, instances, material networks, lights, cameras, volumes, coordinate systems, and shading nodes.
- **USD Layering**: A standout feature of USD is how it **layers data**. You can stack layers, where each one can **override** (or *author an opinion* on) parts of the previous layers.
- **USD Composition Engine**: This powerful engine takes all the layered inputs and **composes** them into a final scene. The composition algorithm is sometimes referred to as [LIVRPS (Liver Peas)](https://remedy-entertainment.github.io/USDBook/terminology/LIVRPS.html).
- **Rich Toolset**: A command-line [toolset](https://openusd.org/release/toolset.html) for reading, writing, editing, and rapidly previewing USD layers, such as the `usdview` command which lets you open and explore USD files without needing a full 3D app.
- **Comprehensive Library API**: The accompanying USD API, *a C++ library with Python bindings,* allows effective interaction with USD content from code, enabling a wide array of applications to adopt and support USD.

This versatility is why USD has earned its name, Universal Scene Description—it uniquely "describes" scenes across any application that implements USD, independent of the operating system on which it runs.

In the screenshot provided, I've opened the [ALab usd scene](https://animallogic.com/alab/) across various applications: Houdini, Omniverse, and Usdview.

![What is USD](assets/what-is-openusd/what-is-openusd-01.webp)

## USD Products in AYON Pipeline

In the AYON pipeline, we use USD for exchanging assets and shots.

Both `USD Assets` and `USD Shots` are USD layers structured differently to enable specific characteristics. In later sections, you'll find a quick demonstration for [Understanding a USD Asset](#understanding-a-usd-asset) and [Understanding a USD Shot](#understanding-a-usd-shot).

*This topic is expanded in later pages.*

:::note

The following examples in this article are from the [ALab](https://animallogic.com/alab/) scene.

:::

## Understanding a USD Asset

A USD Asset is content organized to facilitate efficient asset exchange. It boasts several key features:

- The ability to load and unload the asset as needed.
- Multiple layers to store data from various departments, such as modeling, materials, effects, lighting, and animation.
- Flexibility for each layer to contain switchable variants, enhancing adaptability and collaboration.

### Load and Unload

Unloading an asset effectively makes it resemble an empty folder, which can significantly lighten the scene. This feature is particularly beneficial when assembling scenes, as it helps manage resource usage efficiently.

![Load and Unload](assets/what-is-openusd/what-is-openusd-02.webp)

### Multiple Layers

USD assets can include **contributions** from various departments, each adding to the overall USD asset. For example, this jar asset consists of three layers:

- Surfacing
- Modeling
- Assembly

:::info

Department layers depend entirely on your studio's workflow. Your studio should define the list of department layers and specify the type of content to be stored in each layer.

:::

![Multiple Layers](assets/what-is-openusd/what-is-openusd-03.webp)

### Variants

USD Assets can contain multiple variant sets, yet only a single variant within each set can be active at any given moment.

![Variants](assets/what-is-openusd/what-is-openusd-04.webp)![Variants](assets/what-is-openusd/what-is-openusd-05.webp)

## Understanding a USD Shot

A USD Shot is a USD file structured to enhance shot exchange. It effectively combines distinct layers from various departments into one streamlined file.

![Understanding a USD Shot](assets/what-is-openusd/what-is-openusd-06.webp)

## Further Reading

### USD Introduction Guides

- [**Book of USD** - Getting Started with Universal Scene Description (USD)](https://remedy-entertainment.github.io/USDBook/) by Remedy Entertainment

  > ☝️ Very good introduction to USD concepts in a slightly simplified and practical way
- [**Usd Survival Guide**](https://lucascheller.github.io/VFX-UsdSurvivalGuide/index.html) by Luca Scheller

  > ☝️ More technical guide going over USD with the API as guideway. Also introduces a lot of "workflow optimizations" tips with a focus on Houdini Solaris and Python

### USD Asset Structure Guidelines

:::note

Our USD workflow follows the following structure guidelines.

:::

- [**Principles of Scalable Asset Structure in OpenUSD**](https://docs.omniverse.nvidia.com/usd/latest/learn-openusd/independent/asset-structure-principles.html#id5)
- [**Guidelines for Structuring USD Assets**](https://wiki.aswf.io/display/WGUSD/Guidelines+for+Structuring+USD+Assets)

### Example USD Assets

#### Moana Island Scene

The **Motunui Island** dataset, provided by Walt Disney Animation Studios, is a real production scene originally created for an early teaser shot of *Moana* (2016).

- [Moana Island Scene dataset](https://www.disneyanimation.com/resources/moana-island-scene/)

#### Alab

The ALab data set is the Animal Logic interpretation and implementation of real world production and pipeline concepts in USD.

- [**ALab Download**](https://dpel.aswf.io/alab/)
- [**ALab Documentation**](https://usd-alab2.s3.amazonaws.com/README.html)

#### Houdini Learning Library

- [Houdini USD Datasets](https://www.sidefx.com/learn/learning-library/content/?o=-publish_date&page=1&contentTypes=3)

#### Intel GPU Search Samples Library

- [Intel GPU Search Samples Library](https://www.intel.com/content/www/us/en/developer/topic-technology/graphics-research/samples.html)

#### Activision

Activision provides a USD data set from their Call of Duty franchise with some good instructions in the readme:

- [**Activision's Call of Duty®: Warzone™ Caldera USD dataset**](https://github.com/Activision/caldera)

#### J Cube

3D Assets by J Cube Inc.

The Esper Room by J Cube Inc. is an excellent and user-friendly starting point for experimentation.

- [**3D Assets | JCube**](https://j-cube.jp/solutions/multiverse/assets/)

## Learn more

- [OpenUSD addon](../../../addons/usd/index.md): what the addon adds and how it is set up.
- [OpenUSD](../../../pipeline/openusd.md): how the contribution workflow and the resolver work.
