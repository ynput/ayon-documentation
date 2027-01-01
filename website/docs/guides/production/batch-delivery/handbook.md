---
title: "Ideas for your deliveries"
sidebar_label: "Ideas for your deliveries"
description: "Ways to use Batch Delivery: daily lists, deliveries during a client review, version zero, separate folders, and client access."
icon: batch-delivery
help_article: 8965048
---

# Ideas for your deliveries

## Send dailies from one list

Make a list called *Dailies* and add the versions as they come in. In the evening, select them in the list and submit the delivery. Tomorrow, you use the same list again.

![Delivering from a list](assets/handbook/handbook-02.webp)

## Deliver during the review

If the client approves a shot in a review session, you don't have to write it down. Click the delivery action right there in the panel, and the shot is on its way before the meeting is over.

## Keep the client's files apart

Your project is full of tests and half-finished versions. A client's delivery shouldn't be somewhere among them.

In the preset, an admin can send everything to its own branch. There are two styles:

- **Flat:** `Deliverables/sq01_sh010`
- **Like your project:** `Deliverables/sq01/sh010`

![Deliverables in their own folder](assets/handbook/handbook-06.webp)

They can also use a task of their own, so nobody mixes up your comp with what you've sent.

## Start at version zero

Some clients want the first delivery to be `v000`, for example for untouched plates. AYON normally starts at one. An admin can change that only for deliveries: in the **Core** settings under **Version start**, add a rule for the host `batchdelivery` and set it to `0`.

## Let the client in

If your client wants to look at things on their own, give them access to that one branch.

Make an access group for them that can only read `/Deliverables`, and can't create or change anything. Then add their user to the project with it. When they sign in, the rest of the project doesn't exist for them.

![What the client sees](assets/handbook/handbook-17.webp)

[Control access](../../admin/control-access.md) explains the groups. If they only need to give feedback, a [review session](../review-with-clients.md) is simpler, and needs no account.

## Convert everything automatically

If somebody needs an MP4 of every comp, nobody should have to remember it. An admin can turn on the transcode for all publishes of a department.
