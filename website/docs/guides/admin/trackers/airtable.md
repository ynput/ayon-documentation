---
title: "Connect Airtable"
sidebar_label: "Airtable"
description: "How to connect AYON with Airtable to keep version statuses in step: the token, the table, the services and the field mapping."
icon: airtable
help_article: 5634320
guide_for: airtable
---

# Connect Airtable

If your producers keep their overview in Airtable, AYON can add a record for every new version there, and keep its status the same on both sides.

You need the Airtable addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

## 1. Prepare your table

You need a base with a table that has a field for each thing AYON will write: the project, the product, the version, the status and the tags. You can choose the names of the fields.

The **options** matter more. The options of the status field have to be spelled exactly like the statuses in AYON.

## 2. Connect it

Create a personal access token in Airtable, and store it as a [secret](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).

In the settings of the Airtable addon, enter the names of the base and the table, and choose the secret. Then fill in the **attribute mapping**, which says which of your fields is which.

## 3. Start the services

Press `V` twice and create the **leecher**, the **processor** and the **transmitter**. Use the addon version from your production bundle. They need an [AYON Service Host](../../../reference/ayon/deployment/ash.md) with access to the internet.

If you only want to send versions to Airtable, and nothing back, the transmitter is enough.

## 4. Choose the projects

Every project is sent to Airtable, until you say otherwise. For those that shouldn't be, turn off the attribute **airtablePush** in the project's anatomy.

## Assignees are missing?

Airtable only lets AYON write to user fields with an Enterprise plan.

## Learn more

- [Airtable addon](../../../reference/addons/airtable/index.md) and its [settings](../../../reference/addons/airtable/settings.md)
