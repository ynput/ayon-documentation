---
title: "Set up Flame"
sidebar_label: "Flame"
description: "How to set up Autodesk Flame, Flame Assist and Flare for AYON: the Flame addon, Flame versions in the Applications addon with their Python and Wiretap paths, the Wiretap server, the tasks that offer Flame, and the folder of the Flame projects."
icon: flame
help_article: 3647766
guide_for: flame
---

# Set up Flame

To use Flame, Flame Assist or Flare with AYON:

1. [Add the Flame addon to the production bundle](#add-the-flame-addon-to-the-production-bundle).
2. [Set the Flame versions in the Applications addon](#set-the-flame-versions-in-the-applications-addon): one variant per version, with its executables and three paths that contain the version.
3. [Set the Wiretap server of Flame](#set-the-wiretap-server-of-flame) in the environment of the application. The defaults fit Wiretap on the Flame workstation.
4. [Choose the tasks that offer Flame](#choose-the-tasks-that-offer-flame) in the Applications Filters. By default, every task does.
5. [Set the folder of the Flame projects](#set-the-folder-of-the-flame-projects), if it isn't `/opt/Autodesk/project`.
6. [Check OpenTimelineIO in Flame's Python](#check-opentimelineio-in-flames-python). A launch hook installs it when it's missing.

## Add the Flame addon to the production bundle

Install the **Flame** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Flame versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/flame/variants" scope="studio" />

Flame versions are the variants of the [Flame entry](../../../reference/addons/applications/settings.md#flame) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2021, 2021.1, 2024.2 and 2026, with the default install paths on Linux and macOS.

For each Flame version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Flame 2026.2:

1. Copy this variant:

   ```json title="Flame 2026.2 variant"
   {
     "name": "2026-2",
     "label": "2026.2",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [],
       "linux": [
         "/opt/Autodesk/flame_2026.2/bin/flame"
       ],
       "darwin": [
         "/opt/Autodesk/flame_2026.2/bin/flame.app"
       ]
     },
     "arguments": {
       "windows": [],
       "linux": [],
       "darwin": []
     },
     "environment": "{\n    \"AYON_FLAME_PYTHON_EXEC\": \"/opt/Autodesk/python/2026.2/bin/python3.11\",\n    \"AYON_FLAME_PYTHONPATH\": \"/opt/Autodesk/flame_2026.2/python\",\n    \"AYON_WIRETAP_TOOLS\": \"/opt/Autodesk/wiretap/tools/2026.2\"\n}",
     "redirect_output": true
   }
   ```

2. Under **Variants**, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

The three variables in the environment have to match the Flame version, or the launch fails: `AYON_FLAME_PYTHON_EXEC` is Flame's Python, `AYON_FLAME_PYTHONPATH` its Python folder, and `AYON_WIRETAP_TOOLS` the Wiretap tools.

[Flame Assist](../../../reference/addons/applications/settings.md#flame-assist) and [Flare](../../../reference/addons/applications/settings.md#flare) have their own entries, with 2026.2 as the default. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

:::caution The launch hooks run for Flame only

Flame Assist and Flare start with the AYON tools, but AYON doesn't prepare anything for them: it doesn't create or open the Flame project, doesn't write bookmarks and export presets, and doesn't install OpenTimelineIO. The Wiretap server, the folder of the Flame projects and the check of OpenTimelineIO below are for Flame.

:::

## Set the Wiretap server of Flame

<SettingLocation uri="ayon+settings://applications/applications/flame/environment" scope="studio" />

Before Flame starts, a launch hook creates the Flame project through Wiretap, with the resolution and frame rate of the AYON project. The environment of Flame tells it which Wiretap server to use. These are the defaults:

```json title="Environment"
{
    "FLAME_SCRIPT_DIRS": {
        "windows": "",
        "darwin": "",
        "linux": ""
    },
    "FLAME_WIRETAP_HOSTNAME": "",
    "FLAME_WIRETAP_VOLUME": "stonefs",
    "FLAME_WIRETAP_GROUP": "staff"
}
```

| Variable | Value |
|---|---|
| `FLAME_WIRETAP_HOSTNAME` | The host of the Wiretap server. Empty when it runs on the Flame workstation. |
| `FLAME_WIRETAP_VOLUME` | The volume of the Flame projects. Flame 2026 and newer have no volumes and ignore it. |
| `FLAME_WIRETAP_GROUP` | The group that owns the Flame projects. It has to exist on the Wiretap host. |
| `FLAME_SCRIPT_DIRS` | Folders of your own Flame Python scripts, if you have any. |

To list the volumes, run this on the Flame workstation:

```bash
/opt/Autodesk/io/<Flame version>/bin/vic -v stonefs
```

When the Flame projects are created in another way, turn off **Automated Project setup** in the [Hooks](../../../reference/addons/flame/settings.md#hooks) settings. A Flame project with the name of the AYON project then has to exist already.

## Choose the tasks that offer Flame

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Flame variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Flame. Without a matching profile, Flame isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Set the folder of the Flame projects

<SettingLocation uri="ayon+settings://flame/flame_projects_root" scope="studio project" />

AYON writes its bookmarks and export presets into the Flame project on disk. The default folder is `/opt/Autodesk/project` for all versions. When yours is somewhere else, change **Path to Projects Folder**. For a different folder per version, add an entry whose **Name** is the name of the Flame variant, such as `2026-2`. Without a matching folder, Flame starts without the bookmarks and presets. See [Flame project roots](../../../reference/addons/flame/settings.md#flame-project-roots).

## Check OpenTimelineIO in Flame's Python

Editorial publishing from Flame needs OpenTimelineIO in Flame's Python. When it can't be imported, a launch hook runs `pip install` and puts it into the AYON launcher's data folder, not into Flame, so it needs no administrator rights. The workstation needs access to PyPI for it. To turn the hook off, use **Install OpenTimelineIO to Flame** in the [Hooks](../../../reference/addons/flame/settings.md#hooks) settings.

## Learn more

- [Flame addon](../../../reference/addons/flame/index.md): features, products and publishing.
- [Flame addon settings](../../../reference/addons/flame/settings.md)
