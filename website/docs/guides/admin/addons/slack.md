---
title: "Set up Slack"
sidebar_label: "Slack"
description: "How to send Slack messages when something is published in AYON: the Slack addon, the Slack app and its token, the profiles that choose the publishes, the channels and the message, and private channels."
icon: slack
help_article: 8988101
guide_for: slack
---

# Set up Slack

To send a Slack message when something is published in AYON:

1. [Add the Slack addon to the production bundle](#add-the-slack-addon-to-the-production-bundle).
2. [Create the Slack app for AYON](#create-the-slack-app-for-ayon) from the manifest of the addon.
3. [Set the Slack token in AYON](#set-the-slack-token-in-ayon).
4. [Choose which publishes send a Slack message](#choose-which-publishes-send-a-slack-message), to which channel, and what it says. Nothing is sent by default.
5. [Add the Slack app to private channels](#add-the-slack-app-to-private-channels). Public channels work without it.

## Add the Slack addon to the production bundle

Install the **Slack** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Create the Slack app for AYON

The addon has a manifest that describes the Slack app, `manifest.yml`. On a workstation with AYON, it's in the addons folder of the launcher, on Windows:

```text
%LOCALAPPDATA%\Ynput\AYON\addons\slack_<version>\ayon_slack\manifest.yml
```

At [api.slack.com/apps](https://api.slack.com/apps), create a new app **from a manifest**, paste the content of the file, and install the app in the Slack workspace. Then copy its **Bot User OAuth Token**. What the app may do is in [Slack app](../../../reference/addons/slack/index.md#slack-app).

## Set the Slack token in AYON

<SettingLocation uri="ayon+settings://slack/token" scope="studio project" />

Set **Auth Token** to the bot token of the app. A project can have another one, for example for the Slack workspace of a client.

The token is stored as plain text in the settings, so everyone who can open them can read it.

## Choose which publishes send a Slack message

<SettingLocation uri="ayon+settings://slack/publish/CollectSlackFamilies" scope="studio project" />

A profile chooses the publishes, and its **Messages to channels** what is sent. The default profile matches every publish, but has no message. For example, to announce the renders of compositing:

- **Task types**: `Compositing`
- **Product base types**: `render`
- **Messages to channels > Channels**: `dailies`
- **Messages to channels > Message**:

  ```text
  {product[name]} of {folder[name]} is ready: {comment}
  ```

**Upload thumbnail** and **Upload review** add the image and the movie. The publish waits for the upload. A review larger than **Upload review maximum file size (MB)**, 50 by default, isn't uploaded; `{review_filepath}` in the message gives its path instead.

To notify a person or a group, write `@` and their Slack name in the message. The app needs the bot scopes `users:read` and `usergroups:read` for this, which aren't in the manifest: add them in the settings of the Slack app, under **OAuth & Permissions**, and install the app again. Without them, the name stays plain text. When several profiles match, the most specific one is used. See [Notification to Slack](../../../reference/addons/slack/settings.md#notification-to-slack).

## Add the Slack app to private channels

The app can post to every public channel. For a private channel, type `/invite @AyonNotifier` in it. Without that, Slack refuses the message with `not_in_channel`.

## Learn more

- [Slack addon](../../../reference/addons/slack/index.md)
- [Slack addon settings](../../../reference/addons/slack/settings.md)
