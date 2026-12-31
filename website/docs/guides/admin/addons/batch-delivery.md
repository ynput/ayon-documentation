---
title: "Set up Batch Delivery"
sidebar_label: "Batch Delivery"
description: "How to set up AYON Batch Delivery: the addon with Deadline and Nuke, the DeadlineSubmitter service, a delivery template in the anatomy, a transcoding preset, a delivery preset, and the automatic transcoding of publishes, which is on by default."
icon: batch-delivery
help_article: 9181441
guide_for: batch-delivery
---

# Set up Batch Delivery

Batch Delivery converts published versions with Nuke on the farm, and names them for the client. To set it up:

1. [Add the Batch Delivery addon to the production bundle](#add-the-batch-delivery-addon-to-the-production-bundle), with Deadline and Nuke.
2. [Start the DeadlineSubmitter service of Batch Delivery](#start-the-deadlinesubmitter-service-of-batch-delivery).
3. [Turn off or limit the automatic transcoding of Batch Delivery](#turn-off-or-limit-the-automatic-transcoding-of-batch-delivery). By default, every publish with an `exr` starts a transcode.
4. [Add a delivery template for Batch Delivery](#add-a-delivery-template-for-batch-delivery): where the files go, and their names.
5. [Add a transcoding preset to Batch Delivery](#add-a-transcoding-preset-to-batch-delivery): how the files are converted.
6. [Add a delivery preset to Batch Delivery](#add-a-delivery-preset-to-batch-delivery): which files go to the client, and how.

## Add the Batch Delivery addon to the production bundle

Install the **Batch Delivery** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md). It also needs the [Deadline](deadline.md), [Nuke](../applications/nuke.md) and Applications addons in the same bundle, and Nuke on the farm.

## Start the DeadlineSubmitter service of Batch Delivery

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create the service `DeadlineSubmitter` of the **Batch delivery** addon, with the addon version of the production bundle. It runs on an [AYON Service Host](../set-up-ayon/service-host.md).

The host has to reach the Deadline web service. The pool, group and priority of the jobs are in the [Deadline submitter](../../../reference/addons/batch-delivery/settings.md#deadline-submitter) settings.

## Turn off or limit the automatic transcoding of Batch Delivery

<SettingLocation uri="ayon+settings://batchdelivery/publish" scope="studio project" />

**Integrate Enroll Offloaded Transcoding** submits a transcode for the versions that are published. It's on by default, and its profile matches every publish with an `exr` representation.

- To not transcode automatically, turn off **Enable**.
- To limit it, set the task types and product base types in the profile, and choose the **Linked transcoding preset**.
- To let artists decide, turn on **Optional** and turn off **Active**.

In **Extract Offloaded Transcoding**, set **Nuke variant** to the Nuke that the farm uses, as `<application>/<variant>`: `nukex/16-0` for one variant, or `nukex/16.*` for the highest 16. The default is `nuke/.*`.

## Add a delivery template for Batch Delivery

Keep deliveries away from the production files. In the **Anatomy** of the project, add a root, for example `deliverables` with the path `P:/deliverables`. Then add a template under **Templates > Delivery**, for example `Client_A`, with the naming rules of the client:

```text title="Directory"
{root[deliverables]}/{project[name]}/{hierarchy}/{folder[name]}/{product[name]}/{@version}
```

```text title="File"
{project[code]}_{folder[name]}_{product[name]}_{@version}<_{output}><.{@frame}>.{ext}
```

## Add a transcoding preset to Batch Delivery

<SettingLocation uri="ayon+settings://batchdelivery/transcoding_presets" scope="studio project" />

Add a preset, for example `prores_rec709`, with one job:

- **Output extension**: `mov`
- **Processing backend**: **Via Nuke - transcoder** builds the Nuke script from the settings, such as a resize and a target colorspace. **Via Nuke - template builder** uses a Nuke script of yours, with exactly one Read and one Write node.

![A transcoding preset](assets/batch-delivery/batch-delivery-04.webp)

Test it with **Submit Batch Transcode** on one shot: it uses only this preset. The fields are in [Transcoding presets](../../../reference/addons/batch-delivery/settings.md#transcoding-presets).

## Add a delivery preset to Batch Delivery

<SettingLocation uri="ayon+settings://batchdelivery/delivery_presets" scope="studio project" />

People choose this preset when they deliver, so name it after the client. In its delivery job, set:

- **Anatomy template name**: the delivery template, `Client_A`. The default, `delivery_template`, doesn't exist in the anatomy until you add it.
- **Version distribution type**: whether the client gets its own version numbers or the ones of the studio.
- **Product name**: a pattern for the products, for example `renderCompositing.*`.
- **Representation name**: the files to start from, for example `exr`.
- **Linked transcoding preset**: `prores_rec709`.

![A delivery preset](assets/batch-delivery/batch-delivery-16.webp)

By default, the result is published under the folder and task of its source. **Publish result to new folder** puts it into a folder of its own, see [Ideas for your deliveries](../../production/batch-delivery/handbook.md#keep-the-clients-files-apart). The fields are in [Delivery presets](../../../reference/addons/batch-delivery/settings.md#delivery-presets).

Deliver one shot first, and check its name, folder and colors.

## When Batch Delivery sends nothing to Deadline

Check on the Services page that `DeadlineSubmitter` runs, and that its host can open the address of the Deadline web service. The log of the service shows when the connection was refused.

## Learn more

- [Batch Delivery addon](../../../reference/addons/batch-delivery/index.md)
- [Batch Delivery addon settings](../../../reference/addons/batch-delivery/settings.md)
