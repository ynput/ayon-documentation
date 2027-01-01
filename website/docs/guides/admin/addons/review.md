---
title: "Set up Review"
sidebar_label: "Review"
description: "How to set up the AYON Review addon: the Review addon and the Power Pack in the production bundle, HTTPS on the AYON server, email for guest invitations, the comment categories of guests, and guest links."
icon: review
guide_for: review
---

# Set up Review

To review versions in the browser with AYON:

1. [Add the Review addon to the production bundle](#add-the-review-addon-to-the-production-bundle), with the Power Pack.
2. [Serve AYON over HTTPS for Review](#serve-ayon-over-https-for-review). Browsers don't play the media otherwise.
3. [Set up email for Review guests](#set-up-email-for-review-guests), if people outside the studio review.
4. [Choose where Review guests can comment](#choose-where-review-guests-can-comment). Without a category, they can only watch.
5. [Allow or turn off guest links in Review](#allow-or-turn-off-guest-links-in-review). They're allowed by default.

## Add the Review addon to the production bundle

Install the **Review** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). It needs the Power Pack in the same bundle, see [Set up Power Pack](power-pack.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Serve AYON over HTTPS for Review

Review decodes the media in the browser, and browsers allow that only over HTTPS or on `localhost`. Over plain HTTP, a session shows **Review needs a secure connection**. On Ynput Cloud, HTTPS is already there. For a server of your own, see [HTTPS with a reverse proxy](../set-up-ayon/on-premise.md#serve-ayon-over-https).

## Set up email for Review guests

Guests get their invitation by email, so the AYON server has to be able to send emails, see [Email](../set-up-ayon/on-premise.md#set-up-email-for-the-ayon-server).

## Choose where Review guests can comment

<SettingLocation uri="ayon+settings://powerpack/activity_categories" scope="studio project" />

Guests can comment only in a comment category that they have access to. The Power Pack has the category **Guest** for this by default. To add others, or to change who sees the comments of guests, see [Comment categories](../../../reference/addons/power-pack/settings.md#comment-categories).

## Allow or turn off guest links in Review

<SettingLocation uri="ayon+settings://review/allow_guest_links" scope="studio project" />

An open link lets everyone who has it watch a session, without signing in. To not allow that, turn off **Allow guest links**, for the studio or for a project. New links can't be created then, and existing ones don't let new visitors in. See [Allow guest links](../../../reference/addons/review/settings.md#allow-guest-links).

## Learn more

- [Review addon](../../../reference/addons/review/index.md)
- [Review addon settings](../../../reference/addons/review/settings.md)
- [Review tab](../../../reference/addons/review/review-tab.md): sessions, annotations and guests.
- [Review with clients](../../production/review-with-clients.md): the guide for production.
