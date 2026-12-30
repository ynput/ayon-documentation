---
title: Ynput Cloud addon
icon: ynput
sidebar_label: Overview
description: "The AYON Ynput Cloud addon: sign-in to an AYON server with a Ynput Cloud account, how users are created and given their access level, the remote support access for the Ynput team, its callback endpoint and its settings."
addon: ynputcloud
addon_repo: ayon-cloud-addon
addon_category: server-features
addon_version: 1.1.1
addon_surfaces: [server, settings]
addon_flags: [licensed, power-feature, cloud-only]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-cloud-addon/tree/1.1.1
---

# Ynput Cloud addon

<AddonInfo />

The Ynput Cloud addon lets users sign in to an AYON server with their [Ynput Cloud](../../ynput-cloud/index.md) account, and can let the Ynput support team sign in to the server. It is for servers connected to Ynput Cloud.

## Requirements

- The server connected to a Ynput Cloud account, with **Connect to Ynput Cloud**, see [Connecting to Ynput Cloud](../../ayon/web-ui/market.md#connecting-to-ynput-cloud).
- The addon in the production bundle: it is only active then.

## Features

- **Ynput Cloud sign-in**: a **ynput.cloud** button on the login page that signs users in with their Ynput Cloud account, see [Cloud login](#cloud-login).
- **Users from Ynput Cloud**: AYON users created on first sign-in, with the access level of their Ynput Cloud role, see [Cloud login](#cloud-login).
- **Remote support**: sign-in for the Ynput support team without a dedicated support user, see [Remote support](#remote-support).

## Setting up

1. Install the addon from the [Market](../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Optionally, turn on [Allow remote support](settings.md#allow-remote-support), or turn off [Allow Ynput Cloud login](settings.md#allow-ynput-cloud-login).

## Server

### Cloud login

When **Allow Ynput Cloud login** is on, the login page offers a **ynput.cloud** option. Users sign in with their Ynput Cloud account, and AYON matches them to a user by email address:

- **New users**: when no AYON user has that email address, one is created from the Ynput Cloud account, with its name, full name and avatar.
- **Access level**: the user's role in Ynput Cloud decides whether they are an administrator, a manager or a guest in AYON. It is applied at every sign-in, so changing a role in Ynput Cloud changes it in AYON too.

Whether a user may also log in with a password is not decided by the addon, see [Global settings: Authentication](../../ayon/web-ui/studio/global.md#authentication).

### Remote support

When **Allow remote support** is on, the Ynput support team can sign in to the server with their Ynput Cloud accounts, so no dedicated support user has to be created. Support users don't appear in the user lists of the web app. Turning the setting off stops support accounts that haven't signed in before, but not a support user that already exists on the server.

### Endpoints

Under `/api/addons/ynputcloud/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /sso_callback` | Takes the signed token from Ynput Cloud, signs the user in and returns an AYON session. Used by the login page. |

The endpoint needs no sign-in, since it is what signs the user in; the token signed by Ynput Cloud is checked instead.

## Settings

<SettingLocation uri="ayon+settings://ynputcloud" scope="studio project" />

The settings turn the Ynput Cloud sign-in and the remote support access on or off. The addon is a system addon: its settings are visible to administrators only. The project settings also offer them, but the addon reads the studio values only. See the [settings page](settings.md).

## Related

- [Ynput Cloud](../../ynput-cloud/index.md)
- [Cloud hosting](../../ayon/deployment/cloud.md)
- [SSO addon](../sso/index.md)
