---
title: "Set up the Web Publisher"
sidebar_label: "Web Publisher"
description: "How to set up the AYON Web Publisher for freelancers: the addon, the Webpublisher service on a host in the studio with the project storage, the files that each task type accepts, and what to check when a publish fails."
icon: web-publisher
guide_for: web-publisher
---

# Set up the Web Publisher

To let freelancers publish files in the browser:

1. [Add the Web Publisher addon to the production bundle](#add-the-web-publisher-addon-to-the-production-bundle).
2. [Start the Webpublisher service in the studio network](#start-the-webpublisher-service-in-the-studio-network), with the project storage mounted.
3. [Choose which files the Web Publisher accepts](#choose-which-files-the-web-publisher-accepts), for each task type.
4. [Give freelancers access to the Web Publisher](#give-freelancers-access-to-the-web-publisher).

## Add the Web Publisher addon to the production bundle

Install the **Web Publisher** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Start the Webpublisher service in the studio network

The service publishes the uploaded files to the project storage. So it has to run on an [AYON Service Host](../set-up-ayon/service-host.md) in the studio network that can reach the storage, also when the AYON server is on Ynput Cloud.

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service**. Choose the host in the studio, the addon **Webpublisher** with the version of the production bundle, and the service `Webpublisher`. In the advanced settings, mount the storage under **Storages**, as `<path on the host>:<path in the container>`:

```text
/mnt/share/projects:/mnt/share/projects
```

The second path has to be the **Linux** root of the projects, as set in the anatomy.

The launcher version of the bundle needs a Linux installer on the server: the service downloads it when it starts.

## Choose which files the Web Publisher accepts

<SettingLocation uri="ayon+settings://webpublisher/publish/CollectPublishedFiles" scope="studio project" />

Each task type has its own upload boxes. Four entries are there by default, and `default_task_type` is used for the task types without one. For example, for `Compositing`:

| Box | Resulting product base type | Extensions | Require sequence |
|---|---|---|---|
| Work file | `workfile` | `aep` | Off |
| Render | `render` | `png`, `exr`, `tiff`, `tif` | On |

So a studio that comps in Nuke has to add `nk` to the extensions of the work file.

![The upload boxes of a task](../../artists/addons/assets/web-publisher/web-publisher-03.webp)

Turn on **Sync next publish version** to give all products of an upload the same version. The fields are in [Collect published files](../../../reference/addons/web-publisher/settings.md#collect-published-files).

## Give freelancers access to the Web Publisher

Create a user for each freelancer, with an access group that gives them only what they need, see [Control access](../control-access.md). Test it with such a user before you invite people. The guide for them is [Web Publisher](../../artists/addons/web-publisher.md).

## When a Web Publisher publish fails

<SettingLocation uri="ayon+settings://webpublisher" scope="studio" />

- **The publish has an error**: open the [Event Viewer](../../../reference/web-ui/event-viewer.md) (press `E` twice), and look for `webpublisher.process`.
- **The event doesn't say enough**: set **Copy failed logs to studio drive** to a folder on the storage, for example `{root[work]}/webpublisher_logs`. The logs of failed publishes are copied there.
- **The first publish after a restart is slow**: the service downloads the launcher and the addons when it starts.

Uploads are kept for **Retention time (days)**, 7 by default. Before an update, turn on **Maintenance mode**: only admins can upload then.

## Learn more

- [Web Publisher addon](../../../reference/addons/web-publisher/index.md)
- [Web Publisher addon settings](../../../reference/addons/web-publisher/settings.md)
