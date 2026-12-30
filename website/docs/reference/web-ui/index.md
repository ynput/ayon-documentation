---
title: Web UI
sidebar_label: Overview
description: "The Web UI section of AYON Docs: a reference of the AYON server web app that mirrors it one page per tab, covering the native features available without a subscription, and where the explanations and the features of addons are described."
verified: 2026-11-15
ui_purpose: "A reference of the AYON web app, one page per tab, grouped the way the app groups them."
sources:
  - https://github.com/ynput/ayon-frontend/blob/develop/src/containers/AppRoutes.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/ProjectPage/ProjectPage.tsx
---

# Web UI

<PageInfo />

The AYON server comes with a web app, opened in a browser at the address of the server. This section is a reference of that web app: it follows the app one page per tab, grouped the way the app groups them, and describes what each screen shows, its buttons and controls, and who can use them. Page and tab names are the names the app shows, so a page here can be found by the label on the screen.

## Scope

The section covers the native features of the AYON server, the ones every server has, also without a subscription.

| Topic | Where it is described |
|---|---|
| Screens, tabs, buttons and controls of the native web app | This section |
| How things work: bundles, projects, permissions, storage, daily work | [How AYON works](../ayon/how-ayon-works/index.md) |
| Entities, attributes and settings scopes | [AYON entities](../ayon/how-ayon-works/entities.md) and [Settings](../ayon/how-ayon-works/settings.md) |
| Production tracking features explained, and the features added by addons, such as review sessions, the Planner and its **Schedule** tab, **Reports** and the Power features | [Production guides](../../guides/production/index.md) and [Addons](../addons/index.md) |

Some screens show a control only when an addon is installed or the server has a plan that includes it. Those controls are named where they appear, and the feature itself is described with its addon or in the production guides.

## Spaces

| Space | Opens from | Pages |
|---|---|---|
| [Home](home/index.md) | **Home** button, `h+h` | [Tasks](home/tasks.md), [Projects](home/projects.md) |
| [Project production tracking](production-tracking/index.md) | Project menu, `1` | [Overview](production-tracking/overview.md), [Task progress](production-tracking/task-progress.md), [Products](production-tracking/products.md), [Lists](production-tracking/lists.md), [Workfiles](production-tracking/workfiles.md), [Browser](production-tracking/browser.md) (deprecated) |
| [Studio configuration](studio/index.md) (**Studio Settings**) | App menu, `s+s` | [Global](studio/global.md), [Addons](studio/addons.md), [Bundles](studio/bundles.md), [Studio settings](studio/studio-settings.md), [Site settings](studio/site-settings.md), [Anatomy presets](studio/anatomy-presets.md), [Attributes](studio/attributes.md), [Users](studio/users.md), [Permissions](studio/permissions.md), [Secrets](studio/secrets.md) |
| [Project configuration](project/index.md) (**Projects Manager**) | App menu, **Projects Settings**, `p+p` | [Anatomy](project/anatomy.md), [Project settings](project/project-settings.md), [Project permissions](project/project-permissions.md), [Project access](project/project-access.md), [Site settings](project/site-settings.md), [Roots](project/roots.md), [Teams](project/teams.md) |
| [Inbox](inbox/index.md) | Inbox icon, `i+i` | [Important](inbox/important.md), [Other](inbox/other.md), [Cleared](inbox/cleared.md) |
| [Dialogs](dialogs/index.md) | Buttons on several pages | [First-run setup](dialogs/first-run-setup.md), [Install pipeline release](dialogs/install-pipeline-release.md), [Copy settings](dialogs/copy-settings.md), [Upload version](dialogs/upload-version.md), [Import CSV](dialogs/import-csv.md) |
| [Account](account/index.md) | User menu, `0` | [Profile](account/profile.md), [Sessions](account/sessions.md), [Launchers](account/launchers.md) |
| Single pages | App menu and Help menu | [Market](market.md), [Services](services.md), [Event Viewer](event-viewer.md), [GraphQL Explorer](graphql-explorer.md), [REST API](rest-api.md) |

The App header at the top of every page and its menus are described on the [App header](app-header.md) page, the side panel that opens for a selected entity on almost every page on [Details panel](details-panel.md), the project list on the left of Home and the settings pages on [Project list](project-list.md), the folder hierarchy and filters on the left of the project pages on [Slicer](slicer.md), the player of versions and reviewables on [Web viewer](web-viewer.md), the saved layouts of the pages on [Views](views.md), the link columns and their editor on [Links manager](links-manager.md), and the quickest ways around the app, with every keyboard shortcut, on [Quick navigation and server layout](quick-navigation.md).

## Related

- [Quick navigation and server layout](quick-navigation.md)
- [App header](app-header.md)
- [Details panel](details-panel.md)
- [Web viewer](web-viewer.md)
- [Views](views.md)
- [Links manager](links-manager.md)
- [Project list](project-list.md)
- [Slicer](slicer.md)
- [How AYON works](../ayon/how-ayon-works/index.md)
- [Production tracking](../../guides/production/index.md)
