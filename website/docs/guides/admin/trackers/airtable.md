---
title: "Connect Airtable"
sidebar_label: "Airtable"
description: "How to connect Airtable to AYON to sync version statuses: the Airtable addon, the table and its fields, the access token, the leecher, processor and transmitter services, and the projects that are sent."
icon: airtable
help_article: 5634320
guide_for: airtable
---

# Connect Airtable

The addon adds a record to an Airtable table for each new AYON version, and syncs the version statuses in both directions. To connect Airtable with AYON:

1. [Add the Airtable addon to the production bundle](#add-the-airtable-addon-to-the-production-bundle).
2. [Prepare the Airtable table](#prepare-the-airtable-table), with the statuses and task types of AYON as options.
3. [Set the Airtable base and token in AYON](#set-the-airtable-base-and-token-in-ayon).
4. [Map the Airtable fields](#map-the-airtable-fields).
5. [Start the Airtable services](#start-the-airtable-services): `leecher`, `processor` and `transmitter`.
6. [Choose the AYON projects that are sent to Airtable](#choose-the-ayon-projects-that-are-sent-to-airtable). All are by default.

## Add the Airtable addon to the production bundle

Install the **Airtable** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Prepare the Airtable table

One table takes the versions of all projects. It needs a field for the project, the product name, the version, the version ID, the status and the task type. Their names are free.

The options have to be spelled as in AYON: those of the status field like the statuses of the projects, and those of the task type field like the task types.

## Set the Airtable base and token in AYON

<SettingLocation uri="ayon+settings://airtable/service_settings" scope="studio" />

1. Create a personal access token in Airtable, and store it as a [secret](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).
2. Set **Base Name** and **Table Name**, and choose the secret in **Airtable's Script api key**.

The services don't start before the base and the token are set. They read the studio settings only, so project overrides have no effect.

## Map the Airtable fields

<SettingLocation uri="ayon+settings://airtable/attribute_maps" scope="studio" />

Set the name of the field in your table for each value. These are the defaults:

| Setting | Airtable field |
|---|---|
| **Project Name** | `Project` |
| **Product Name** | `VFX_ID` |
| **Version** | `V` |
| **Version ID** | `VersionId` |
| **Status** | `Status` |
| **Tags**, for the task type | `Types` |

A value with an empty setting isn't written. **Assignee** has no effect, since assignees aren't synced.

## Start the Airtable services

On the [Services](../../../reference/web-ui/services.md) page (press `V` twice), click **New service** and create `leecher`, `processor` and `transmitter` of the **Airtable** addon, with the addon version of the production bundle. They run on an [AYON Service Host](../set-up-ayon/service-host.md).

The host needs access to the internet. To only send versions to Airtable, without statuses coming back, the `transmitter` is enough.

## Choose the AYON projects that are sent to Airtable

The project attribute `airtablePush` is on by default. Turn it off in the anatomy of the projects that shouldn't be sent.

:::caution Before you turn it on
- An update from AYON replaces the whole Airtable record. Fields that are not in the attribute mapping lose their value, so keep other data in another table.
- Publishing editorial products fails while the Airtable addon 0.1.1 is in the bundle.
:::

## Learn more

- [Airtable addon](../../../reference/addons/airtable/index.md): what is synced, and its limits.
- [Airtable addon settings](../../../reference/addons/airtable/settings.md)
