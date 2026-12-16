---
title: Cloud deployment
sidebar_label: Cloud
description: "AYON Cloud hosting: an AYON server run by Ynput, how it runs, how it differs from self hosting, what can be configured when it is created and what Ynput manages."
verified: 2026-11-05
sources:
  - https://help.ayon.app/en/help/articles/6619325-getting-started-with-ayon-cloud-hosted
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/background/log_collector.py
---

# Cloud deployment

Cloud hosting means the studio's AYON server runs on [Ynput Cloud](../../ynput-cloud/index.md) and is managed by the Ynput team. The studio gets its own isolated server on a dedicated domain, connected to the subscription the studio chooses, with updates, maintenance and backups handled by Ynput. The alternative is [on-premise deployment](on-premise.md): the studio runs the server on its own machines and connects it to a subscription. Both run the same AYON.

:::tip Step-by-step guide

[AYON on Cloud: A Complete Studio Walkthrough](https://help.ayon.app/en/help/articles/0358916-ayon-on-cloud-a-complete-studio-walkthrough) in the AYON help center goes from a new cloud server to a running production: preparing the server and its users, creating projects, bundles and addons, the pipeline and the artist workflow, and delivery.
:::

## How a cloud server runs

| Area | Cloud hosting |
|---|---|
| Server | A secure AYON server on its own domain, `<name>.ayon.app`, with HTTPS, created from an organization on Ynput Cloud. Servers are isolated from each other. |
| Infrastructure | Scales with load, for example many artists uploading review files at the same time. |
| Updates | Applied by Ynput on a schedule that is announced to the studio beforehand. An update that conflicts with an older custom studio tool can be rolled back with Ynput's help. |
| Backups | Automatic. The database can be restored to an earlier point with Ynput's help. |
| AYON Service Host | One [AYON Service Host](ash.md) runs in the cloud next to the server, for the services of addons. More can be run on the studio's own machines. |
| Email | Sent through Ynput servers, so no SMTP configuration is needed. |
| Monitoring | Server monitoring by Ynput. |
| Storage | Server storage for the database and the addons, also used as temporary storage by web publishing, and media storage for the reviewables, thumbnails and comment attachments uploaded to the server, usually the largest part of the data. |

## Addons and logs on a cloud server

- **Addons:** the official addons are installed from the [Market](../web-ui/market.md). Uploading custom addons is turned off by default and can be turned on by contacting Ynput support.
- **Logs:** the server's events and log messages are in the [Event Viewer](../web-ui/event-viewer.md). Ynput support can help with anything deeper.

## Create a cloud server

A cloud server is created from an organization on [Ynput Cloud](../../ynput-cloud/index.md), which also manages its subscription, seats and billing.

## Related

- [On-premise deployment](on-premise.md)
- [AYON Service Host](ash.md)
- [Ynput Cloud](../../ynput-cloud/index.md)
