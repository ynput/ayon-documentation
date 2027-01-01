---
title: "Running AYON"
sidebar_label: "Overview"
description: "How admins set up and look after AYON: the first setup, people and access, updates, applications, trackers and sign-in."
---

# Running AYON

You decide who gets in, which tools they have, and when anything changes. Most of it happens in the **Studio Settings**, and once it runs, it needs little attention.

## Quick Start

This is the shortest way from an empty server to an artist who can publish. If you haven't got a server yet, [Set up AYON](set-up-ayon/index.md) shows what you need.

**Install the pipeline.** Open the menu in the top right corner, choose **Update Pipeline**, pick the applications you use and confirm. You get a new **bundle**: a tested set of addons with a matching launcher. Press `B` twice, select it and set it to **Production**.

**Say where things are.** In the studio settings of the **Applications** addon, check the paths of your applications. In the project's **Anatomy**, set the root folder that your workstations share.

**Add an artist.** Press `U` twice, create a user, and give them access to a project with the group `artist`.

**Try it as they would.** Install the launcher on a workstation, sign in as that artist, start an application from a task and publish something. If this works, the rest will too.

:::tip Does AYON need a specific way of doing things?

One habit saves you trouble: **don't change the Production bundle while people are working.** Make a new bundle, test it in **Staging**, and switch when it's good. If something goes wrong, you switch back.

:::

## Walkthroughs

### Set up AYON

<Cards>
<Card icon="account_tree" title="Set up AYON" href="/docs/guides/admin/set-up-ayon">The three parts of every setup, and the choices you have.</Card>
<Card icon="dns" title="Update the server" href="/docs/guides/admin/update-the-server">For servers you host yourself: back up, update, roll back.</Card>
</Cards>

### People

<Cards>
<Card icon="person_add" title="Add people" href="/docs/guides/admin/add-people">Invite one artist or a whole team, and manage your seats.</Card>
<Card icon="lock" title="Control access" href="/docs/guides/admin/control-access">Decide who sees and changes what, from freelancers to producers.</Card>
<Card icon="key" title="Service users and secrets" href="/docs/guides/admin/service-users-and-secrets">Give scripts and services their own access, and store keys safely.</Card>
</Cards>

### Addons and settings

<Cards>
<Card icon="deployed_code_update" title="Install and update addons" href="/docs/guides/admin/install-and-update-addons">Test new versions before anyone notices, and go back if you need to.</Card>
<Card icon="tune" title="Change the settings" href="/docs/guides/admin/change-the-settings">Studio and project overrides, and copying settings to a new version.</Card>
<Card icon="ac_unit" title="Freeze a project" href="/docs/guides/admin/freeze-a-project">Keep a long production on the versions it started with.</Card>
</Cards>

### Pipeline

<Cards>
<Card icon="apps" title="Applications and tools" href="/docs/guides/admin/applications-and-tools">Add application versions, plugins and environments, and say who gets them.</Card>
<Card icon="palette" title="Manage colors" href="/docs/guides/admin/manage-colors">One OCIO config for every application.</Card>
<Card icon="dashboard_customize" title="Work file templates" href="/docs/guides/admin/work-file-templates">Let artists start with a scene that's already set up.</Card>
<Card icon="edit_attributes" title="Add your own attributes" href="/docs/guides/admin/add-your-own-attributes">Track what matters to your studio, with lists that fill themselves.</Card>
</Cards>

### Connect AYON

<Cards>
<Card icon="brush" title="Set up an application" href="/docs/guides/admin/applications">Maya, Nuke, Photoshop and all the others.</Card>
<Card icon="extension" title="Set up an addon" href="/docs/guides/admin/addons">The farm, Slack, Planner, Review and more.</Card>
</Cards>

Trackers and sign-in are in the list on the left.

## Learn more

- [Studio settings](../../reference/web-ui/studio/index.md): every page and option.
- [How AYON works](../../reference/server/index.md): bundles, permissions and settings in depth.
