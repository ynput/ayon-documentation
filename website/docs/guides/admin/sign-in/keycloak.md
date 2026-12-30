---
title: "Keycloak"
sidebar_label: "Keycloak"
description: "How to let people sign in to AYON through Keycloak: the realm, the client, its secret, and mapping roles to access."
icon: keycloak
help_article: 3555427
guide_for: keycloak
---

# Keycloak

If your studio already runs Keycloak, or has its users in LDAP or Active Directory, this connects AYON to it.

:::note

Keycloak needs a subscription that includes single sign-on.

:::

You need the Keycloak addon in your production bundle. It only runs on the server, so you can add it right there, see [Install and update addons](../install-and-update-addons.md#update-or-add-a-single-addon).

## 1. Create a client in Keycloak

Choose your **realm**, or make a new one. Don't use the `master` realm, as that one is for managing Keycloak itself.

Create a client:

- **Type:** OpenID Connect
- **Client ID:** any name, for example `ayon`
- **Client authentication:** on
- **Valid redirect URI:** `https://your-ayon-server/login/keycloak`

After saving it, open its **Credentials** tab and copy the secret.

## 2. Create roles

Still in the client, open **Roles** and add the ones you need, such as `ayon-admin`, `ayon-manager` and `ayon-artist`. Give them to your users or groups.

## 3. Connect AYON

Store the client ID and its secret as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings). In the settings of the Keycloak addon, enter the address and the realm, and choose the secrets.

Under **role mappings**, say what each role gets. The **first** one that fits is used, so put `ayon-admin` at the top.

What about people without a role? If you allow a **default role**, they get that. If you don't, they can't sign in. That's a good way to keep the rest of the company out.

Restart the server, and test the new button.

## Good to know

- People are recognized by their **email**. If there's no account with it, AYON creates one.
- Their access is set **at every sign-in**. Change it in Keycloak, not in AYON.

## Learn more

- [Keycloak addon](../../../reference/addons/keycloak/index.md) and its [settings](../../../reference/addons/keycloak/settings.md)
