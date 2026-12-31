---
title: "Setting up premium burnins"
sidebar_label: "Premium burnins"
description: "How to design burnins with logos and flexible columns in AYON's Premium burnins addon: a bar at the top, one at the bottom, and different versions per product."
icon: premium-burnins
help_article: 7585314
guide_for: premium-burnins
---

# Setting up premium burnins

The standard burnins put text on a review. With the premium ones, you design two bars, at the top and the bottom, with your logo, columns and transparency.

:::note

Premium burnins need a subscription that includes them. Then add the addon to your production bundle, see [Install and update addons](../install-and-update-addons.md).

:::

**In short**

1. [Switch over](#switch-over): turn off the burnins of Core, and turn on these.
2. [Build a bar](#build-a-bar) with your logo and texts.
3. [Set the style](#set-the-style-once) for all of it.
4. [Add more profiles](#different-burnins-for-different-things), if you need different burnins.

## Switch over

You don't want both at once. In the **Core** settings, turn off **Extract Burnin**. Then turn on the one in the Premium burnins addon. You can do it for one project first.

Burnins only go on reviews that have the tag `burnin`. The standard movie output, `h264`, has it. If you made your own under **Extract Review** in the Core settings, check that it's there.

## Build a bar

Let's make one at the top, with the logo on the left, the shot in the middle and the frame on the right.

Open the profile, add an **output**, and go to its **top** part.

![The top part of a burnin](assets/premium-burnins/premium-burnins-06.webp)

**Height:** it's a share of the picture. `0.05` on a full HD image gives a bar of 54 pixels, and it still fits in 4K.

**Items:** they're placed from left to right:

1. An **image**, with the path to your logo. Every render node has to be able to read it. PNGs with transparency work.
2. A **text**: `{folder[name]}  {task[name]}  {@version}`
3. A **text** with the frame number.

**Stretch** decides how wide each one is. With `1`, `2` and `1`, the middle gets half the width, and the others a quarter each. A **spacer** is an item that's just empty.

## Set the style once

Font, size, colors and margins are set for the whole output. An item can have its own, for example to make the shot name bigger.

Use a background color with some **transparency**, and the text is readable on every shot without hiding much.

## Different burnins for different things

You can have several profiles, for example one for compositing and one for playblasts. AYON takes the **first** one that fits, so put the special ones above the general one.

One profile can also have several outputs, such as one for your team and one for the client without the artist's name.

## Learn more

- [Premium burnins settings](../../../reference/addons/premium-burnins/settings.md): every option.
