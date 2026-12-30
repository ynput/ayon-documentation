---
title: SSO addon
icon: sso
sidebar_label: Overview
description: "The AYON SSO addon: sign-in to AYON with Authentik, Discord, Microsoft Entra, Google or Okta accounts, its requirements and setup, how users are matched, created and given access from provider groups, its callback endpoint and its settings."
addon: sso
addon_repo: ayon-sso
addon_category: server-features
addon_version: 1.1.2
addon_surfaces: [server, settings]
addon_requires: {server: ">=1.15.0"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-sso/tree/1.1.2
---

# SSO addon

<AddonInfo />

The SSO addon lets users sign in to AYON with an account of an external identity provider: Authentik, Discord, Microsoft Entra, Google or Okta. Studios use it so that artists and managers sign in with the accounts they already have. The [Keycloak addon](../keycloak/index.md) provides the same kind of sign-in through a Keycloak server.

## Requirements

- A subscription that includes single sign-on, linked to the server on [Ynput Cloud](../../ynput-cloud/index.md): the providers need the single sign-on license of the server. Without it, no provider is loaded.
- The addon in the production bundle: the providers are only set up then.
- For each provider, an application or client on the provider side with the redirect URI `<AYON server URL>/login/<provider>`, where `<provider>` is `authentik`, `discord`, `entra`, `google` or `okta`. Its client ID and client secret (and for Entra the directory ID) are stored as AYON [secrets](../../ayon/web-ui/studio/secrets.md).

## Features

- **Sign-in buttons**: one button per enabled provider on the AYON login page, see [Providers](#providers).
- **Users created on first sign-in**: an AYON user for a new account, when the provider allows it, see [Users and access](#users-and-access).
- **Access from provider groups**: the access level, guest flag and access groups follow the user's Authentik, Entra or Okta groups, see [Users and access](#users-and-access).

## Setting up

1. Install the addon from the [Market](../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. On the provider side, create the application or client with the redirect URI `<AYON server URL>/login/<provider>`.
3. Store its client ID and client secret (and for Entra the directory ID) as [secrets](../../ayon/web-ui/studio/secrets.md).
4. In the studio settings, enable the provider, select the secrets, and set its [role mappings](settings.md) and new user options.
5. Restart the server.
6. Optionally, hide the password form of the login page with **Hide Password Authentication**, see [Global settings: Authentication](../../ayon/web-ui/studio/global.md#authentication).

## Server

### Providers

| Provider | Sign-in button | Where groups come from | Creates new users | Syncs permissions |
|---|---|---|---|---|
| Authentik | Title and colors from the settings (default `Authentik`, `#FD4B2D`). | The `groups` claim of the user information. | Optional | Optional, on by default |
| Discord | `Discord`, color `#5865F2`, no icon. | Not used. | No | No |
| Microsoft Entra | `Microsoft Entra`, with the Microsoft icon. | The display names of the groups the user is a member of, read from Microsoft Graph. | Optional | Optional, on by default |
| Google | `Google`, black, with the Google icon. | Not used. | Optional, with one fixed role | No |
| Okta | `Okta`, color `#00297A`, no icon. | The `groups` claim of the user information. | Optional | Optional, on by default |

All providers use the OAuth 2.0 authorization code flow. After it has read the user information, the addon revokes the token where the provider has a revocation endpoint. Microsoft Entra needs the `GroupMember.Read.All` permission; when the groups can't be read, the sign-in is refused.

The providers and their buttons are loaded when the server starts, so enabling or disabling a provider needs a server restart. Each sign-in reloads the settings and secrets of the providers, so a rotated secret is picked up without a restart.

### Users and access

| Step | Behavior |
|---|---|
| Matching | The user is found by email address, compared without regard to case. An inactive AYON user is refused. |
| Existing user | The full name and email from the provider are updated. With **Sync permissions** on, the administrator and manager flags, the guest flag and the default access groups are replaced at every sign-in by what the role mapping gives. |
| New user | Created only with **Allow new users** on. The user name is the provider's preferred user name (Authentik), or else made from the full name or the part of the email before `@`, with a number added when the name is taken. **Disable password** makes the new user unable to log in with a password. The server's `entity.user.created` event is emitted. |
| Role mapping | For Authentik, Entra and Okta, the first **Role mappings** entry whose name is among the user's groups is applied. When none matches, the sign-in is refused, also for existing users. |
| Google | Only email domains listed in **Allowed domains** can sign in. New users get the role of the **New users** setting. |
| Discord | Only users that already exist in AYON can sign in, and their data is not changed. |

:::caution The provider overrides the user's access in AYON
With **Sync permissions** on, changes made to a user's access level, guest flag or default access groups in [Users](../../ayon/web-ui/studio/users.md) are replaced the next time the user signs in through the provider.
:::

### Endpoints

Under `/api/addons/sso/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /sso_callback` | Takes the response of the provider, signs the user in and returns an AYON session. Used by the login page. |

The endpoint needs no sign-in, since it is what signs the user in.

## Settings

<SettingLocation uri="ayon+settings://sso" scope="studio project" />

The settings have one group per provider: its switch, secrets, button, permission sync, new users and role mappings. The project settings also offer some of them, such as the switches and secrets, but the addon reads the studio values only. See the [settings page](settings.md).

## Related

- [Keycloak addon](../keycloak/index.md)
- [Global settings: Authentication](../../ayon/web-ui/studio/global.md#authentication)
- [Users](../../ayon/web-ui/studio/users.md)
