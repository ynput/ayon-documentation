---
title: "Set up AYON"
sidebar_label: "Overview"
description: "The three parts of an AYON setup, the server, the service host and the workstations: what each one is for, the choices you have, and which of them your studio needs."
---

# Set up AYON

However big your studio is, setting up AYON comes down to three parts: a **server**, a **service host** and the **workstations**.

```mermaid
flowchart LR
  A["Your AYON setup"] --> S["1. Server<br/>one for the whole studio"]
  A --> H["2. Service host<br/>runs the services of addons"]
  A --> W["3. Workstations<br/>one launcher on each"]
  S --> C["On Ynput Cloud"]
  S --> O["On your own machine"]
```

**In short**

- You always need a **server**. To plan, track and review in the browser, that's enough.
- To open applications and publish from AYON, you also need the **workstations**.
- To connect a tracker, or for other addons that work in the background, you need a **service host**.

You can start with the server and add the rest later.

## 1. The server

It holds your projects, people and settings, and it's what everyone opens in the browser. You need one, and you choose where it runs. AYON is the same on both.

<Cards>
<Card icon="cloud" title="On Ynput Cloud" href="/docs/guides/admin/set-up-ayon/cloud">Ynput runs it for you, with updates and backups. There's nothing to install.</Card>
<Card icon="dns" title="Your own server" href="/docs/guides/admin/set-up-ayon/on-premise">You run it with Docker, on your own hardware or a virtual machine.</Card>
</Cards>

## 2. The service host

Some addons have a small program that has to run all the time, for example to keep AYON in step with ftrack, Flow or Kitsu. The service host is the machine that runs them. A server on Ynput Cloud already comes with one.

<Cards>
<Card icon="lan" title="Service host" href="/docs/guides/admin/set-up-ayon/service-host">Run it next to your server, or on another machine.</Card>
</Cards>

## 3. The workstations

Every artist needs the AYON launcher, their applications, and access to your storage. So does every render node.

<Cards>
<Card icon="computer" title="Workstations" href="/docs/guides/admin/set-up-ayon/workstations">Install the launcher, reach the files, and set up render nodes and people at home.</Card>
</Cards>

## Learn more

- [Set up your studio](../../start/set-up-your-studio.md): from an empty server to a first published model.
- [How AYON works](../../../reference/server/index.md): how the parts work together.
