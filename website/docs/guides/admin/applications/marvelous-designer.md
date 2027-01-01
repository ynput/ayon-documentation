---
title: "Set up Marvelous Designer"
sidebar_label: "Marvelous Designer"
description: "How to set up Marvelous Designer and CLO for AYON: the addon, the executable in the Applications addon, the tasks that offer it, the Qt binding and plugins directories, installing PySide6 by hand, and the export formats."
icon: marvelous-designer
help_article: 2112433
guide_for: marvelous-designer
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up Marvelous Designer

To use Marvelous Designer or CLO with AYON:

1. [Add the Marvelous Designer addon to the production bundle](#add-the-marvelous-designer-addon-to-the-production-bundle).
2. [Set the Marvelous Designer executable in the Applications addon](#set-the-marvelous-designer-executable-in-the-applications-addon). The default is the Personal edition.
3. [Choose the tasks that offer Marvelous Designer](#choose-the-tasks-that-offer-marvelous-designer) in the Applications Filters. By default, every task does.
4. [Set the Marvelous Designer folders for PySide and the AYON plugin](#set-the-marvelous-designer-folders-for-pyside-and-the-ayon-plugin). A launch hook installs both there.
5. [Set up CLO by hand](#set-up-clo-by-hand), if you use it. The launch hooks don't run for CLO.
6. [Choose the export formats of Marvelous Designer](#choose-the-export-formats-of-marvelous-designer).

## Add the Marvelous Designer addon to the production bundle

Install the **Marvelous Designer** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Marvelous Designer executable in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/marvelousdesigner/variants" scope="studio" />

The [Marvelous Designer entry](../../../reference/addons/applications/settings.md#marvelous-designer) in the settings of the Applications addon has one variant, 2025, with the path of the **Personal** edition on Windows. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON.

Check that the executable path exists on the workstations, and change it for another edition. The default is:

```text title="Executables > Windows"
C:\Program Files\Marvelous Designer Personal\MarvelousDesigner_Personal.exe
```

CLO has its own [entry](../../../reference/addons/applications/settings.md#clo), at `ayon+settings://applications/applications/clo/variants`, with one variant for the edition **CLO Standalone OnlineAuth** on Windows.

## Choose the tasks that offer Marvelous Designer

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Marvelous Designer variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Marvelous Designer. Without a matching profile, Marvelous Designer isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Set the Marvelous Designer folders for PySide and the AYON plugin

<SettingLocation uri="ayon+settings://marvelous_designer/prelaunch_settings" scope="studio project" />

When Marvelous Designer is launched from AYON on a workstation, launch hooks install PySide6 6.10.1, which the AYON tools need, and register the AYON plugin. They do it in these two folders, shown with their defaults:

```text title="Qt Binding Directory"
/Users/Public/Documents/MarvelousDesigner/Configuration/python311/Lib/site-packages
```

```text title="Plugins Directory"
/Users/Public/Documents/MarvelousDesigner/Configuration/Plugins
```

Check that both folders exist on the workstations and that the users can write to them. AYON doesn't create them: when one is missing, that hook is skipped, with a warning in the launcher log. The first launch downloads PySide6 and needs access to PyPI. See the [Prelaunch settings](../../../reference/addons/marvelous-designer/settings.md#prelaunch-settings).

### Install PySide6 in Marvelous Designer by hand

On a workstation without access to PyPI, copy PySide6 from the Qt Binding Directory of a workstation that has it. The launch skips the packages that are already there.

To install it with pip instead, use any Python 3.9 or newer on the workstation, from a terminal that can write to the folder:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Qt Binding Directory>"
python -m pip install --ignore-installed PySide6==6.10.1 --target .
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<Qt Binding Directory>"
python3 -m pip install --ignore-installed PySide6==6.10.1 --target .
```

</TabItem>
</Tabs>

## Set up CLO by hand

AYON launches CLO in the context of the task, but the launch hooks of the addon run for Marvelous Designer only. CLO starts without a work file: open one with **Workfile...** in the AYON tools. Do the rest by hand:

1. On each workstation, install PySide6 into the `site-packages` folder of CLO's own Python, with the command [above](#install-pyside6-in-marvelous-designer-by-hand).
2. Set the two variables that the hook sets for Marvelous Designer in the environment of CLO, at `ayon+settings://applications/applications/clo/environment`:

   ```json title="Environment"
   {
     "QtDir": "<site-packages of CLO>",
     "QT_PLUGIN_PATH": "<site-packages of CLO>/PySide6/plugins"
   }
   ```

3. On each workstation, add the AYON plugin in CLO, see [Add the AYON menu](../../artists/dcc/marvelous-designer/publishing-and-loading.md#add-the-ayon-menu). Do it again after an update of the addon, since the path of the plugin contains the version.

## Choose the export formats of Marvelous Designer

<SettingLocation uri="ayon+settings://marvelous_designer/publish" scope="studio project" />

Garments are published as Alembic, OBJ and FBX. Turn off the formats that nobody uses, with **Enabled** of **Extract Point Cache**, **Extract OBJ** and **Extract FBX**. **Optional** lets the artist choose per publish, and **Active** is the state it starts with. See [Publishers](../../../reference/addons/marvelous-designer/settings.md#publishers).

## Learn more

- [Marvelous Designer addon](../../../reference/addons/marvelous-designer/index.md): features, products and publishing.
- [Marvelous Designer addon settings](../../../reference/addons/marvelous-designer/settings.md)
