---
title: Web Publisher tab
sidebar_label: Web Publisher tab
description: "The Web Publisher tab that the Web Publisher addon adds to AYON projects: the batch form with its task, variant, comment, version and upload jobs, the list of published batches with their status, Delete, Restart and Publish task again, and the maintenance mode."
addon: webpublisher
addon_repo: ayon-webpublisher
addon_version: 1.2.6
addon_flags: [licensed]
addon_private: true
verified: 2026-12-31
ui_purpose: "Uploads files for a task as a batch that a studio service publishes, and lists the batches with their status."
ui_location: "Project tab row > Webpublisher"
ui_access: "Every user who can open the project"
sources:
  - https://github.com/ynput/ayon-webpublisher/tree/1.2.6/frontend/src
---

# Web Publisher tab

<PageInfo />

![The Web Publisher tab: Create New Batch on the left with the task /shots/000_logo/000_0010: lighting, the variant Main, an empty comment and version, a green workfile box that allows a single .tvp or .psd upload and a red render box that allows a single .png, .exr, .tiff or .tif sequence, with Clear and Start publishing below; Published Batches on the right with the All users switch](assets/web-publisher-tab.webp)

The tab has the batch form on the left, where a user uploads files for a task as a batch, and the published batches on the right. How the batches are published is described in the [Web Publisher addon](index.md). The **Publish to Web Publisher** web action on a task opens the tab with that task selected.

## Published batches

**Published Batches** lists the batches of the user, grouped by date, with the progress of the upload and the processing. An error says whether the upload failed, with the file, the reason and how many files reached the server, or the publishing after a complete upload.

## Controls and interactions

### Batch form

**Create New Batch** makes one upload by one user for one task:

- **Task**: the task the publish belongs to. Its task type selects the upload jobs.
- **Variant**: the variant of the created products.
- **Comment**: the comment stored with the publish.
- **Version (optional)**: a fixed version number instead of the next free one. Shown to administrators only.
- **Jobs**: upload boxes. Each job has a type and takes the files of that type, for example a workfile box and a render box; the type becomes the product base type of the result. A box that takes sequences accepts several of them, each published as its own product. Below each box, **Allowed** lists what it accepts. A required box is marked **(required)**; the others have **Delete job**, which removes the box from the batch.

The boxes shown for a task come from the **Task type to product base type mapping** of [Collect published files](settings.md#collect-published-files): the entry of the task type of the selected task, or `default_task_type` when none matches. Each entry defines one box: the allowed extensions, whether a sequence or any files are accepted, whether it is required, and its color.

**Start publishing** creates the batch and uploads the files; **Clear** empties the form.

### Batch actions

**All users**, for administrators, shows the published batches of all users. Each batch has these controls:

| Control | Who | What it does |
|---|---|---|
| **Delete** | Users, on their batch whose upload failed before processing or is still pending; administrators, on any batch | Removes the batch and its uploaded files. |
| **Restart** | Administrators | Processes the batch again, when its processing failed or finished. |
| **Publish task again** | Everyone | Starts a new batch for the same task. |

### Maintenance mode

With **Maintenance mode** on in the [settings](settings.md#general), users who are not administrators see **Maintenance Mode Activated** and the **Maintenance message** instead of the tab.

## Related

- [Web Publisher addon](index.md)
- [Web Publisher settings](settings.md)
