---
title: "Setting up Batch Delivery"
sidebar_label: "Batch Delivery"
description: "How to set up Batch Delivery in AYON: the service, a place for the files, a transcoding preset and a delivery preset, step by step."
icon: batch-delivery
help_article: 9181441
guide_for: batch-delivery
---

# Setting up Batch Delivery

A delivery answers three questions: **how** is it converted, **where** do the files go, and **which** versions does it take? Each has its own setting. Let's set them up for one client.

You need the Batch Delivery, the Deadline and the Nuke addon in your production bundle, see [Install and update addons](../install-and-update-addons.md), and Nuke on the farm.

**In short**

1. [Start the service](#1-start-the-service) that talks to Deadline.
2. [Add a delivery template](#2-make-a-place-for-the-files) to the project's anatomy: where the files go, and their names.
3. [Add a transcoding preset](#3-say-how-its-converted): how they're converted.
4. [Add a delivery preset](#4-put-it-together) for the client, which puts it all together.

## 1. Start the service

Press `V` twice and create the **Deadline Submitter** service. It needs an [AYON Service Host](../set-up-ayon/service-host.md) that can reach your Deadline web service.

The pool, the group and the priority of its jobs are in the addon's settings, under **Deadline submitter**.

## 2. Make a place for the files

Keep deliveries away from your production files. In the project's **Anatomy**, add a root called `deliverables`, for example `P:/deliverables`.

Then add a template under **Templates → Delivery**, and call it `Client_A`:

- **Directory:** `{root[deliverables]}/{project[name]}/{hierarchy}/{folder[name]}/{product[name]}/{@version}`
- **File:** `{project[code]}_{folder[name]}_{product[name]}_{@version}<_{output}><.{@frame}>.{ext}`

The client's naming rules go here.

## 3. Say how it's converted

In the addon's settings, add a **transcoding preset**, such as `prores_rec709`. Set the output extension to `mov`, and choose how Nuke does it:

- **Transcoder:** you describe the steps in the settings, such as a resize and a target color space. Good for simple conversions.
- **Template builder:** you give it a Nuke script with **one Read and one Write node**. Good if a compositor should decide what happens.

![A transcoding preset](assets/batch-delivery/batch-delivery-04.webp)

To choose the Nuke version, write it as in the Applications settings: `nukex/16-06`, or `nukex/16.*` for the newest 16.

**Test it now.** Run **Submit Batch Transcode** on one shot. It only uses this preset, so if something's wrong, you know where.

## 4. Put it together

Add a **delivery preset** with the name of the client, because that's what people will choose from.

- **Anatomy template:** `Client_A`.
- **Versions:** should the client get their own count, starting at 1? Or the same number as yours?
- **Which products:** a pattern, such as `renderCompositing.*`.
- **Which file:** the representation to start from, usually `exr`.
- **Transcoding preset:** `prores_rec709`.

![A delivery preset](assets/batch-delivery/batch-delivery-16.webp)

Under **Hierarchy options**, you can publish the results to a separate folder. [Ideas for your deliveries](../../production/batch-delivery/handbook.md#keep-the-clients-files-apart) shows what that looks like.

Then deliver one shot, and look at everything: the name, the folder, the color.

## Convert during a publish

To make a format automatically, turn on **Integrate Enroll Offloaded Transcode**, and add a profile with the task type and the preset. If artists should decide, make it **optional**.

## Nothing arrives in Deadline?

Check that the service is running, and that its machine can open the address of your Deadline web service. The log of the service says if the connection was refused.

## Learn more

- [Batch Delivery settings](../../../reference/addons/batch-delivery/settings.md): every option and template key.
