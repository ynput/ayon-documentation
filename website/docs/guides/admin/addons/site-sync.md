---
title: "Setting up Site Sync"
sidebar_label: "Site Sync"
description: "How to set up Site Sync in AYON so people outside the studio get the published files they need: sites, SFTP or Google Drive, and running it as a service."
icon: ayon
help_article: 3882937
guide_for: sitesync
---

# Setting up Site Sync

An artist at home doesn't need the whole project, only the files of their shot. With Site Sync, they get exactly those, and what they publish comes back to the studio.

It syncs **published files**. Work files stay where they are, except for the [last published one](#start-from-the-last-work-file).

You need the SiteSync addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

**In short**

1. [Add a site](#1-add-your-site) that the studio and the artist can both reach, such as an SFTP server.
2. [Turn it on for a project](#2-turn-it-on-for-a-project), and choose the default sites.
3. [Set up the artist at home](#3-set-up-the-artist-at-home): their folder and their sites.
4. [Run the sync in the studio](#4-keep-the-studio-in-sync), so new files go out by themselves.

## Sites

A site is a place where files are. Two always exist:

- **studio** is your shared storage.
- **local** is each person's own computer.

Between them, you usually need a third one that both can reach, such as an SFTP server or Google Drive. Files travel from the studio to that site, and from there to the artist.

Everybody has two sites at a time: an **active** one, where they work, and a **remote** one, where files come from and go to.

## 1. Add your site

Turn on Site Sync in the studio settings, and add a site. Choose what it is:

**SFTP:** enter the address, the folder, and a password **or** a key. The key has to be in OpenSSH format, not a `.ppk` from PuTTY. Try the connection with FileZilla first, as that's easier to debug.

**Google Drive:** in the Google Cloud Console, enable the Drive API and create a **service account**. Download its key as JSON, and share your Drive folder with the account's email. Then enter the path of that JSON in AYON.

**Local drive:** any disk you can open with a normal path, including a network drive over VPN.

![An SFTP site](assets/site-sync/site-sync-07.webp)

## 2. Turn it on for a project

In the project settings, enable Site Sync and choose the default sites. If only some people work outside, use `studio` for **both**. For everyone in the building, nothing changes.

![The sites of a project](assets/site-sync/site-sync-08.webp)

## 3. Set up the artist at home

They need two things in their **Site settings**:

- A **local root**: the folder on their computer for the project.
- Their sites: active `local`, and remote the one you've added.

![The settings of an artist at home](assets/site-sync/site-sync-09.webp)

From then on, their Loader shows what's on their computer, and they can [download the rest](../../artists/tools/load-and-update.md#working-from-home).

## 4. Keep the studio in sync

Somebody has to move the files between your storage and the SFTP server, also at night. Run Site Sync as a service on a machine in the studio:

```
ayon_console addon sitesync syncservice --active_site studio
```

Before that, start AYON on that machine once with the environment variable `AYON_SITE_ID` set to `studio`, and choose the sites for each project in its site settings.

In the project settings, add your site under **Always accessible on sites**. Then everything that's published also goes there.

## If both are the same disk

Is your SFTP server just another door to the studio storage? Then nothing has to be copied. Tell AYON that they're **alternative sites**. What's on one counts as being on the other.

## Start from the last work file

If an artist opens a task without a work file on their computer, AYON can download the last **published** one and continue from there. So ask people to keep the work file switched on when they publish.

:::caution

Remove sites and roots you no longer use. AYON keeps looking for them, and that makes the Launcher slow.

:::

## Learn more

- [Site Sync settings](../../../reference/addons/sitesync/settings.md): every option of the providers.
