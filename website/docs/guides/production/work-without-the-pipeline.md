---
title: "Work without the pipeline"
sidebar_label: "Work without the pipeline"
description: "How to upload movies and images as versions in the AYON web app, for vendors, freelancers and studios without the AYON pipeline."
help_article: 3889290
---

# Work without the pipeline

You don't need anything installed to track work in AYON. Drop a movie on a shot, and it's a version that can be reviewed, commented on and approved.

It's made for vendors, for freelancers at home, and for studios that have their own pipeline, or none.

## Upload a version

Open the task or the shot, and drop the file on the panel on the right.

![Uploading a version](../../reference/web-ui/assets/upload-version/dialog-new.png)

Give the product a name the first time, for example `animation`. The next time, AYON recognizes it and counts up. If the file is called `..._v003`, it starts at 3.

Then set the task to **Pending review**, and whoever follows it knows there's something to see.

**Several angles of the same thing?** Drop them together. They become one version with several clips.

:::tip The movie doesn't play?

AYON shows your file as it is, and doesn't convert it. So it has to be in a format that browsers can play. An MP4 with H.264 always works. See the [supported formats](../../reference/web-ui/web-viewer.md).

:::

## Run a whole production this way

Everything in these production guides works with uploads: shots, tasks, planning, reviews with clients, reports. The artists do two things:

1. Drag their task to **In progress** on their **Tasks** page.
2. Drop a movie on it when it's ready, and set it to **Pending review**.

## Know what you don't get

An uploaded movie is there **to be watched**. It's stored on the AYON server, and not in your project folders. So nobody can load it in Maya or Nuke, and the delivery tools don't see it.

If the file itself matters, for example a plate from a client, publish it with the [Tray Publisher](../artists/addons/tray-publisher/index.md), or the [Web Publisher](../artists/addons/web-publisher.md) for people outside the studio.

What else changes when you add the pipeline is in [What the pipeline brings to a production](../../reference/pipeline/for-production.md).

## Remove an upload

On the **Products** page, right-click the version and delete it. If it was the only one, delete the product as well.
