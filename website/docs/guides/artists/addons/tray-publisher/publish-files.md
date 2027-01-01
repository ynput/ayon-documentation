---
title: "Publish files"
sidebar_label: "Publish files"
description: "How to choose the right product type in the Tray Publisher, add a preview, and publish textures, UDIMs, LUTs and files that keep their name."
---

# Publish files

The most important choice is the type, because it decides who will find your file and how they can load it.

## Pick the right type

| You have | Choose |
|---|---|
| Camera footage, or an image sequence from outside | **Plate** |
| A rendered sequence | **Render** |
| A concept, a reference, a matte painting | **Image** |
| Geometry that doesn't move | **Model** |
| Geometry that moves, as Alembic or bgeo | **Pointcache** |
| A tracked camera | **Camera** |
| A scene someone should continue | **Workfile** |
| Sound for the edit | **Audio** |

Your studio can add its own, so your list may look different.

## Add a preview

There are two places to drop files. The first is for the files themselves, and the second is for something to **look at**, such as a small movie of the plate. With it, others can play your version in the web app.

You can add a thumbnail too. Take a screenshot and paste it.

## If the frame range doesn't match

AYON compares the frames with the shot. If the plate is longer than the shot, it stops you. If that's how it should be, switch off **Validate Frame Range** for this publish.

## Textures

Choose **Texture**, and drop the maps.

- **UDIMs:** turn on **UDIM**, and `1001`, `1002` and so on stay together as one texture.
- **Many maps at once:** keep **Variant Naming** on the file name, so you don't have to name each of them.

![Publishing textures](../assets/tray-publisher/tray-publisher-15.webp)

## LUTs

Choose **Colorspace Look** and drop the `.cube` or another LUT file. Say which color space it expects and which one it gives back. Compositors can then load it in Nuke.

## Files that must keep their name

Normally, AYON renames everything. Some files have to stay as they are, for example an online delivery that someone will match by name. Choose **Online** for those. The file name becomes the product, and AYON warns you if it already exists.
