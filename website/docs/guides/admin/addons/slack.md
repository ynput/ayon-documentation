---
title: "Setting up Slack"
sidebar_label: "Slack"
description: "How to send Slack messages when something is published in AYON: the Slack app, the token, and messages people want to read."
icon: slack
help_article: 8988101
guide_for: slack
---

# Setting up Slack

When a render is published, the right channel knows about it, with a picture and a link.

You need the Slack addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

**In short**

1. [Create the Slack app](#1-create-the-slack-app) from AYON's manifest.
2. [Enter its token](#2-connect-ayon) in the settings.
3. [Say what's worth a message](#3-decide-whats-worth-a-message), and in which channel.
4. [Invite the app](#private-channels) to private channels.

## 1. Create the Slack app

AYON comes with a description of the app, so you don't have to configure it. You find the file `manifest.yml` in the addon's folder on a workstation where AYON is installed. On Windows, that's:

```
%LOCALAPPDATA%\Ynput\AYON\addons\slack_X.X.X\ayon_slack
```

At [api.slack.com/apps](https://api.slack.com/apps), create a new app **from a manifest**, paste the file, and install the app in your workspace. Then copy its **bot token**.

You can give it your studio's icon there, too.

## 2. Connect AYON

Open the settings of the Slack addon and enter the token. You can use a different one for a project, for example if a client has their own workspace.

## 3. Decide what's worth a message

Under **Notification to Slack**, a profile says *when* to send and *where*. Let's announce every render from compositing:

- **Product type:** `render`
- **Task type:** `Compositing`
- **Channel:** `dailies`

Then write the message. The words in curly brackets are filled in:

```
{product[name]} of {folder[name]} is ready: {comment}
```

Turn on **Upload thumbnail**, so people see what it is without a click.

:::tip Less is more

Start with one channel and one type of product. A channel that gets two hundred messages a day is muted by the end of the week.

:::

## Private channels

The app can write to every public channel. For a private one, someone has to invite it: type `/invite @AyonNotifier` in the channel.

## Mention people

Write `@` and a Slack name in the message, and they're notified. Artists can add their own text in the Publisher, for example to ask someone in particular to have a look.

## Reviews and storage

AYON can upload the review movie too. But the publish waits until the upload is finished, and Slack's storage fills up quickly. Set a **maximum size**. For bigger files, the message has the path instead.

## Learn more

- [Slack addon](../../../reference/addons/slack/index.md): all template keys, and how a profile is chosen.
