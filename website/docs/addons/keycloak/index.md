---
title: Keycloak addon
icon: keycloak
sidebar_label: Overview
description: "The AYON Keycloak addon: sign-in to AYON through a Keycloak realm with OpenID Connect, its requirements and setup, how users are created and given access levels and access groups from Keycloak client roles, its callback endpoint and its settings."
addon: keycloak
addon_repo: ayon-keycloak
addon_category: server-features
addon_version: 1.0.2
addon_surfaces: [server, settings]
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-keycloak/tree/1.0.2
---

# Keycloak addon

<AddonInfo />

The Keycloak addon lets users sign in to AYON with their account in a [Keycloak](https://www.keycloak.org/) realm, for studios that manage their accounts in Keycloak. The [SSO addon](../sso/index.md) provides the same kind of sign-in for other identity providers.

## Requirements

- A subscription that includes single sign-on, linked to the server on [Ynput Cloud](../../ynput-cloud/index.md): the sign-in button needs the single sign-on license of the server. Without it, the addon logs a warning and offers no button.
- A Keycloak realm with an OpenID Connect client that has client authentication on, and the redirect URI `<AYON server URL>/login/keycloak`.
- The client ID and client secret of that client, stored as AYON [secrets](../../ayon/web-ui/studio/secrets.md).

## Features

- **Keycloak sign-in button**: a button on the AYON login page that signs the user in through the Keycloak realm, see [Sign-in](#sign-in).
- **Users created on first sign-in**: an AYON user for each new Keycloak account, matched by email address, see [Users and roles](#users-and-roles).
- **Access from Keycloak roles**: the access level, guest flag and access groups follow the user's Keycloak client roles at every sign-in, see [Users and roles](#users-and-roles).

## Setting up

1. Install the addon from the [Market](../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In Keycloak, create the OpenID Connect client with client authentication and the redirect URI `<AYON server URL>/login/keycloak`, and the client roles to map.
3. Store the client ID and client secret as [secrets](../../ayon/web-ui/studio/secrets.md).
4. In the studio settings, set the Keycloak URL and realm, select the secrets, and add the [role mappings](settings.md#role-mappings) (or allow the [default role](settings.md#default-role)).
5. Restart the server.

## Server

### Sign-in

The addon adds a sign-in option to the AYON login page when the Keycloak URL, the realm, the client ID and the client secret are all set. The button's title, icon and colors come from the [settings](settings.md#login-button).

The sign-in uses OpenID Connect against `<Keycloak URL>/realms/<realm>`, with the authorization code flow and the scopes `openid roles`. After the user signs in to Keycloak, the addon exchanges the code for a token, reads the user information through the Keycloak token introspection endpoint, and then signs the user out of the Keycloak session, since AYON keeps its own session.

The connection and button settings are read when the server starts, so a change to them needs a server restart. The role mappings and the default role are read at each sign-in.

### Users and roles

At each Keycloak sign-in:

1. The Keycloak account is matched to an AYON user by email address. When no AYON user has that email, the addon creates one: the user name is the part of the email before `@`, and the full name is the Keycloak `name`.
2. The addon reads the roles of the user in the Keycloak client (the `resource_access` entry of the client ID) and applies the first [role mapping](settings.md#role-mappings) whose **Keycloak role** is among them.
3. When no mapping matches, the [default role](settings.md#default-role) is applied if it is allowed; otherwise the sign-in is refused.
4. The applied mapping sets the access level (administrator, manager or regular user), the guest flag and the default access groups of the user.

:::caution Keycloak overrides the user's access in AYON
The access level, guest flag and default access groups are written at every sign-in, so changes made to them in [Users](../../ayon/web-ui/studio/users.md) are replaced the next time the user signs in with Keycloak.
:::

### Endpoints

Under `/api/addons/keycloak/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /sso_callback` | Takes the authorization code from Keycloak, signs the user in and returns an AYON session. Used by the login page. |

The endpoint needs no sign-in, since it is what signs the user in.

## Settings

<SettingLocation uri="ayon+settings://keycloak" scope="studio project" />

The settings cover the Keycloak connection and secrets, the look of the sign-in button, the default role and the role mappings. All are studio settings except the Keycloak URL and realm, which the project settings also offer, but the addon reads the studio values only. See the [settings page](settings.md).

## Related

- [SSO addon](../sso/index.md)
- [Global settings: Authentication](../../ayon/web-ui/studio/global.md#authentication)
- [Users](../../ayon/web-ui/studio/users.md)
