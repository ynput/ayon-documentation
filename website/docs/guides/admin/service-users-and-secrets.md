---
title: "Service users and secrets"
sidebar_label: "Service users and secrets"
description: "How to create a service user and API key in AYON for scripts and services, and store passwords and tokens as secrets."
help_article: 3701069
---

# Service users and secrets

Scripts and services also have to sign in to AYON. Don't give them your own account. When you leave or change your password, they'd stop working.

## Make a key for a script

Press `U` twice and click **Add Service User**. Give it a name that says what it's for, such as `render-reports`, and generate a key.

**Copy the key now.** AYON shows it only once. If you lose it, you can't look it up, but you can generate a new one.

Your script usually reads it from the variable `AYON_API_KEY`, together with `AYON_SERVER_URL`.

:::caution

A service user can do almost anything on your server. Treat its key like a password: never put it in a repository or a chat.

:::

Make one service user for each purpose. If a key gets out, you only have to replace that one.

## Keep passwords out of the settings

Addons need passwords and tokens, for example for ftrack or Slack. If you typed them into the settings, everyone who can read the settings could read them.

Go to **Secrets** in the studio settings, add a name and a value, and click **Add**.

![The Secrets page](../../reference/web-ui/assets/studio-secrets/page.webp)

In the addon's settings, you then choose the secret by its **name**. Managers can do that without ever seeing the value.

When a password changes, change it here, and restart the services that use it.
