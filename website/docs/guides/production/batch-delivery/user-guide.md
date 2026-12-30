---
title: "Deliver and check"
sidebar_label: "Deliver and check"
description: "How to use Batch Delivery: delivery or transcode, submitting from AYON, the Publisher or ftrack, following jobs and checking results."
icon: batch-delivery
help_article: 0910045
---

# Deliver and check

## Delivery or transcode?

There are two actions, and they put the result in different places:

- **Submit Batch Delivery** makes a **new version** somewhere else, for example in a folder for the client. Use it for real deliveries.
- **Submit Batch Transcode** adds **another format to the same version**. Use it if you only need an MP4 of a render, or to try out a preset.

![A delivery and a transcode](assets/user-guide/user-guide-01.webp)

If you're not sure about a preset, transcode one shot first and look at it. It's quicker than sending forty wrong ones.

## Other ways to start

**While publishing.** Your studio can add the transcode to the Publisher. If it's switched on there, it runs by itself after the publish.

**From ftrack.** Run the action on a version list. It only takes versions with a note that has a certain label, such as *To client*. Ask your admin which one you use.

## Follow it

Every shot is a normal job in **Deadline**, so look there first. You can also restart a job there.

Admins and managers can use AYON's **Event Viewer** too, and search for `ayon.batchdelivery.offload_process.job`. It still knows about a job after it was deleted in Deadline.

If a job stays on *pending* there forever, somebody probably suspended or deleted it on the farm.

## Check the result

Finished means that the files are where they belong. It doesn't mean they look right. Before you send them, open a few:

- Is the **color** right, next to the original?
- Are the **first and last frame** the ones you expect?
- Do the **burn-ins** show the right shot and version?

If something's off, the preset needs a change, so tell your admin what you see.
