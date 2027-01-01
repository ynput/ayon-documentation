---
title: "Set up the ArchivalTool"
sidebar_label: "ArchivalTool"
description: "How to delete old published versions and work files with the AYON ArchivalTool: the addon, the profiles that decide what is kept, analyzing a project, checking the report, and running the deletion."
icon: archival-tool
help_article: 7924402
guide_for: archival-tool
---

# Set up the ArchivalTool

The ArchivalTool deletes old published versions and work files from the storage. To set it up and use it:

1. [Add the ArchivalTool addon to the production bundle](#add-the-archivaltool-addon-to-the-production-bundle).
2. [Choose which published versions the ArchivalTool keeps](#choose-which-published-versions-the-archivaltool-keeps). The default profile deletes all but the last two versions of every product, except hero versions and what they need.
3. [Choose which work files the ArchivalTool deletes](#choose-which-work-files-the-archivaltool-deletes). The default profile deletes the work files of all tasks.
4. [Analyze a project with the ArchivalTool](#analyze-a-project-with-the-archivaltool). This deletes nothing.
5. [Check the ArchivalTool report and run it](#check-the-archivaltool-report-and-run-it). The deletion can't be undone.

## Add the ArchivalTool addon to the production bundle

Install the **ArchivalTool** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Choose which published versions the ArchivalTool keeps

<SettingLocation uri="ayon+settings://archival_tool/publish" scope="studio project" />

:::danger The default profiles delete

The profile `default` matches every product, and its deleting switches are on. Change it before the first analysis, try it on a test project, and have a backup.

:::

- **Product types** and **Product names**: the products of the profile, as regular expressions, for example `render`. Empty lists match everything.
- **Keep versions**: the number of newest versions that stay, 2 by default.
- **Delete files**, **Delete reviewables** and **Delete in DB**: what is deleted of the others. With **Delete in DB** off, the version stays visible in AYON without its files.
- **Copy kept files**: copies the versions that stay to **Copy to directory**, as an archive.

Some versions can be kept whatever the profiles say, at `ayon+settings://archival_tool`. Versions that they depend on are kept too:

- **Protected product types** and **Protected version tags**: versions of these product types, or with one of these tags.
- **Protect hero versions**: hero versions and the versions they were made from. It's on by default.
- **Minimum age before deletion (days)**: versions that are newer. It's `0` by default, which protects none.

![A profile for published files](assets/archival-tool/archival-tool-06.webp)

## Choose which work files the ArchivalTool deletes

<SettingLocation uri="ayon+settings://archival_tool/work" scope="studio project" />

- **Directory regex**: the names of the tasks, `.*` for all by default.
- **Delete known files**: files that AYON has made.
- **Delete unknown files**: everything else in the work folder, such as references that artists put there. Turn it off if there may be files that exist nowhere else.

The fields are in [Work area configs](../../../reference/addons/archival-tool/settings.md#work-area-configs).

## Analyze a project with the ArchivalTool

As an admin, select a folder in the web app and run **Analyse in Archival Tool** from its actions. It analyzes the folder and everything below it. It runs on your workstation, so the AYON launcher has to be running there, with access to the project storage. For the same folders again, for example after a change in the settings, click **Analyse again** in the analysis.

## Check the ArchivalTool report and run it

Open the **ArchivalTool** tab of the project and select the analysis. It shows what would be deleted and kept for each profile. At the top are the totals, such as **Space to free** and **Published versions to delete**. Click **View files** to see the paths, and **See why** for the versions that are kept by the protection. If the check of the dependencies didn't finish, every published version is kept, and a warning says so.

To change what is deleted for this analysis only, change the switches under **When deleting** and click **Save changes**. Then click **Delete…** and confirm. The deletion runs on your workstation, and the page shows the results when it's done.

Nothing runs on its own. For a script, use the [commands](../../../reference/addons/archival-tool/index.md#command-line) `analyse` and `delete`.

## Learn more

- [ArchivalTool addon](../../../reference/addons/archival-tool/index.md)
- [ArchivalTool addon settings](../../../reference/addons/archival-tool/settings.md)
