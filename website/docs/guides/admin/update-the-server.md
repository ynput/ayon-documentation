---
title: "Update the server"
sidebar_label: "Update the server"
description: "How to update a self-hosted AYON server: back up, update, check, and roll back if something goes wrong."
help_article: 8064216
---

# Update the server

If Ynput hosts your server, you can skip this page, because it's done for you.

If you host it yourself, the server is one part of AYON, and the [addons](install-and-update-addons.md) are another. You update them separately. Update the server first, since new addons may need it.

## Back up first

:::danger

Never skip this. An update can change the database, and then the old server can't read it anymore. Without a backup, there's no way back.

:::

[Back up the server](set-up-ayon/on-premise.md#how-to-back-up-and-restore-projects-or-the-whole-server), and check that the file is really there.

## Update

Choose a time when nobody's working. In the folder of your AYON Docker setup, run:

```bash
git pull origin main
docker compose pull
docker compose up -d
```

It takes a minute or two. Then sign in, open a project, and start an application from a workstation.

You get the latest version. To choose another one, set `AYON_STACK_SERVER_TAG` in the `.env` file, see [Server configuration](../../reference/server/configuration.md#environment-variables).

## Go back

1. Set the **old version** of the server in `AYON_STACK_SERVER_TAG`.
2. Run `docker compose up -d` again.
3. **Restore the backup.** The old version alone isn't enough.

## What else may need an update

- **Render farm plugins:** the Deadline and Royal Render plugins are installed on the farm by hand, so they don't update with the addon. See [Setting up Deadline](addons/deadline.md).
- **Services:** create them again when their addon has a new version.
