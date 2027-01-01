---
title: "Publishing and loading in Substance Designer"
sidebar_label: "Publishing and loading"
description: "How to publish textures and SBSAR files from Substance Designer with AYON, and load, link and update textures in a graph."
icon: substance-designer
---

# Publishing and loading

You can publish a material **baked** or **live**. Textures are finished images that work everywhere. An SBSAR keeps its parameters, so the next artist can still turn the knobs.

## Publish textures

**Create the product.** Open the graph you want to publish, choose **AYON → Create...** and pick **Textures**.

**Choose the graphs and outputs.** You can take several graphs at once, and leave out the outputs you don't need. If you choose nothing, all graphs and all outputs of the package are published.

**Publish.** Each output becomes a product. A graph with the standard material gives you `basecolor`, `normal`, `roughness`, `metallic`, `height` and `ambientocclusion`.

## Publish an SBSAR

Open the graph, choose **AYON → Create...** and pick **Sbsar**. The SBSAR holds the whole package, not only that graph. Expose the parameters you want to share before you publish, because the others can only change those.

## Load a texture

Open **AYON → Load...** and choose **Load Texture**. It's added to a resource folder in your package, and you drag it into your graph from there.

The small icon next to **Load Texture** lets you choose how it comes in:

![The options for loading a texture](../assets/substance-designer/load-texture-options.webp)

- **Linked:** your package points to the published file.
- **CopiedAndLinked:** you get a copy next to your package.
- **BinaryEmbedded:** it's stored inside the package.

When a newer version is published, update it in **AYON → Manage...**.

## No AYON menu?

- Check that you started Substance Designer from the launcher, and that **ayon_plugin** is loaded in **Tools → Plugin Manager**.
- If you use the Steam version, close Steam first. Otherwise, Steam starts Substance Designer without AYON.
