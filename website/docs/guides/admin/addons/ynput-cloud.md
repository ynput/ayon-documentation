---
title: "Set up Ynput Cloud"
sidebar_label: "Ynput Cloud"
description: "How to set up the Ynput Cloud addon of AYON: connecting the server to Ynput Cloud, the addon in the production bundle, the sign-in with a Ynput Cloud account, and access for the Ynput support."
icon: ynput
guide_for: ynput-cloud
---

# Set up Ynput Cloud

To let users sign in to AYON with their Ynput Cloud account:

1. [Connect the AYON server to Ynput Cloud](#connect-the-ayon-server-to-ynput-cloud). Subscriptions and the Market need it too.
2. [Add the Ynput Cloud addon to the production bundle](#add-the-ynput-cloud-addon-to-the-production-bundle).
3. [Allow or turn off the Ynput Cloud sign-in](#allow-or-turn-off-the-ynput-cloud-sign-in). It's on by default.
4. [Allow Ynput support to sign in](#allow-ynput-support-to-sign-in), only while you need help. It's off by default.

## Connect the AYON server to Ynput Cloud

In AYON, use **Connect to Ynput Cloud**, see [Connecting to Ynput Cloud](../../../reference/web-ui/market.md#connecting-to-ynput-cloud).

## Add the Ynput Cloud addon to the production bundle

Install the **Ynput Cloud** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon).

## Allow or turn off the Ynput Cloud sign-in

<SettingLocation uri="ayon+settings://ynputcloud/ynput_cloud_sso" scope="studio" />

The sign-in page has a **ynput.cloud** button. A person of your Ynput Cloud account who isn't in AYON yet gets a user at the first sign-in, with the access of their role there. To not offer this, turn off **Allow Ynput Cloud login**. See [Cloud login](../../../reference/addons/ynput-cloud/index.md#cloud-login).

## Allow Ynput support to sign in

<SettingLocation uri="ayon+settings://ynputcloud/remote_support" scope="studio" />

Turn on **Allow remote support** when the Ynput support team should look at your server, and off again afterwards. It works only while the Ynput Cloud sign-in is allowed. See [Remote support](../../../reference/addons/ynput-cloud/index.md#remote-support).

## Learn more

- [Ynput Cloud addon](../../../reference/addons/ynput-cloud/index.md)
- [Ynput Cloud addon settings](../../../reference/addons/ynput-cloud/settings.md)
