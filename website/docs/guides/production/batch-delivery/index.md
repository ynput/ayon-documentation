---
title: "Batch Delivery"
sidebar_label: "Batch Delivery"
description: "How to deliver many AYON versions at once in the client's format with Batch Delivery: pick versions, choose a preset, and follow the jobs."
icon: batch-delivery
help_article: 1653353
guide_for: batch-delivery
---

# Batch Delivery

Forty shots, as ProRes, in Rec.709, with the client's logo and their file names. By tonight. Batch Delivery sends that to your render farm, while you do something else.

:::note

Batch Delivery needs a subscription that includes it, a Deadline farm and Nuke. An admin [sets it up](../../admin/addons/batch-delivery.md) once, with a preset for each client.

:::

## Quick Start

Open a [list](../work-with-lists.md) with the approved versions, or select them on the **Products** page.

In the panel on the right, click **Submit Batch Delivery**.

![The delivery actions](assets/user-guide/user-guide-03.webp)

Choose the preset for this client and confirm. That's all. AYON sends the jobs to the farm, where Nuke converts every shot.

When they're done, you find the results in your project as new versions, usually in a folder of their own, such as `Deliverables`. The files are in the delivery folder on your storage, ready to be sent.

:::tip Does AYON need a specific way of doing things?

It works with **images**: renders and plates. Don't send it models or caches. For those, copy the files with [Deliver versions](../deliver-the-work.md#copy-the-files).

:::

## Walkthroughs

<Cards>
<Card icon="send" title="Deliver and check" href="/docs/guides/production/batch-delivery/user-guide">Choose between a delivery and a transcode, follow the jobs, and find what went wrong.</Card>
<Card icon="tips_and_updates" title="Ideas for your deliveries" href="/docs/guides/production/batch-delivery/handbook">Daily lists, version zero, tidy folders, and a client with their own access.</Card>
</Cards>

## Learn more

- [Batch Delivery addon](../../../reference/addons/batch-delivery/index.md): what the addon adds and how it is set up.
