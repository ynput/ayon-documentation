---
title: Slack addon
icon: slack
sidebar_label: Overview
description: "The AYON Slack addon: it posts notifications to Slack channels when products are published, with profile-based filtering, message templates, user mentions and optional thumbnail and review uploads; the Slack app it needs and its settings."
addon: slack
addon_repo: ayon-slack
addon_category: integrations
addon_version: 1.3.1
addon_surfaces: [pipeline, settings]
addon_requires: {core: ">=0.3.0"}
addon_compatible: {applications: ">=0.2.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-slack/tree/1.3.1
  - https://github.com/ynput/ayon-slack/releases
---

# Slack addon

<AddonInfo />

The Slack addon posts a message to Slack channels when products are published from AYON, for teams that follow publishes in Slack. Profiles decide which publish instances produce a notification and which channels receive it; the message is a template filled with publish data, can mention Slack users and groups, and can carry the thumbnail and the review of the instance.

## Requirements

- A Slack app installed in the Slack workspace, created from the `manifest.yml` shipped with the addon, and its bot token, see [Slack app](#slack-app).

## Features

- **Notifications on publish**: one message per configured channel for each matching publish instance, see [What a publish does](#what-a-publish-does).
- **Profiles**: which hosts, tasks and products notify which channels, see [Profile matching](#profile-matching).
- **Message templates and mentions**: publish data, an artist's additional message, and `@` mentions of Slack users and groups, see [Message content](#message-content).
- **Thumbnail and review uploads**: files attached to the message, with a size limit for reviews, see [Message content](#message-content).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Create the Slack app from `manifest.yml` and install it in the Slack workspace, see [Slack app](#slack-app).
3. Enter the bot token in the [Authentication](settings.md#authentication) settings.
4. Add the notification profiles, with their channels and messages, in [Notification to Slack](settings.md#notification-to-slack).
5. Add the Slack app to the private channels it should post to.

### Slack app

The Slack app in `manifest.yml` is named **AyonNotifier**, has a bot user, and requests these bot scopes:

| Scope | Used for |
|---|---|
| `chat:write` | Posting messages. |
| `chat:write.customize` | Posting messages with a customized sender. |
| `chat:write.public` | Posting to public channels the app has not joined. |
| `files:write` | Uploading thumbnails and reviews. |
| `channels:read` | Reading channels. |

Private channels need the app to be added to them by a Slack admin; a `not_in_channel` error is reported with a hint to that effect. Looking up users and groups for mentions uses the Slack `users.list` and `usergroups.list` calls; when they fail, the message is still sent and mentions are left as text.

## Pipeline

The Slack addon runs inside the publishing process of any host and has no service.

### What a publish does

How a publish runs is described in [Publishing](../../pipeline/publishing.md). The Slack addon adds:

- **Collect**: **Collect Slack family** finds the first profile that matches the instance, see [Profile matching](#profile-matching). On a match it adds the `slack` family to the instance and stores the channel messages and the project's token on it. It also adds the instance attribute **Additional Slack message** to the [Publisher](../../pipeline/publisher.md).
- **Integrate**: **Integrate Slack Api**, optional, sends one message per channel of the profile for instances with the `slack` family, see [Message content](#message-content). It is skipped for instances marked to run on the farm.

<!-- screenshot: a Slack notification posted by AyonNotifier, with thumbnail -->

### Profile matching

A profile is matched on the host name of the publishing application, the task type and task name of the instance, its product base type (the product type when the instance has none) and its product name. Empty lists match everything. When no profile matches, no notification is sent.

### Message content

| Feature | Behavior |
|---|---|
| Template keys | The message and the channel names are filled with the publish data of the instance: anatomy keys such as `{folder[name]}`, `{product[name]}`, `{task[name]}`, the publish `{comment}`, and `{root}`. Capitalized and upper case variants of keys exist, for example `{Folder[name]}` and `{FOLDER[NAME]}`. The legacy keys `{asset}`, `{subset}` and `{family}` are still translated to `{folder[name]}`, `{product[name]}` and `{product[type]}`. |
| `{review_filepath}` | Path of the review file of the instance, when it has one. |
| Additional message | Text the artist writes in **Additional Slack message** in the Publisher. It is put before the profile message and is sent only for instances matched by a profile. |
| Mentions | A word that starts with `@` is matched, case-insensitively, against the Slack user name, display name and real name, and then against user group names and handles. A match becomes a Slack mention. Names with spaces can be written in quotes. Text that matches nothing is left unchanged. |
| Thumbnail | When the instance has a thumbnail representation and the channel message has **Upload thumbnail** on, the file is uploaded and linked in the message. |
| Review | When the instance has a review representation (a burnin version takes precedence) and **Upload review** is on, the file is uploaded when it is not larger than **Upload review maximum file size (MB)**. A larger file is not uploaded, and the message gets a note and the file path. |

The Slack addon does not remove messages. Retention of messages and files is managed in Slack.

## Settings

<SettingLocation uri="ayon+settings://slack" scope="studio project" />

The Slack settings hold the bot token and the notification profiles with their filters, channels, message templates and upload options. Both are read from the project settings during publishing, so they can differ per project. See the [settings page](settings.md).

## Related

- [Publisher](../../pipeline/publisher.md)
