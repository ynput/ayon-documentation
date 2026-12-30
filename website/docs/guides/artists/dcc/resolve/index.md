---
title: "Working with DaVinci Resolve"
sidebar_label: "DaVinci Resolve"
description: "How to work with AYON in DaVinci Resolve: turn your first clip into a shot, and find the walkthroughs for whole timelines, editorial packages and loading."
icon: resolve
help_article: 9472845
guide_for: resolve
---

# Working with DaVinci Resolve

AYON turns the clips of your timeline into shots with plates, and brings published shots back into your edit. From Resolve 21 on, you need the Studio version.

## Quick Start

Start Resolve from the AYON launcher, on your editorial task. AYON remembers that task, and calls it your **context**. Save your project with the Workfiles tool in the **AYON** menu.

Let's turn one clip into a shot. Put a clip on a track called `main`, and set its clip color to **Chocolate**. That's how you tell AYON which clips you mean.

Open **AYON → Create...** and choose **Create Publishable Clip**. Look at the name the shot will get, and click **Create**. Your clip turns **Pink** and gets a marker, so you know AYON has it.

Open **AYON → Publish...** and click **Publish**. Your project now has a new shot, with its length and its plate. What you publish is called a **product**, and each publish adds a new version of it.

![Setting the clip color to Chocolate](../assets/resolve/resolve-01.webp)

:::tip Does AYON need a specific way of doing things?

Only when you publish shots, and then two things matter: the **clip color** says which clips, and the **track name** says what they are. A clip on the track `main` becomes `plateMain`. How you edit is up to you.

:::

## Walkthroughs

<Cards>
<Card icon="content_cut" title="Turn a timeline into shots" href="/docs/guides/artists/dcc/resolve/turn-a-timeline-into-shots">Create shots with names, handles and previews, and stack several plates in one shot.</Card>
<Card icon="inventory_2" title="Share the edit" href="/docs/guides/artists/dcc/resolve/share-the-edit">Publish the whole timeline as a package that someone else can open and continue.</Card>
<Card icon="input" title="Load shots into your edit" href="/docs/guides/artists/dcc/resolve/load-shots">Bring published plates and renders into the media pool or onto the timeline, and update them.</Card>
</Cards>

## Learn more

- [DaVinci Resolve addon](../../../../reference/addons/resolve/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/resolve/pipeline.md): every product, loader and publish check.
