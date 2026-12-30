---
title: Review addon
icon: review
sidebar_label: Overview
description: "The AYON Review addon (review sessions): requirements and setup, the Review tab and the actions that create sessions, temporary and permanent sessions, how reviewables are chosen, synchronization, guest and open-link access with its permissions, its endpoints, what other addons can add, and the guest links setting."
addon: review
addon_repo: ayon-review
addon_category: production-tracking
addon_version: 1.0.16
addon_surfaces: [frontend, server, settings]
addon_requires: {server: ">=1.17.6"}
addon_flags: [licensed]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-review/tree/1.0.16
---

# Review addon

<AddonInfo />

The Review addon (named **Review**, also called review sessions) adds a review player to the AYON web app. A review session is a playlist of versions, each shown with one of its reviewable files, which a team plays back, annotates, compares and comments on, alone or in a session synchronized between several people; external people can join a session as guests. Supervisors, artists and clients use it for dailies and reviews. Its [Review Desktop](../review-desktop/index.md) companion opens sessions in a desktop player.

## Requirements

- The [Power Pack](../power-pack/index.md) in the production bundle.
- A subscription that includes the addon, linked to the server on [Ynput Cloud](../../ynput-cloud/index.md). Without it, a screen with the text "Your license to the Review addon has expired." replaces the session.
- A secure connection: the browser only allows video decoding (WebCodecs) over HTTPS or on localhost. Over plain HTTP the session shows "Review needs a secure connection".
- Versions with a reviewable file: only those can be added. Media the GPU cannot decode is decoded in software.
- Mailing enabled on the AYON server, for guest invitations by email.

## Features

- **Review sessions**: playlists of versions, temporary or saved as lists, see [Review sessions](#review-sessions).
- **Session player**: frame-accurate playback with a playlist, timelines, keyboard control and the version's activity feed, see [The session window](review-tab.md#the-session-window).
- **Annotations and comparison**: drawing on frames, a laser pointer, and versions compared side by side, see [Annotations and comparison](review-tab.md#annotations-and-comparison).
- **Synchronized sessions**: one session followed live by several people, with a presenter, see [Synchronized sessions](review-tab.md#synchronized-sessions).
- **Guest access**: external reviewers invited by email or through an open link, with comments and approvals, see [Guest access](review-tab.md#guest-access).
- **Sessions from a selection**: actions on folders, tasks, versions and lists that create or extend sessions, see [Frontend](#frontend).

## Setting up

1. Install the addon from the [Market](../../ayon/web-ui/market.md) and set its version in the production bundle. This can be done directly in the production bundle, without making a new bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. For guest comments, set up the [comment categories](../power-pack/settings.md#comment-categories) of the Power Pack that guests may use.
3. Optionally, turn guest links off for the studio or a project with [Allow guest links](settings.md#allow-guest-links).

The **Review** tab of a project is only active when the addon is in the production bundle. Otherwise the tab shows an overview of the addon's features.

## Frontend

- [Review tab](review-tab.md), in the project tab row: the review sessions of the project and the session window.
- **Review** submenu of the context menu of folders, tasks and versions: **Open in review**, **Create new session**, **Add to review list**. The submenu is disabled, with the note "need reviewable", when a selected entity is known to have no reviewable.
- **Create review** in the context menu of a list, which turns the list into a review session.
- **Additions from other addons**: other addons can add small controls to the header of a saved session.
- **Web actions** (category `review`) on folders, tasks, versions and lists:

| Action | Appears on | Result |
|---|---|---|
| Open in review | Folders, tasks, versions (several can be selected) | Creates a temporary session and opens it in a new tab. |
| Create new review session | Folders, tasks, versions | Asks for a **Session label** (default `New Review Session`) and saves a permanent session. |
| Add to review session | Folders, tasks, versions | Asks to **Select review session** and appends the reviewables. Fails with a message when no review session exists. |
| Create review session | Lists of folders, tasks or versions | Creates a temporary session from the list and opens it. |
| Save review session list | Lists | Saves a permanent session, with the default label `<list label> (Saved Session)`. |
| Add to review session | Lists | Appends the list's reviewables to an existing session. |

An action stops with "No reviewables found in the selection" when nothing can be reviewed. If a session label is already used, a number is appended (`label 1`, `label 2`).

## Server

### Review sessions

| Kind | Stored in | Behavior |
|---|---|---|
| Temporary | On the server, for one hour | Not visible to guests. Auto-save is off, and the session has to be named and saved to become permanent. Closing a session with unsaved changes asks for confirmation. |
| Permanent | A review session list in the project | Auto-save is on by default. The session keeps its sections, grouping and sorting, and per item the chosen reviewable and section. |

Saving a temporary session deletes the temporary copy. **Create review** on a list creates a permanent session with the label `<list label> (review)`, or `(review 1)`, `(review 2)` and so on up to 50, when that label exists; its thumbnail is the first reviewable.

### How reviewables are chosen

| Selection | Reviewable used |
|---|---|
| Version | The first reviewable of the version by reviewable order. |
| Folder | One reviewable per folder: the most recently updated reviewable file among the versions of its products. |
| Task | One reviewable per task: the most recently updated reviewable file among the versions linked to it. |

Sessions created from folders or tasks by an action are sorted by folder path and product name. A session created from a list keeps the list's order.

### Synchronization

In a synchronized session, everyone sees the same playback position and playing state, in and out marks, comparison list, compare render style, splitter position, overlay opacity and swap, playback speed, display brightness, selection and playlist focus, and the annotations of each user. The shared state is cleared two minutes after the last activity in the session.

### Guests and open links

- **Invited guests** are stored per project by email address, with a full name. A guest is added to a session by giving it Viewer access to the session; removing a guest revokes this access and keeps the guest in the project. The invitation link signs the guest in without a password, is valid for 24 hours and works once; an expired or used link sends a new one by email.
- **Open links** create a new anonymous guest for each visit. Open links work only while [Allow guest links](settings.md#allow-guest-links) is on for the project.
- **Approvals** of guests are posted to the version's activity feed as the activity type `version.review`.

A saved review session is a list, so what a user can do with it follows their access to that list, see [List access](../../ayon/web-ui/production-tracking/lists.md#list-access):

| Access | Needed for |
|---|---|
| Viewer | Opening the session and seeing its guests. |
| Editor | Seeing the open links of the session. |
| Admin | Adding and removing guests, and creating, changing and removing open links. |

### Endpoints

Under `/api/addons/review/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /{project}/sessions` | Lists the project's review sessions. |
| `POST /{project}/sessions` | Saves a session (items, sections, grouping, sorting, access). |
| `GET /{project}/sessions/{id}` | Loads a stored or temporary session. Guests only get stored sessions they may access. |
| `POST /{project}/sessions/fromList` | Creates a session from a list. |
| `GET`, `POST /{project}/sessions/{id}/guests` | Lists guests, adds or removes guests, optionally sends invitations. |
| `GET`, `POST`, `PATCH`, `DELETE /{project}/sessions/{id}/public-links[/{link id}]` | Manages open links. |
| `GET /{project}/public-links-status` | Whether guest links are allowed in the project. |
| `PATCH /{project}/items/{id}` | Not implemented (returns "Not implemented"). |
| `/ws` | Session synchronization. |

The endpoints need a signed-in user; guests may only load the sessions shared with them. The Review addon emits no events of its own.

## Settings

<SettingLocation uri="ayon+settings://review" scope="studio project" />

The settings turn guest links on or off for the studio, with project overrides; guests invited by email are not affected. See the [settings page](settings.md).

## Related

- [Review Desktop addon](../review-desktop/index.md)
- [Client review](../../guides/production/review-with-clients.md)
- [Lists](../../ayon/web-ui/production-tracking/lists.md)
- [Products and versions](../../ayon/web-ui/production-tracking/products.md)
