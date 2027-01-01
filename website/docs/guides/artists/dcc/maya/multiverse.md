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

- **Multiverse USD Asset:** geometry you've made in Maya.
- **Multiverse USD Composition:** several assets put together.
- **Multiverse USD Override:** only what you changed on something you loaded, such as a transform.
- **Multiverse Look:** the materials and where they go, with the textures.

Select your work and create the product. The file format is set on the product: use `.usda` if you want to be able to read the file as text.

![The Multiverse products](assets/multiverse-02.webp)

## Load USD

Load a product with **Load USD to Multiverse**, and it appears as a Multiverse **Compound**. It also reads Alembic, so you can mix both. To add an override on top of it, select the Compound and load the override with **Load Usd Override into Compound**.

You render a Compound with your usual renderer, and nothing has to be converted first.
