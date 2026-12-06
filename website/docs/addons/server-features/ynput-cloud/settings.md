---
title: Ynput Cloud addon settings
sidebar_label: Settings
description: "Reference of the settings of the AYON Ynput Cloud addon with their default values: Allow Ynput Cloud login and Allow remote support."
addon: ynputcloud
addon_repo: ayon-cloud-addon
addon_version: 1.1.1
addon_flags: [licensed, power-feature, cloud-only]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-cloud-addon/tree/1.1.1/server/settings.py
---

# Ynput Cloud addon settings

<AddonInfo />

The settings of the [Ynput Cloud addon](index.md) are in **Studio settings > Ynput Cloud**. Pasting a location below into the URI bar of the web app opens that setting. The settings are visible to administrators only. The connection of the server to Ynput Cloud itself is not an addon setting.

:::note Project settings have no effect
The Ynput Cloud settings also appear in **Project settings > Ynput Cloud**, but values set there have no effect. Ynput Cloud is a system addon and reads only the studio settings. Its version can't be set in a [project bundle](../../../ayon/how-ayon-works/bundles.md#project-bundles): every project uses the version of the studio bundle.
:::

## Allow Ynput Cloud login

<SettingLocation uri="ayon+settings://ynputcloud/ynput_cloud_sso" scope="studio project" />

Whether users can log in to the server with their Ynput Cloud account, as described in [Cloud login](index.md#cloud-login).

<!-- screenshot: settings editor, Allow Ynput Cloud login -->

<Settings>
<Setting name="Allow Ynput Cloud login" id="allow-ynput-cloud-login-setting" default="Enabled">

Offers the Ynput Cloud account as a login option on the login page and accepts the login callback. When disabled, the option is not offered and the callback is refused.

</Setting>
</Settings>

## Allow remote support

<SettingLocation uri="ayon+settings://ynputcloud/remote_support" scope="studio project" />

Whether the Ynput support team can log in to the server, as described in [Remote support](index.md#remote-support).

<!-- screenshot: settings editor, Allow remote support -->

<Settings>
<Setting name="Allow remote support" id="allow-remote-support-setting" default="Disabled">

Lets Ynput support accounts log in with their Ynput Cloud accounts, without a dedicated support user on the server. It has an effect only when **Allow Ynput Cloud login** is enabled. The check is made when a support account logs in for the first time: disabling the setting refuses support accounts that do not exist on the server yet, but not a support user that was already created.

</Setting>
</Settings>

## Related

- [Ynput Cloud addon](index.md)
- [SSO addon settings](../sso/settings.md)
- [Settings in AYON](../../../ayon/how-ayon-works/settings.md)
