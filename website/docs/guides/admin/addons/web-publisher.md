---
title: "Setting up the Web Publisher"
sidebar_label: "Web Publisher"
description: "How to set up the AYON Web Publisher: the service with access to your storage, what people can upload per task, and finding errors."
icon: web-publisher
guide_for: web-publisher
---

# Setting up the Web Publisher

Freelancers upload in the browser, and a service in your studio publishes the files. So the service is the part that needs your attention.

You need the Web Publisher addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

**In short**

1. [Start the service](#1-start-the-service-where-your-storage-is) on a machine that reaches your storage.
2. [Choose what can be uploaded](#2-choose-what-can-be-uploaded) for each task type.
3. [Test it](#3-test-it) as a freelancer.

## 1. Start the service where your storage is

The service writes to your project folders, so it has to run **inside your network**, on an [AYON Service Host](../set-up-ayon/service-host.md) that can reach the storage. This is also true if your AYON server is in the cloud.

Press `V` twice and create the service of the Web Publisher. In its advanced settings, add your storage under **storages**, first as the host sees it, and then as the service should:

```
/mnt/share/projects:/mnt/share/projects
```

The second path has to match the Linux root in your project's anatomy.

## 2. Choose what can be uploaded

In the addon's settings, under **Collect published files**, each **task type** has its own boxes. Let's set up compositing:

- A box for the **work file**: product type `workfile`, extension `nk`.
- A box for the **render**: product type `render`, extensions `exr` and `png`, and **Require sequence** on.

That's exactly what the freelancer sees.

![The upload boxes of a task](../../artists/addons/assets/web-publisher/web-publisher-03.webp)

A task type without a mapping has nothing to upload.

Turn on **Sync next publish version**, and the work file and the render always get the same number.

## 3. Test it

Publish a few frames as a user who has only the `artist` or `freelancer` group. Then send people [their guide](../../artists/addons/web-publisher.md).

## When a publish fails

Open the **Event Viewer** by pressing `E` twice, and look for `webpublisher.process`. If that doesn't say enough, there's a log for each publish in the upload folder of the service.

Uploaded files are deleted after the **retention time**, normally seven days. You set it in the addon's settings, together with the folder on the server they're kept in. Before an update, turn on **Maintenance mode**, so nobody loses an upload.

:::note

When the service starts again, it installs AYON inside itself first. The first publish after a restart takes a few minutes longer.

:::

## Learn more

- [Web Publisher addon](../../../reference/addons/web-publisher/index.md) and its [settings](../../../reference/addons/web-publisher/settings.md)
