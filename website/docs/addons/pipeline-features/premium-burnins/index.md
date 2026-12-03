---
title: Premium burnins addon
icon: premium-burnins
sidebar_label: Overview
description: "The AYON Premium burnins addon: the publish plugin that renders configurable top and bottom burnin bars with text, images and spacers onto review media, when it runs and what it produces, the bar layout and styles, the template keys it supports, how it relates to the burnins of Core, and its settings."
addon: premium_burnins
addon_repo: ayon-premium-burnins
addon_version: 0.2.6
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=1.0.0"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-premium-burnins/tree/0.2.6
---

# Premium burnins addon

<AddonInfo />

The Premium burnins addon adds an alternative burnin extractor to publishing. Burnins are overlays, such as dates, names, frame counters and timecodes, drawn onto review media. Where the burnin extractor of Core has a fixed layout, this addon renders a bar at the top and one at the bottom of the frame, each built from a freely ordered list of text, image and spacer items.

## Requirements

- The [3rd party binaries addon](../../essentials/3rd-party-binaries/index.md), for FFmpeg.

## Features

- **Top and bottom bars**: text, image and spacer items with stretch ratios, see [Burnin layout](#burnin-layout).
- **Styles**: alignment, margins, font, color, drop shadow and text box, per definition or per item, see [Burnin layout](#burnin-layout).
- **Template keys**: version, comment, intent, frame range, slate range, running frame and timecode, see [Template keys](#template-keys).
- **Profiles**: burnin definitions chosen per host, product and task, see [Publishing](#publishing).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Add profiles with burnin definitions to [Premium Extract Burnin](settings.md#premium-extract-burnin).
3. Turn off [Extract Burnin](../../essentials/core/settings.md#extract-burnin) of Core for the same products.
4. Make sure the review outputs of [Extract Review](../../essentials/core/settings.md#extract-review) tag the representations with `burnin`.

## Pipeline

### Publishing

:::caution Use one burnin extractor per product
Core's own [Extract Burnin](../../essentials/core/settings.md#extract-burnin) also adds burnins to representations tagged `burnin`. Turn it off, or leave its profiles out, for the products that get premium burnins; otherwise both add burnins to the same review media.
:::

The addon's publish plugin, **Extract burnins (Premium)**, adds burnins to review media during publishing, right after Core makes the review outputs. It has no menus, launcher actions or services.

- **Which products**: the profile that matches the host, product base type, product name, task name and task type of the product is used. Without a matching profile, or with no burnin definitions in it, the product gets no premium burnins.
- **Which representations**: only representations with the `burnin` tag, which the review output definitions of Core set. Files that FFmpeg can't read directly are converted first.
- **Output**: each burnin definition of the profile makes one new representation, with the definition **Name** added to the file name. With more than one definition, the representation names also get the definition name. The representation without burnins is replaced.
- **Frame range**: the frames including handles, unless the representation has the `no-handles` tag. With a slate, the range starts one frame earlier.

### Burnin layout

Each burnin definition has a **Top** and a **Bottom** bar. A bar has a height, as a ratio of the video height, and an ordered list of items:

- **Text**: a text with optional template keys.
- **Image**: an image file from a multiplatform path, scaled down when it is larger than the bar.
- **Spacer**: empty space.

Each item has a **Stretch** integer. The width of an item is its stretch divided by the sum of the stretch values of all items in the bar, so items with stretch 1, 2 and 1 take one quarter, one half and one quarter of the width. Text and image items take their style from the **Default Style Options** of the definition, or override it per item: alignment and margins, and for text the font color, size and file, a drop shadow and a text box behind the text. The shadow offsets are ratios of the font size, so the shadow scales with the output resolution; the text box doesn't move the text.

<!-- screenshot: review frame with a top and a bottom premium burnin bar -->

### Template keys

Text items are formatted with the data of the instance. Besides the keys of the anatomy data (for example `{yy}`, `{mm}`, `{dd}`, `{username}`, `{folder[name]}`, `{anatomy[version]}`), the addon adds:

- `version`: the version number of the publish.
- `comment`: the publish comment, only when it is filled.
- `intent`: the label of the selected publish intent, or empty.
- `representation`: the name of the processed representation.
- `camera_name`: the camera name of the representation, when it has one.
- `frame_start`, `frame_end`, `duration`: the frame range and length (including handles unless `no-handles`).
- `slate_frame_start`, `slate_frame_end`, `slate_duration`: the same values with the slate frame.
- `current_frame`: the frame number of each frame, evaluated while rendering.
- `timecode`: the running timecode, evaluated while rendering.
- `source_timecode`: the timecode from the metadata of the source video, when present.

Host integrations can add keys of their own through the `burninDataMembers` data of the instance, for example camera data.


## Settings

<SettingLocation uri="ayon+settings://premium_burnins" scope="studio project" />

The settings are the profiles of the **Premium Extract Burnin** plugin with their burnin definitions: the default style options, and the items of the top and bottom bars. They can be overridden per project. See the [settings page](settings.md).

## Related

- [Core addon settings: Extract Burnin](../../essentials/core/settings.md#extract-burnin)
- [Slater addon](../slater/index.md)
- [Publishing](../../../pipeline/publishing.md)
