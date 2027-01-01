---
title: SiteSync tab
sidebar_label: SiteSync tab
description: "The SiteSync tab that the SiteSync addon adds to AYON projects: the local and remote site selection, the table of representations with their local and remote sync status and its filters, and the file details of a representation."
addon: sitesync
addon_repo: ayon-sitesync
addon_version: 1.4.4
addon_flags: []
verified: 2026-12-31
ui_purpose: "Shows the sync status of the representations of a project between a local and a remote site."
ui_location: "Project tab row > SiteSync"
ui_access: "Every user who can open the project"
sources:
  - https://github.com/ynput/ayon-sitesync/tree/1.4.4/frontend/src
---

# SiteSync tab

<PageInfo />

<!-- screenshot: SiteSync tab with the site selection and the representation table -->

The SiteSync addon adds this tab to every project. It shows where the published representations of the project are, between two sites; the sites and states are described on the [addon page](index.md#sites-and-providers). The tab only shows states: transfers are marked from the [Loader](../../pipeline/loader.md#site-sync) and done by the sync.

## Representation table

One row per representation, in pages, with the columns **Folder**, **Product**, **Version**, **Representation**, **File count**, **Local status** and **Remote status**. The rows only include folders the user can read.

## Site sync details

Selecting a representation in the representation table opens **Site sync details**: one row per file, with **Name**, **Size**, and its **Local** and **Remote** status.

## Controls and interactions

### Site selection

**Local site** and **Remote site** choose the two sites to compare. Their options are the active and remote sites that the current user has set for the project in the [site settings](../../web-ui/project/site-settings.md).

### Filters and sorting

The columns of the representation table filter and sort the rows:

- **Folder**, **Product** and **Version** filter by name or number.
- **Representation** filters by representation name, one or more.
- **Local status** and **Remote status** filter by sync state, one or more.
- All columns can be sorted, except **Representation** and **File count**.

## Related

- [SiteSync addon](index.md)
- [SiteSync settings](settings.md)
