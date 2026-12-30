---
title: "Single sign-on"
sidebar_label: "Single sign-on"
description: "How to let people sign in to AYON with their Google, Microsoft, Okta, Authentik or Discord account, and map groups to access."
icon: sso
help_article: 7917548
guide_for: sso
---

# Single sign-on

One password less for your artists. And when somebody leaves the company, their access to AYON ends with their account.

:::note

Single sign-on needs a subscription that includes it.

:::

You need the SSO addon in your production bundle. It only runs on the server, so you can add it right there, see [Install and update addons](../install-and-update-addons.md#update-or-add-a-single-addon).

## How it works for everyone

It's the same three steps for each provider:

1. **At the provider**, register AYON as an application. You tell it where to send people back to, and get an **ID** and a **secret**.
2. **In AYON**, store both as [secrets](../service-users-and-secrets.md#keep-passwords-out-of-the-settings), turn the provider on in the settings of the SSO addon, and choose them.
3. **Restart the server.** There's a new button on the sign-in page.

The address to send people back to is always `https://your-ayon-server/login/` followed by the provider:

| Provider | Ends with |
|---|---|
| Google | `google` |
| Microsoft Entra | `entra` |
| Okta | `okta` |
| Authentik | `authentik` |
| Discord | `discord` |

It has to match exactly, including `https`. If the provider complains about a *redirect URI*, that's it.

## Google

In the Google Cloud Console, go to **APIs & Services → Credentials** and create an **OAuth client ID** of the type *Web application*. Add your server under the JavaScript origins, and the address above under the redirect URIs.

In AYON, add your company's domain to **Allowed domains**. Otherwise, anyone with a Google account could try.

## Microsoft Entra

Create an **app registration**, and add the address on its **Authentication** page. You need three values: the application ID, the **directory ID**, and a client secret. Give the app the permission `GroupMember.Read.All`. Without it, nobody can sign in.

## Okta

Create an app integration with **OpenID Connect** as a *web application*. Then add a **groups claim** to it, with a filter such as `ayon.*`, so AYON finds out which groups people are in. As the entry point in AYON, enter `https://your-domain.okta.com`.

## Discord

It only works for people who already have an AYON account with the same email. New accounts aren't created.

## Who gets what?

With Entra, Okta and Authentik, AYON can read the groups. In the **role mappings**, you say for example that `ayon-admins` are admins, and `artists` get the group `artist`.

:::caution

With **Sync permissions** on, this happens at **every** sign-in. If you change someone's access by hand in AYON, it's overwritten the next time. Change their group at the provider instead.

:::

**New users:** turn on **Allow new users**, and an account is created at the first sign-in. Leave it off if you want to add everyone yourself.

## Before you hide the password form

You can remove it from the sign-in page, in the **Global** settings. First make sure that an admin can really sign in with the new button. Test it in a private window while you're still signed in.

## Learn more

- [SSO addon](../../../reference/addons/sso/index.md): what each provider supports, and every setting.
