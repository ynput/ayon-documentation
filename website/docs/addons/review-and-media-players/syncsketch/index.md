---
title: SyncSketch addon
icon: syncsketch
sidebar_label: Overview
description: "The AYON integration for SyncSketch: the Push to SyncSketch and Pull from SyncSketch web actions on version lists, what the processor service does for them, the job events, and where its settings are."
addon: syncsketch
addon_repo: ayon-syncsketch
addon_version: 0.4.1
addon_surfaces: [frontend, services, server, settings]
addon_requires: {core: ">=0.4.0"}
addon_compatible: {review: ">=0.6.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-syncsketch/tree/0.4.1
  - https://github.com/ynput/ayon-syncsketch/releases
---

# SyncSketch addon

<AddonInfo />

The SyncSketch addon connects AYON to [SyncSketch](https://www.syncsketch.com), a web-based review tool. Supervisors and coordinators push the versions of an AYON version list to a SyncSketch review session, and pull the comments and drawings made there back into AYON as comments on the versions.

:::note Earlier design
Release 0.4.0 replaced the earlier design of the SyncSketch addon (an ftrack synchronization, a status mapping, reviewable presets and the `syncsketchreview` tag) with the push and pull actions described here. The addon has no client part since then.
:::

## Requirements

- AYON server 1.15.9 or newer.
- A SyncSketch account with an API key. The username and key are stored as AYON [secrets](../../../ayon/web-ui/studio/secrets.md).
- The SyncSketch projects to push to. The addon does not create SyncSketch projects.

## Features

- **Push to SyncSketch**: sends the versions of a version list to a SyncSketch review session, see [Push](#push).
- **Pull from SyncSketch**: brings the comments and drawings of that review session back to the versions, see [Pull](#pull).
- **Project mapping**: the SyncSketch project with the name of the AYON project, or one chosen from a list, see [Sync options](settings.md#sync-options).

## Setting up

1. Install the addon from the [Market](../../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Store the SyncSketch API username and API key as [secrets](../../../ayon/web-ui/studio/secrets.md).
3. In the studio settings, select the two secrets and, for a SyncSketch server other than `https://www.syncsketch.com`, set its URL (see [SyncSketch server config](settings.md#syncsketch-server-config)).
4. Start the `processor` service, see [`processor`](#processor).
5. Optionally, set how AYON projects map to SyncSketch projects in the [Sync options](settings.md#sync-options).

## Frontend

The SyncSketch addon adds two web actions to version lists, in the actions of the [Lists](../../../ayon/web-ui/production-tracking/lists.md#toolbar) page, in the category **SyncSketch**. They are offered inside a project and work on the selected version lists; lists of other entity types are ignored.

- **Push to SyncSketch**: see [Push](#push).
- **Pull from SyncSketch**: see [Pull](#pull).

<!-- screenshot: the SyncSketch actions on a version list -->

Each action creates one job per list for the `processor` service and returns at once. The job is an event, shown in the [Event viewer](../../../ayon/web-ui/event-viewer.md), with its status (pending, in progress, finished or failed) and a description of the result or the error.

## Services

### `processor`

Started on the [Services](../../../ayon/web-ui/services.md#spawn-a-new-service) page with **Spawn a new service**: addon **SyncSketch**, the addon version of the production bundle, and service **processor** (image `ynput/ayon-syncsketch-processor:1.0.0`). The service:

- checks the SyncSketch credentials from the addon settings against the SyncSketch API before it takes jobs;
- polls for pending push and pull jobs every 10 seconds and runs them one at a time;
- marks pending jobs as failed, with a message to check the addon settings, while the credentials are missing or invalid, and sets them back to pending once the credentials are valid.

The service reads the studio settings of the addon version it runs for; see [Settings](#settings).

## Server

### What it connects

| AYON | SyncSketch |
|---|---|
| Project | Project. By default the one with the same name, compared without regard to case; see the [project mapping](settings.md#sync-options). |
| Version list | Review session, with the label of the list as its name |
| Version in a list | Review item, made from a reviewable of the version |
| Comments on a version | Comments of a review item |
| Drawings (sketches) | Images attached to a comment |

The SyncSketch project, the review id and the id of each review item are stored in the data of the list and its items. A push fails when the SyncSketch project does not exist.

### Push

1. The SyncSketch project is the one stored on the list from an earlier push. Otherwise it follows the **Project Mapping** setting: the AYON project name, or a choice in a form, which can also offer a custom name.
2. The review session is found by the id stored on the list, or by the label of the list. When it does not exist, it is created in the SyncSketch project.
3. For each version of the list that is not in the session yet, the reviewable stored on the list item, or else the first reviewable of the version, is added to the session as a review item. A version without a reviewable is skipped. Reviewables are uploaded from AYON, or linked by URL when the server stores them elsewhere.
4. The SyncSketch project, the review id and the id of each review item are stored on the list and its items.

Items that were already pushed are not sent again. Pushing fails when the list is empty or is not a version list.

### Pull

The pull works on lists that were pushed before. For each review item that belongs to the list:

- Comments become comments on the AYON version. A comment on a frame starts with the frame number, for example `Frame 0012`. A comment that was already pulled is updated when its text changed.
- Mentions of SyncSketch users are replaced with AYON mentions, and the comment is created as the AYON user whose email matches the SyncSketch author. When no user matches, the comment is created without that attribution.
- Drawings are downloaded as images named `Frame <number>.jpg` and attached to one comment. They are only pulled again when the set of drawings changed.

### Events

| Event | When | Used by |
|---|---|---|
| `syncsketch.push.review` | **Push to SyncSketch** runs, one event per list, with the list id and the chosen SyncSketch project. | The `processor` service, which pushes the list and sets the event to finished or failed. |
| `syncsketch.pull.review` | **Pull from SyncSketch** runs, one event per list. | The `processor` service, which pulls the comments and sets the event to finished or failed. |

## Settings

<SettingLocation uri="ayon+settings://syncsketch" scope="studio project" />

The SyncSketch settings hold the SyncSketch server and the secrets of the API user, and the mapping between AYON and SyncSketch projects. The `processor` service reads the server and secrets from the studio settings only, so project overrides of them have no effect; the project mapping is read from the project settings. See the [settings page](settings.md).

## Related

- [Lists](../../../ayon/web-ui/production-tracking/lists.md)
- [Secrets](../../../ayon/web-ui/studio/secrets.md)
- [Addon services](../../../ayon/how-ayon-works/services.md)
- [Review addon](../../production-tracking/review/index.md)
