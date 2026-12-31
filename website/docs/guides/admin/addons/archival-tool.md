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
2. [Choose which published versions the ArchivalTool keeps](#choose-which-published-versions-the-archivaltool-keeps). The default profile deletes all but the last two versions of every product.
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

![A profile for published files](assets/archival-tool/archival-tool-06.webp)

## Choose which work files the ArchivalTool deletes

<SettingLocation uri="ayon+settings://archival_tool/work" scope="studio project" />

- **Directory regex**: the names of the tasks, `.*` for all by default.
- **Delete known files**: files that AYON has made.
- **Delete unknown files**: everything else in the work folder, such as references that artists put there. Turn it off if there may be files that exist nowhere else.

The fields are in [Work area configs](../../../reference/addons/archival-tool/settings.md#work-area-configs).

## Analyze a project with the ArchivalTool

As an admin, select a folder in the web app and run **Analyse in Archival Tool** from its actions. It analyzes the folder and everything below it. It runs on your workstation, so the AYON launcher has to be running there, with access to the project storage.

## Check the ArchivalTool report and run it

Open the **Archival Tool** tab of the project. When the report has the status `analyse_finished`, click **Details**: it lists the paths that would be deleted and kept.

![A report](assets/archival-tool/archival-tool-04.webp)

To change something for this report only, click **Update config**. Then click **Run**. The deletion runs on your workstation, and the status changes to `delete_finished`.

Nothing runs on its own. For a script, use the [commands](../../../reference/addons/archival-tool/index.md#command-line) `analyse` and `delete`.

## Learn more

- [ArchivalTool addon](../../../reference/addons/archival-tool/index.md)
- [ArchivalTool addon settings](../../../reference/addons/archival-tool/settings.md)
