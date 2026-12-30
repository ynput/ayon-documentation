---
title: How AYON works
sidebar_label: How AYON works
description: "The parts of AYON (server, launcher, service host, addons) and the ways a studio can set them up, and how AYON works for administrators: entities, settings scopes, site IDs, bundles, addon services, where files are stored, how permissions are decided, and when changes on the server take effect and which need a server restart."
verified: 2026-10-19
sources:
  - https://help.ayon.app/en/help/articles/0358916-ayon-on-cloud-a-complete-studio-walkthrough
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/installer/__init__.py
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/api/lifespan.py
  - https://github.com/ynput/ayon-backend/blob/develop/api/attributes/attributes.py
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/config/serverconfig.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/settings/lib.py
---

# How AYON works

AYON is a server that holds the data of a studio, and a launcher on every workstation that connects the applications to it. This page shows the parts and how they fit together. The other pages of this tab explain what happens inside AYON when people use it, for administrators and leads who need to understand the consequences of their choices.

## The parts of AYON

AYON has three main parts to set up, the AYON server, the AYON Service Host (ASH) and the AYON launcher, and addons extend all of them.

The table and the diagram below are a simplified view of how these parts fit together. A real setup can have more pieces, such as a render farm or more than one storage location, which are described in [Set up AYON](../../guides/admin/set-up-ayon/index.md).

| Component | Where it runs | What it does |
|---|---|---|
| **AYON Server** | Once, centrally: on Ynput Cloud or self-hosted | The database for all pipeline data (projects, users, versions, relationships, settings). The web app for production tracking and administration. The REST and GraphQL APIs. Management of addons and settings. |
| **AYON launcher** | Installed on every artist workstation, as a tray application | Launches applications in the right context. Provides the tools artists use: Workfiles, Creator and Publisher, Loader, Scene Inventory. The tools run on the workstation, either on their own or inside the application, and talk to the server. |
| **AYON Service Host (ASH)** | Once or more, centrally: on Ynput Cloud or self-hosted | The addon services run inside ASH, which starts and stops them and pulls their new images. |
| **Addons** | On the server, the workstation, or both | The modular part of AYON. Integrations with applications (Maya, Houdini, Nuke, Blender and many more), production trackers, render farm managers, review tools and automation. Installed from the AYON Market or uploaded, and activated through bundles. |

```mermaid
flowchart LR
  subgraph WS["Every artist workstation"]
    direction TB
    L["<span class='material-symbols-outlined'>rocket_launch</span><br/>AYON launcher"] -->|launches| A["<span class='material-symbols-outlined'>palette</span><br/>Applications<br/>Maya, Houdini, Nuke, ..."]
  end
  subgraph ST["Central: cloud or self-hosted"]
    direction TB
    S["<span class='material-symbols-outlined'>dns</span><br/>AYON Server"]
    subgraph H["AYON Service Host"]
      AH["<span class='material-symbols-outlined'>lan</span><br/>ASH 1"] -->|runs| V["<span class='material-symbols-outlined'>home_repair_service</span><br/>Addon service 1"]
      AH2["<span class='material-symbols-outlined'>lan</span><br/>ASH 2"] -->|runs| V2["<span class='material-symbols-outlined'>home_repair_service</span><br/>Addon service 2"]
    end
    S <--> AH2
    S <--> AH
  end
  WS <-->|"publish, load,<br/>addons, settings"| ST
  classDef main stroke-width:3px
  class L,S,AH,AH2 main
```

The table above is the text version of this diagram.

## Studio setups

The AYON server is the center of every setup: artists, tools and services reach the same server wherever they are, so AYON is not tied to one studio layout. A setup comes down to three choices:

| Choice | Options |
|---|---|
| **Where the server runs** | Hosted by Ynput on **Ynput Cloud**, or **self-hosted** (distributed as a Docker setup; Linux is recommended for production). |
| **Where people work** | In one studio location, fully remote from home workstations, or distributed across several locations. |
| **Where the files are** | **One local storage**; **several local storages**, for example one per location; **hybrid**, a local storage synced to a cloud storage; or **fully in the cloud**. |

[Set up AYON](../../guides/admin/set-up-ayon/index.md) goes through the choices and the setup of each part.

## Processes

| Page | What it explains |
|---|---|
| [AYON entities](entities.md) | The entities on the server, from projects and folders to versions and representations, how they relate and are linked, and how attributes are inherited. |
| [Settings](settings.md) | The settings scopes of addons, how they override each other, and how settings are stored per addon version and variant. |
| [Site IDs](site-ids.md) | The ID of a workstation that ties site settings to a machine: how the launcher creates it and the server registers it. |
| [Bundles](bundles.md) | What a bundle sets on the server and on workstations, the production, staging and dev variants, and the usual way an addon reaches production. |
| [Addon services](services.md) | How the Services page, the AYON server and the AYON Service Host (ASH) start addon services as containers, and what happens when they stop. |
| [What a new project gets](creating-a-project.md) | What a new project receives from the anatomy preset, the access groups and the project attributes, and what to adjust afterwards. |
| [Storage](storage.md) | Where AYON keeps files: the studio storage for work files and published files and how their paths are decided, the server storage for records, thumbnails, reviewables and addons, and Site Sync. |
| [Server configuration](configuration.md) | The environment variables, commands and folders of a server the studio hosts itself. |
| [Permissions](permissions.md) | The two layers of the permission system: the user level first, then the access groups of each project. |

## When changes take effect

Most changes on the server apply at once, without a server restart. When one needs a restart, the **Restart Server** entry of the [App menu](../web-ui/app-header.md) reads **Restart Required**.

| Change | Takes effect |
|---|---|
| Installing an addon version, from the [Market](../web-ui/market.md) or by upload | After a server restart. From server 1.17.9, a new version loads at once on every server instance; a restart is still needed when a version is uploaded again, or when the addon cannot load without one. |
| Deleting addon versions on the [Addons](../web-ui/studio/addons.md) page | After a server restart. |
| Changes an addon reads when the server starts, such as the providers of [SSO](../addons/sso/index.md) or the connection of [Keycloak](../addons/keycloak/index.md) | After a server restart. The addon pages say which settings these are. |
| [Attributes](../web-ui/studio/attributes.md) | At once, from server 1.17.0. How entities get their values is in [Attributes and inheritance](entities.md#attributes-and-inheritance). |
| [Server configuration](../web-ui/studio/global.md) | At once. |
| Setting a bundle to Production | At once on the server, without a restart. Web app pages of addons follow the bundle of the user's mode after a page refresh, and running workstations are offered a restart. See [What changes when a bundle becomes Production](bundles.md#what-changes-when-a-bundle-becomes-production). |
| Addon settings | At once on the server. On workstations, a running tool reads the new values the next time it asks for its settings (they are cached for 10 seconds), for example when the Publisher is refreshed. What is set up when a process starts, such as the tray or the environment of an application, changes at its next start. |
| Project anatomy | At once, for new work files and publishes. Existing files keep their paths, see [What a new project gets](creating-a-project.md). |

## Related

- [What is AYON?](../../guides/start/what-is-ayon.md)
- [Set up AYON](../../guides/admin/set-up-ayon/index.md)
- [Quick navigation and server layout](../web-ui/quick-navigation.md)
- [Glossary](glossary.md)
