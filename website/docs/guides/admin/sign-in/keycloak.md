---
title: "Set up sign-in with Keycloak"
sidebar_label: "Keycloak"
description: "How to set up sign-in to AYON with Keycloak: the Keycloak addon, an OpenID Connect client in Keycloak, its roles, the connection settings, and the mapping of Keycloak roles to access in AYON."
icon: keycloak
help_article: 3555427
guide_for: keycloak
---

# Set up sign-in with Keycloak

To let users sign in to AYON with Keycloak:

1. [Add the Keycloak addon to the production bundle](#add-the-keycloak-addon-to-the-production-bundle). It needs a subscription that includes single sign-on.
2. [Create a Keycloak client for AYON](#create-a-keycloak-client-for-ayon).
3. [Create the Keycloak roles for AYON](#create-the-keycloak-roles-for-ayon), and give them to users or groups.
4. [Set the Keycloak connection in AYON](#set-the-keycloak-connection-in-ayon).
5. [Map the Keycloak roles to access in AYON](#map-the-keycloak-roles-to-access-in-ayon). Users without a mapped role can't sign in.
6. [Restart the AYON server and test the Keycloak sign-in](#restart-the-ayon-server-and-test-the-keycloak-sign-in).

## Add the Keycloak addon to the production bundle

Install the **Keycloak** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). The server also has to be connected to Ynput Cloud with a subscription that includes single sign-on; without it, the sign-in button isn't shown.

## Create a Keycloak client for AYON

In the Keycloak realm of the studio, not in `master`, create a client with these values:

| Field | Value |
|---|---|
| Client type | OpenID Connect |
| Client ID | A name, for example `ayon` |
| Client authentication | On |
| Valid redirect URIs | `https://<ayon-server>/login/keycloak` |

Then copy the client secret from its **Credentials** tab.

## Create the Keycloak roles for AYON

In **Roles** of the client, not of the realm, add a role for each kind of access, for example `ayon-admin`, `ayon-manager` and `ayon-artist`. Give them to the users or groups.

## Set the Keycloak connection in AYON

<SettingLocation uri="ayon+settings://keycloak" scope="studio" />

1. Store the client ID and the client secret as two [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings).
2. Set **Keycloak URL** and **Keycloak realm**.
3. Choose the secrets in **Client ID** and **Client secret**.

## Map the Keycloak roles to access in AYON

<SettingLocation uri="ayon+settings://keycloak/role_mappings" scope="studio" />

Add an entry for each Keycloak role, with the **Ayon role** (admin, manager or user) and the access groups it gives. The first entry that matches a role of the user is applied, so put `ayon-admin` at the top.

A user without a mapped role is refused. To give them access instead, turn on **Allow default role**, at `ayon+settings://keycloak/default_role`.

The access is written again at every sign-in, so change it in Keycloak and not in AYON.

## Restart the AYON server and test the Keycloak sign-in

The connection is read when the server starts, so restart it after a change. Then test the new button on the sign-in page in a private window, while you're still signed in.

Users are matched by their email. When no AYON user has it, one is created.

## Learn more

- [Keycloak addon](../../../reference/addons/keycloak/index.md): the sign-in, users and roles.
- [Keycloak addon settings](../../../reference/addons/keycloak/settings.md)
