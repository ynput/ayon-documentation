---
title: "Working with Hiero and Nuke Studio"
sidebar_label: "Hiero and Nuke Studio"
description: "How to work with AYON in Hiero and Nuke Studio: turn your first clip into a shot, and find the walkthroughs for whole timelines, effects and loading."
icon: hiero
help_article: 0417137
guide_for: hiero
---

# Working with Hiero and Nuke Studio

AYON turns the clips of your timeline into shots with plates, audio and effects, and brings published shots back into your edit. Hiero and Nuke Studio work the same, so this guide just says Hiero.

## Quick Start

Start Hiero from the AYON launcher, on your editorial task. AYON remembers that task, and calls it your **context**. Save your project with **AYON → Work Files...**.

Let's turn one clip into a shot. Put a clip on a track called `main`, select it, open **AYON → Create...** and choose **Create Publishable Clip**. Look at the name the shot will get, and click **Create**. The clip gets an AYON tag, so you can see that AYON knows it.

Click **Publish**, and your project has a new shot, with its length and its plate. What you publish is called a **product**, and each publish adds a new version of it.

:::tip Does AYON need a specific way of doing things?

Only when you publish shots: **name your tracks** after what's on them, because the name ends up in the product. A clip on `main` becomes `plateMain`. Use only letters and numbers, without spaces.

:::

## Walkthroughs

<Cards>
<Card icon="content_cut" title="Turn a timeline into shots" href="/docs/guides/artists/dcc/hiero/turn-a-timeline-into-shots">Create shots with names, handles and previews, and stack several plates in one shot.</Card>
<Card icon="auto_awesome" title="Pass effects to Nuke" href="/docs/guides/artists/dcc/hiero/pass-effects-to-nuke">Publish grades, retimes and transforms with the plate, so comp starts from your look.</Card>
<Card icon="video_library" title="Assemble the edit" href="/docs/guides/artists/dcc/hiero/assemble-the-edit">Load published shots onto a timeline, and update them as the work progresses.</Card>
</Cards>

## Learn more

- [Hiero and Nuke Studio addon](../../../../reference/addons/hiero/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/hiero/pipeline.md): every product, loader and publish check.
