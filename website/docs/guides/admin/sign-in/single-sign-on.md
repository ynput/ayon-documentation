---
title: "Set up single sign-on"
sidebar_label: "Single sign-on"
description: "How to set up single sign-on to AYON with Google, Microsoft Entra, Okta, Authentik or Discord: the SSO addon, the redirect address, registering AYON at each provider, the mapping of groups to access, new users, and hiding the password form."
icon: sso
help_article: 7917548
guide_for: sso
---

# Set up single sign-on

To let users sign in to AYON with their Google, Microsoft Entra, Okta, Authentik or Discord account:

1. [Add the SSO addon to the production bundle](#add-the-sso-addon-to-the-production-bundle). It needs a subscription that includes single sign-on.
2. [Register AYON at the single sign-on provider](#register-ayon-at-the-single-sign-on-provider): [Google](#set-up-sign-in-with-google), [Microsoft Entra](#set-up-sign-in-with-microsoft-entra), [Okta](#set-up-sign-in-with-okta), [Authentik](#set-up-sign-in-with-authentik) or [Discord](#set-up-sign-in-with-discord).
3. [Map the groups of the provider to access in AYON](#map-the-groups-of-the-provider-to-access-in-ayon), for Entra, Okta and Authentik. Users without a mapped group can't sign in.
4. [Choose who can sign in for the first time](#choose-who-can-sign-in-for-the-first-time). New users are refused by default.
5. [Restart the AYON server and test single sign-on](#restart-the-ayon-server-and-test-single-sign-on).

## Add the SSO addon to the production bundle

Install the **SSO** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). The server also has to be connected to Ynput Cloud with a subscription that includes single sign-on; without it, no provider is loaded.

## Register AYON at the single sign-on provider

Every provider needs AYON registered as an application, with this redirect address:

```text
https://<ayon-server>/login/<provider>
```

`<provider>` is `google`, `entra`, `okta`, `authentik` or `discord`. The address has to match exactly, including `https`.

The provider then gives a client ID and a client secret. Store them as [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings), and choose them in the settings of the provider, as described below.

## Set up sign-in with Google

<SettingLocation uri="ayon+settings://sso/google" scope="studio" />

1. In the Google Cloud Console, open **APIs & Services > Credentials** and create an **OAuth client ID** of the type **Web application**. Add the address of the AYON server to the JavaScript origins, and the redirect address to the redirect URIs.
2. In AYON, turn on **Enabled**, and choose the secrets in **Client ID** and **Client Secret**.
3. Add the email domains of the studio to **Allowed domains**. While the list is empty, nobody can sign in.

Google has no groups for AYON: every new user gets the access of **New users > Role**.

## Set up sign-in with Microsoft Entra

<SettingLocation uri="ayon+settings://sso/entra" scope="studio" />

1. In Microsoft Entra, create an **app registration**, and add the redirect address on its **Authentication** page.
2. Give it the permission `GroupMember.Read.All` of Microsoft Graph. Without it, every sign-in is refused.
3. Create a client secret, and store the application (client) ID, the directory (tenant) ID and the client secret as three secrets.
4. In AYON, turn on **Enabled**, and choose the secrets in **Client ID**, **Directory ID** and **Client Secret**.

## Set up sign-in with Okta

<SettingLocation uri="ayon+settings://sso/okta" scope="studio" />

1. In Okta, create an app integration with **OpenID Connect** as a **Web Application**, with the redirect address.
2. Add a **groups claim** named `groups` to it, with a filter that matches the groups for AYON, for example `ayon.*`.
3. In AYON, turn on **Enabled**, set **Entrypoint** to the address of your Okta, for example `https://mycompany.okta.com`, and choose the secrets in **Client ID** and **Client Secret**.

## Set up sign-in with Authentik

<SettingLocation uri="ayon+settings://sso/authentik" scope="studio" />

1. In Authentik, create an application with an OAuth2/OpenID provider and the redirect address.
2. In AYON, turn on **Enabled**, and choose the secrets in **Client ID** and **Client Secret**.
3. Set **Configuration URL** to the OpenID configuration address of the application, for example `https://authentik.example.com/application/o/ayon/.well-known/openid-configuration`. Don't enable Authentik without it: the sign-in page then shows no button of any provider on this page.

## Set up sign-in with Discord

<SettingLocation uri="ayon+settings://sso/discord" scope="studio" />

1. In the Discord Developer Portal, create an application, and add the redirect address to its OAuth2 redirects.
2. In AYON, turn on **Enabled**, and choose the secrets in **Client ID** and **Client Secret**.

Discord works only for users who already exist in AYON with the same email.

## Map the groups of the provider to access in AYON

For Entra, Okta and Authentik, add entries to **Role mappings** in the settings of the provider: the name of the group, the **Ayon role** (admin, manager or user) and the access groups it gives. The first entry that matches a group of the user is applied.

**Add at least one entry.** When none matches, the sign-in is refused, also for users who already exist in AYON.

With **Sync permissions** on, the default, the access is written again at every sign-in, so change it at the provider and not in AYON.

## Choose who can sign in for the first time

Users are matched by their email. When no AYON user has it, the sign-in is refused, unless **New users > Allow new users** is on in the settings of the provider. **Disable password** next to it makes sure that these users can't sign in with a password.

## Restart the AYON server and test single sign-on

The providers are loaded when the server starts, so restart it after turning one on or off. Then test the new button on the sign-in page in a private window, while you're still signed in.

## Hide the password form on the sign-in page

Turn on **Hide Password Authentication** in the [Global settings](../../../reference/web-ui/studio/global.md#authentication). First check that an admin can sign in through the provider. The form stays reachable through **Show all login options**.

## Learn more

- [SSO addon](../../../reference/addons/sso/index.md): what each provider supports.
- [SSO addon settings](../../../reference/addons/sso/settings.md)
