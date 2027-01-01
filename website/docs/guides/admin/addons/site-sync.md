---
title: "Set up Site Sync"
sidebar_label: "Site Sync"
description: "How to set up AYON Site Sync for remote artists: the SiteSync addon and its switch, a remote site on SFTP, Google Drive, Dropbox, Rclone or a local drive, the default sites of a project, the site settings of a remote artist, and the sync host in the studio."
icon: ayon
help_article: 3882937
guide_for: sitesync
---

# Set up Site Sync

Site Sync copies the published files between the studio storage and the computers of remote artists. To set it up:

1. [Add the SiteSync addon to the production bundle](#add-the-sitesync-addon-to-the-production-bundle).
2. [Turn on Site Sync](#turn-on-site-sync). It's off by default.
3. [Add a remote site to Site Sync](#add-a-remote-site-to-site-sync) that the studio and the artists can reach, such as an SFTP server.
4. [Set the default sites of Site Sync](#set-the-default-sites-of-site-sync). People in the studio need no change.
5. [Run the Site Sync host in the studio](#run-the-site-sync-host-in-the-studio), which copies the files between the studio storage and the remote site.
6. [Set up Site Sync for a remote artist](#set-up-site-sync-for-a-remote-artist): their folder and their two sites.

## Add the SiteSync addon to the production bundle

Install the **SiteSync** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Turn on Site Sync

<SettingLocation uri="ayon+settings://sitesync" scope="studio project" />

Turn on the switch next to the name of the addon, for the studio or only for the projects with remote artists.

## Add a remote site to Site Sync

<SettingLocation uri="ayon+settings://sitesync/sites" scope="studio" />

Two sites are built in: `studio` is the studio storage, and `local` the computer of each artist. Add a third one that both can reach, with a **Site name** and a **Provider**:

- **SFTP**: the host name, port, user name and root folder, and a password or an SSH key. The key has to be in OpenSSH format, not a `.ppk` of PuTTY. Test the connection with a client such as FileZilla first.
- **Google Drive**: in the Google Cloud Console, enable the Drive API and create a service account with a JSON key. Share the Drive folder with the email of the account, and set **Credentials url** to the path of the JSON file.
- **Local Drive**: a disk or network storage with a path, also over VPN.
- **Dropbox** and **Rclone**, which covers storages such as S3 and WebDAV.

![An SFTP site](assets/site-sync/site-sync-07.webp)

The fields of each provider are in [Sites](../../../reference/addons/sitesync/settings.md#sites).

## Set the default sites of Site Sync

<SettingLocation uri="ayon+settings://sitesync/config" scope="studio project" />

Everyone works on an active site, and their files are copied to and from a remote site.

- **User Default Active Site** and **User Default Remote Site**: keep `studio` for both when only some people work remotely. Nothing is copied then for the people in the studio.
- **Always accessible on sites**: the sites that every published file has to reach. Add `studio`, to get the publishes of remote artists into the studio, and your remote site, to make the publishes of the studio available to them.

![The sites of a project](assets/site-sync/site-sync-08.webp)

## Run the Site Sync host in the studio

One machine in the studio copies the files between the studio storage and the remote site. It needs the AYON launcher, and access to both. It isn't a service for the AYON Service Host.

1. Start the launcher once on this machine with the environment variable `AYON_SITE_ID` set to `studio`.
2. In the site settings of each project, choose `studio` as the active site and your remote site as the remote site of this machine.
3. Run this command, and keep it running:

```bash
ayon_console addon sitesync syncservice --active_site studio
```

On Linux and macOS, use `ayon` instead of `ayon_console`.

See [Run sync host service](../../../reference/addons/sitesync/index.md#run-sync-host-service).

## Set up Site Sync for a remote artist

<SettingLocation uri="ayon+settings://sitesync/local_setting?project=<project_name>&site=<site_id>" scope="site" />

In the **Site settings** of the project, on the computer of the artist:

- **My Active Site**: `local`
- **My Remote Site**: the name of your remote site
- **Local roots overrides**: the folder on their computer for each root of the project

![The settings of an artist at home](assets/site-sync/site-sync-09.webp)

The Loader then shows which files are on the computer, and the artist [downloads the others](../../artists/tools/load-and-update.md#working-from-home). Remove roots that don't exist on the computer, since they slow down the launcher.

## Tell Site Sync that two sites are the same storage

When the SFTP server gives access to the studio storage itself, nothing has to be copied. Add `studio` to **Alternative sites** of the SFTP site. A file on one of them then counts as being on both.

## What Site Sync copies

Site Sync copies published files. Work files stay where they are, except the last published one: when an artist opens a task without a work file on their computer, AYON can download it and continue from there. So the work file has to be published too.

## Learn more

- [SiteSync addon](../../../reference/addons/sitesync/index.md)
- [SiteSync addon settings](../../../reference/addons/sitesync/settings.md)
