---
title: "Set up AYON"
sidebar_label: "Overview"
description: "The three parts of an AYON setup, the server, the service host and the workstations: what each one is for, the choices you have, and which of them your studio needs."
---

# Set up AYON

An AYON setup has three parts: a **server**, a **service host** and the **workstations**. To set it up:

1. [Set up the AYON server](#set-up-the-ayon-server), on Ynput Cloud or on your own machine. This is enough to plan, track and review in the browser.
2. [Set up the AYON Service Host](#set-up-the-ayon-service-host), for addons that work in the background, such as the trackers.
3. [Set up the workstations for AYON](#set-up-the-workstations-for-ayon), to open applications and publish from AYON.

The service host and the workstations can be added later.

```mermaid
flowchart LR
  A["Your AYON setup"] --> S["1. Server<br/>one for the whole studio"]
  A --> H["2. Service host<br/>runs the services of addons"]
  A --> W["3. Workstations<br/>one launcher on each"]
  S --> C["On Ynput Cloud"]
  S --> O["On your own machine"]
```

## Set up the AYON server

The server holds the projects, users and settings, and serves the web app. A studio has one. AYON is the same in both places.

<Cards>
<Card icon="cloud" title="On Ynput Cloud" href="/docs/guides/admin/set-up-ayon/cloud">Ynput runs the server, with updates and backups. There is nothing to install.</Card>
<Card icon="dns" title="Your own server" href="/docs/guides/admin/set-up-ayon/on-premise">The studio runs the server with Docker, on its own hardware or a virtual machine.</Card>
</Cards>

## Set up the AYON Service Host

Some addons have services: programs that run all the time, for example to sync AYON with ftrack, Flow or Kitsu. The service host runs them. A server on Ynput Cloud already has one, but it can't reach the storage of the studio.

<Cards>
<Card icon="lan" title="Service host" href="/docs/guides/admin/set-up-ayon/service-host">Run it next to the server, or on another machine.</Card>
</Cards>

## Set up the workstations for AYON

Every workstation needs the AYON launcher, the applications, and access to the AYON server and the studio storage. So does every render node.

<Cards>
<Card icon="computer" title="Workstations" href="/docs/guides/admin/set-up-ayon/workstations">Install the launcher, reach the storage, and set up render nodes and remote artists.</Card>
</Cards>

## Learn more

- [Set up your studio](../../start/set-up-your-studio.md): from an empty server to a first published model.
- [How AYON works](../../../reference/server/index.md): how the parts work together.
