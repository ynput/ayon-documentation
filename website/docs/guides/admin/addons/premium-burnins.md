---
title: "Set up Premium burnins"
sidebar_label: "Premium burnins"
description: "How to set up the AYON Premium burnins addon: turning off the burnins of Core, the review outputs that get burnins, a bar with a logo and text, its style, and different burnins per task or product."
icon: premium-burnins
help_article: 7585314
guide_for: premium-burnins
---

# Set up Premium burnins

To put a logo and text on reviews with Premium burnins:

1. [Add the Premium burnins addon to the production bundle](#add-the-premium-burnins-addon-to-the-production-bundle).
2. [Turn off the burnins of Core for Premium burnins](#turn-off-the-burnins-of-core-for-premium-burnins). Otherwise reviews get both.
3. [Check which reviews get Premium burnins](#check-which-reviews-get-premium-burnins): the outputs with the tag `burnin`.
4. [Design the bars of Premium burnins](#design-the-bars-of-premium-burnins), at the top and the bottom.
5. [Set the style of Premium burnins](#set-the-style-of-premium-burnins).
6. [Use different Premium burnins per task or product](#use-different-premium-burnins-per-task-or-product), if you need that.

## Add the Premium burnins addon to the production bundle

Install the **Premium burnins** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Turn off the burnins of Core for Premium burnins

<SettingLocation uri="ayon+settings://core/publish/ExtractBurnin" scope="studio project" />

Turn off **Enabled** of **Extract Burnin** in the Core settings. **Premium Extract Burnin** is on by default. To try it out, do this in the settings of one project first.

## Check which reviews get Premium burnins

Burnins are added to the review outputs with the tag `burnin`. The default output `h264` has it. When you have outputs of your own, check their tags in [Extract Review](../../../reference/addons/core/settings.md#extract-review) of the Core settings.

## Design the bars of Premium burnins

<SettingLocation uri="ayon+settings://premium_burnins/publish/PremiumExtractBurnin" scope="studio project" />

The default profile has one burnin, with three items in the **Top** and in the **Bottom** bar. Change the items, for example to a logo, the shot and the frame:

1. An **Image**, with the path of the logo for each platform. Every machine that publishes has to reach it, render nodes too. PNG transparency is kept.
2. A **Text**: `{folder[name]}  {task[name]}  {anatomy[version]}`
3. A **Text**: `{current_frame}`

![The top part of a burnin](assets/premium-burnins/premium-burnins-06.webp)

- **Height** of a bar is a share of the image height: `0.05` is 54 pixels in HD.
- **Stretch** is the share of the width: with `1`, `2` and `1`, the middle item gets half of it. A **Spacer** is an empty item.

The keys for the texts are in [Template keys](../../../reference/addons/premium-burnins/index.md#template-keys).

## Set the style of Premium burnins

**Default Style Options** of a burnin set the font, colors, size and margins of all its items. An item overrides one with **Style option > Override**, for example a larger font for the shot name. The transparency of the bars is the alpha value of **Background color**. See [Default Style Options](../../../reference/addons/premium-burnins/settings.md#default-style-options).

## Use different Premium burnins per task or product

Add a profile for the hosts, task types or products that need other burnins. When several profiles match, the most specific one is used. One profile can also have several burnins, for example one for the studio and one for the client: each makes a review of its own.

## Learn more

- [Premium burnins addon](../../../reference/addons/premium-burnins/index.md)
- [Premium burnins addon settings](../../../reference/addons/premium-burnins/settings.md)
