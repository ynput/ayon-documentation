---
title: "Multiverse in Maya"
sidebar_label: "Multiverse"
description: "How to publish and load USD assets, compositions, overrides and looks in Maya with AYON and the Multiverse plugin."
icon: maya
help_article: 7718098
---

# Multiverse

Multiverse streams USD into the viewport and to the renderer, without turning it into Maya geometry. If your studio uses it, AYON adds a few products for it.

## Choose what to publish

- **USD Asset:** geometry you've made in Maya.
- **USD Composition:** several assets put together.
- **USD Override:** only what you changed on something you loaded, such as a transform.
- **Multiverse Look:** the materials and where they go, with the textures.

Select your work and create the product. The file format is set on the product: use `.usda` if you want to be able to read the file as text.

![The Multiverse products](assets/multiverse-02.webp)

## Load USD

Load a product, and it appears as a Multiverse **Compound**. It also reads Alembic, so you can mix both. To add something on top of it, for example an override, load that into the same Compound as another layer.

You render a Compound with your usual renderer, and nothing has to be converted first.
