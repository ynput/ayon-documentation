---
title: Introduction to AYON
sidebar_label: Introduction
description: "What AYON is, how it can be used partly or fully, its main components, the ways it can be set up and hosted, and the projects it grew from: Pyblish, Avalon and OpenPype."
verified: 2026-12-17
sources:
  - https://github.com/pyblish/pyblish
  - https://getavalon.github.io/2.0/overview/
  - https://github.com/ynput/OpenPype
  - https://ayon.app/
  - https://ayon.app/product/pipeline
---

# Introduction to AYON

AYON is a production platform for creative studios that make VFX, animation, games and other media. It joins two things that studios usually run as separate systems:

- **Production management**: planning, tracking, review and delivery of a project.
- **Pipeline**: the tools that launch applications in the right context, apply studio environment, save versioned work files, publish results and load them again.

:::tip Production management and Pipeline go hand in hand

Both work on the same data, in one place, which connects the creative work to the production:

- **Statuses are backed by work:** A task marked "approved" points to a specific published version, with its files and its review media.
- **Artists work in context:** Every action happens within a project, folder and task, so published files are named and stored by the studio's rules.
- **One source of truth:** Producers, supervisors, artists and clients look at the same data through different tools.

:::

This site is for the people who set AYON up and run it: administrators, pipeline TDs and developers. Guides for using AYON day to day, for artists, producers and supervisors, are in the [help center](https://help.ayon.app/), which also has the AYON Playground to look around without setting anything up. What AYON offers studios is on [ayon.app](https://ayon.app/).

## Use it your way

AYON does not have to be adopted as a whole. Studios are free to use it the way that works for them or tailor it for their needs:

- **Production management without the pipeline:** Production tracking works on its own: reviewable versions can be uploaded directly in the web app, without pipeline tools or application integrations.
- **Pipeline without the production features:** AYON started as a pipeline, and it still works as one on its own: all artist work is recorded on the AYON server, and the web app serves as the pipeline's configuration panel and user management.
- **Part of the pipeline:** Some studios use AYON for launching applications in context and managing environments, and keep their own publishing tool, connected to AYON or separate.
- **Customised to the studio:** Studios can extend AYON with their own addons.
- **Keep what a studio already has:** A studio that already has a production tracker can keep it and use AYON for the pipeline, or use a connector while moving over to AYON.

## Main components

AYON has three main parts to set up, the AYON server, the AYON Service Host (ASH) and the AYON launcher, and addons extend all of them.

The table and the diagram below are a simplified view of how these parts fit together. A real setup can have more pieces, such as a render farm or more than one storage location, which are described on the server deployment and [artist workstation setup](workstation-setup.md) pages.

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

Where to read more: [how AYON works](how-ayon-works/index.md) (bundles, addons, project anatomy), [pipeline](../pipeline/index.md), the [web UI](web-ui/app-header.md), [ASH](deployment/ash.md) and the [addons](../addons/index.md).

## Studio setups

The AYON server is the center of every setup: artists, tools and services reach the same server wherever they are, so AYON is not tied to one studio layout. A setup comes down to three choices:

| Choice | Options |
|---|---|
| **Where the server runs** | Hosted by Ynput on **Ynput Cloud**, or **self-hosted** (distributed as a Docker setup; Linux is recommended for production). |
| **Where people work** | In one studio location, fully remote from home workstations, or distributed across several locations. |
| **Where the files are** | **One local storage**; **several local storages**, for example one per location; **hybrid**, a local storage synced to a cloud storage; or **fully in the cloud**. |

More detail is in the server deployment pages, [cloud](deployment/cloud.md) and [on-premise](deployment/on-premise.md), and in [artist workstation setup](workstation-setup.md).

## Open and extensible

- **Source available:** The code is published on [GitHub](https://github.com/ynput) under a combination of Fair Source and Open Source licensing, so a studio can see how the server works.
- **APIs:** Python, REST, GraphQL and C++. AYON also offers no-code automation through the Workflow addon.
- **Modular:** Addons add integrations and features without changing the foundations. Studios can write their own.

## Trust and status

- **Compliance:** Ynput reports SOC 2 Type 2, ISO 27001 and GDPR compliance. The [Ynput Security Trust Center](https://trust.inc/ynput) shows the current compliance and security posture.
- **Access and isolation:** Single sign-on is available, and cloud deployments are isolated per customer.
- **Status:** [AYON status](https://status.ayon.app/) shows live status and uptime for Ynput Cloud and the AYON download server.

## History

AYON grew out of a line of open-source pipeline projects, each built on the one before:

| Project | What it added |
|---|---|
| [Pyblish](https://github.com/pyblish/pyblish) | Publishing as a series of plugins that collect, validate, extract and integrate work. AYON's publishing is still built on it. |
| [Avalon](https://getavalon.github.io/2.0/overview/) | A pipeline on top of Pyblish, with artist tools (launcher, creator, loader, publisher, workfiles), integrations for more applications, and a MongoDB database for the published data. |
| [OpenPype](https://github.com/ynput/OpenPype) | Built on Avalon and Pyblish, with settings that are easier to configure, more application integrations and more tools, such as the look assigner. |
| [AYON](https://ayon.app/) | The successor of OpenPype: the settings moved to a web server, the code was split into separate addons, and production management joined the pipeline. |
