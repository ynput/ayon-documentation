---
title: "Pass effects to Nuke in Hiero and Nuke Studio"
sidebar_label: "Pass effects to Nuke"
description: "How to publish soft effects such as grades, retimes and transforms from Hiero to Nuke with AYON."
icon: hiero
---

# Pass effects to Nuke

If you've graded or retimed a shot in Hiero, the compositor shouldn't have to guess how. AYON publishes your **soft effects** next to the plate.

## Publish the effects

There's nothing extra to create. Add your effects to the clip, or on a track above it, and publish the plate. AYON finds effects such as `Timewarp`, `OCIOFileTransform` and `Text`, and publishes them as an **effect** product.

The plate itself stays untouched, so the compositor gets the original pixels and your look separately.

<Embed src="https://www.youtube-nocookie.com/embed/HzZDdtII5io" title="Video: Publishing effects from Hiero to Nuke" height="420px" />

**Don't want to share them?** Set **Publish clip effects** on the plate to **Ignore Effects** in the Publisher. **Publish Only Effects** does the opposite, and leaves out the plate.

![The effects option of a plate](../assets/hiero/hiero-11.webp)

What happens on the other side is in [Effects from Hiero](../nuke/effects-from-hiero.md) in the Nuke guide.
