---
title: Review Desktop addon
icon: review
sidebar_label: Overview
description: "The AYON Review Desktop addon: opens version lists and review sessions in OpenRV with an AYON activity panel for viewing feedback and submitting comments and annotations; its requirements, the web action, the launcher hook and command, the activity panel, the event it emits and its settings."
addon: review_desktop
addon_repo: ayon-review-desktop
addon_version: 0.0.7
addon_surfaces: [frontend, pipeline, server, settings]
addon_requires: {server: ">=1.9.0", launcher: ">=1.4.0", applications: ">=1.0.2", review: ">0.0.4", core: ">=1.10.6"}
addon_compatible: {openrv: ">=1.1.1"}
addon_flags: [licensed, beta]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-review-desktop/tree/0.0.7
---

# Review Desktop addon

<AddonInfo />

The Review Desktop addon opens a version list of the AYON server as a session in the desktop player [OpenRV](https://github.com/AcademySoftwareFoundation/OpenRV), which plays the media at full quality with the player's own color tools. Inside the player an AYON activity panel shows the version's feedback and lets the reviewer comment, draw annotations and change the version status. Supervisors use it for reviews that need a desktop player.

## Requirements

- The <Icon name="open-rv" /> OpenRV versions and executables in the [Applications addon](../../essentials/applications/index.md), see [Setting up](#setting-up). OpenRV is needed on the reviewer's machine.
- The [Review addon](../review/index.md) in the bundle.

## Features

- **Open a list in OpenRV**: a web action that opens a version list or review session in the player, see [Opening a list as a session](#opening-a-list-as-a-session).
- **Activity panel**: the version's feedback, comments, status and annotations inside the player, see [Activity panel in the player](#activity-panel-in-the-player).
- **Annotations on comments**: drawings made in the player submitted with a comment, see [Activity panel in the player](#activity-panel-in-the-player).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. In the [Applications addon](../../essentials/applications/settings.md#applications-definitions) settings, check that the OpenRV versions are listed in `ayon+settings://applications/applications/openrv`, and add missing ones as variants with their executables.
3. Optionally, set the variant filter and the default representation of the action in the [settings](settings.md#actions).

## Frontend

- **Open session on desktop app**, a web action in the actions of a list (category **Review**): available on lists of versions of the types `version:review-session` and `version:generic`, for one list at a time. It starts the flow described under [Opening a list as a session](#opening-a-list-as-a-session).

## Pipeline

### Opening a list as a session

The action collects its choices in the web app in three steps, then hands over to the launcher.

| Step | What is chosen |
|---|---|
| Representations | One representation per version in the list. The preselected one is the first representation (in the order the server returns them) whose name matches any pattern of **Default Representation** (see [settings](settings.md#open-review-session)). Versions without representations are left out. |
| Desktop app variant | A variant of the application in the Applications addon, listed as `<app>/<variant>`. Variants are filtered by **App Variant Regex**; if none match, all variants are shown. The preselected variant is the one with the highest version number found in its name. If no variant exists, the action reports that variants must be configured in the Applications addon. |
| Launch | The server records an event with the selection and returns a launcher action. The launcher builds an OpenTimelineIO (`.otio`) file of the list in list order with the chosen representations, and starts the application with it. |

OpenRV gets the AYON activity panel each time it starts from AYON, so nothing has to be installed in OpenRV by hand. When the representations carry a color configuration, OpenRV plays the media with that OCIO config.

### Activity panel in the player

The panel follows the clip that is loaded in the player and mirrors the details panel of the AYON web app, with the shared activity stream of Core.

| Area | What it shows or does |
|---|---|
| Header | Thumbnail, entity path, product and version, with controls for the version **status**, the assignee, tags and the version's web actions. The status list is filtered by entity type. |
| Activity stream | Switchable between all activity, comments, published versions, checklists and **Details** (the version's attributes). Comment images load when they scroll into view, also from servers that keep files in cloud storage, and user avatars are shown. |
| Comment editor | Writes a comment with a comment category and mentions of project users. Comments can be edited and deleted from the stream. While a comment and its annotations are being submitted, a progress bar covers the editor. |
| Annotations | Annotations drawn in the player are detected per frame (one per frame), exported without the view transform and submitted with the comment. Frame numbers follow the version's frame range, starting at its start frame minus its handles. |
| Live updates | The panel listens to AYON server events for the current version and refreshes the stream when something relevant changes, and after playback or a change of the loaded source. |
| Non-AYON sources | When the loaded media does not come from AYON, the panel shows a notice and commenting is disabled. |

The adaptor layer also has an implementation for xSTUDIO, but the launch hook and the list action only handle the `openrv` application group, so OpenRV is the player that sessions are opened in.

### Command line

The addon adds the command group `addon review_desktop` to the [launcher command line](../../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `show-review-session-on-desktop` | Launches the player for a session described by a server event. Options: `--project`, `--event`. The **Open session on desktop app** action starts it; it is not meant for direct use. |

## Server

The server part of the addon provides the **Open session on desktop app** action and records the chosen session as an event, which the launcher reads. It has no endpoints of its own.

### Events

| Event | When | Used by |
|---|---|---|
| `review_desktop.run_desktop_app_review_session` | The **Open session on desktop app** action is confirmed. The payload holds the list, the chosen representations and application variant, the project, the user and the bundle. | The `show-review-session-on-desktop` launcher command. |

## Settings

<SettingLocation uri="ayon+settings://review_desktop" scope="studio project" />

The settings turn the addon and its action on or off, and set which application variants the action offers and which representation it preselects. The OpenRV variants themselves are set in the Applications addon. See the [settings page](settings.md).

## Related

- [Review addon](../review/index.md)
- [Open RV addon](../../review-and-media-players/open-rv/index.md)
- [Launcher command line](../../../pipeline/launcher-command-line.md)
