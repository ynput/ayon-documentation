---
title: "Set up Unreal Engine"
sidebar_label: "Unreal Engine"
description: "How to set up Unreal Engine for AYON: the Unreal addon, engine versions in the Applications addon, the tasks that offer it, the compiled AYON plugin, PySide in Unreal's Python, project creation, the publish template for UAssets, and rendering on Deadline."
icon: unreal
help_article: 1738168
guide_for: unreal
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up Unreal Engine

To use Unreal Engine with AYON:

1. [Add the Unreal Engine addon to the production bundle](#add-the-unreal-engine-addon-to-the-production-bundle).
2. [Set the Unreal Engine versions in the Applications addon](#set-the-unreal-engine-versions-in-the-applications-addon): one variant per engine, named like `5-7`.
3. [Choose the tasks that offer Unreal Engine](#choose-the-tasks-that-offer-unreal-engine) in the Applications Filters. By default, every task does.
4. [Provide the AYON plugin for Unreal Engine](#provide-the-ayon-plugin-for-unreal-engine): compiled once for the studio, or built on each workstation at the first launch.
5. [Check PySide in Unreal Engine's Python](#check-pyside-in-unreal-engines-python). A launch hook installs it when it's missing, if it can write to the engine folder. On macOS, install it by hand.
6. [Choose how Unreal projects are created](#choose-how-unreal-projects-are-created): empty, from a template project, or not by AYON.
7. [Check the publish template for UAssets](#check-the-publish-template-for-uassets) in older AYON projects.
8. [Render Unreal Engine on Deadline](#render-unreal-engine-on-deadline), if you use it.

## Add the Unreal Engine addon to the production bundle

Install the **Unreal** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Unreal Engine versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/unreal/variants" scope="studio" />

Unreal Engine versions are the variants of the [Unreal Engine entry](../../../reference/addons/applications/settings.md#unreal-editor) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 5.2, 5.3 and 5.4, with the default install path of the Epic Games Launcher on Windows. There is no default path for Linux and macOS.

For each Unreal Engine version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Unreal Engine 5.7:

1. Copy this variant:

   ```json title="Unreal Engine 5.7 variant"
   {
     "name": "5-7",
     "label": "5.7",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Epic Games\\UE_5.7\\Engine\\Binaries\\Win64\\UnrealEditor.exe"
       ],
       "linux": [
         "/opt/UnrealEngine_5.7/Engine/Binaries/Linux/UnrealEditor"
       ],
       "darwin": [
         "/Users/Shared/Epic Games/UE_5.7/Engine/Binaries/Mac/UnrealEditor.app/Contents/MacOS/UnrealEditor"
       ]
     },
     "arguments": {
       "windows": [],
       "linux": [],
       "darwin": []
     },
     "environment": "{}",
     "redirect_output": true
   }
   ```

2. Under **Variants**, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

The name has to be the engine version with a dash, such as `5-7`. AYON reads the version from it, and any other name stops the launch. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Unreal Engine

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Unreal Engine variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Unreal Engine. Without a matching profile, Unreal Engine isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Provide the AYON plugin for Unreal Engine

Each engine needs the AYON plugin, compiled for its version, in `Engine/Plugins/Marketplace/Ayon`. There are three ways to get it there:

- **A compiled plugin for the whole studio**: put it in a shared folder, and set `AYON_BUILT_UNREAL_PLUGIN` in the environment of the variant. Each launch copies it into the engine.

  ```json title="Environment of the variant 5-7"
  {
      "AYON_BUILT_UNREAL_PLUGIN": "<shared folder>/UE_5.7/Ayon"
  }
  ```

  The folder has to hold the `Binaries` and `Intermediate` folders of the build.
- **Built on the workstation**: without the variable, the first launch builds the plugin when the engine has none. The workstation needs the C++ build tools of Unreal.
- **From Fab**: install [AYON Pipeline Integration](https://www.unrealengine.com/marketplace/en-US/product/ayon-pipeline-integration) into the engine.

The first two write to the engine folder, so the user needs write access to it. How the launch chooses is in [Launch and project preparation](../../../reference/addons/unreal/pipeline.md#launch-and-project-preparation).

## Check PySide in Unreal Engine's Python

<SettingLocation uri="ayon+settings://unreal/prelaunch_settings" scope="studio project" />

The AYON tools in Unreal are Qt windows and need PySide in Unreal's own Python: PySide6 for Unreal 5.4 and newer (Python 3.11), PySide2 for older engines.

When Unreal is launched from AYON on a workstation, a launch hook tries to import PySide with Unreal's Python and runs `pip install` when that fails. It doesn't ask for administrator rights. On macOS, the hook doesn't find Unreal's Python, so install PySide [by hand](#install-pyside-in-unreal-engine-by-hand). The [Prelaunch settings](../../../reference/addons/unreal/settings.md#prelaunch-settings) help when it can't install:

- **The user can't write to the engine folder**: turn on **Install to Launcher Data Path**. PySide then goes into the data folder of the AYON launcher, and `pip install` runs at every launch.
- **The workstation has no access to PyPI**: turn on **Use Offline Package Source**, and set **Offline Package Source Path** to a folder with the PySide packages.
- **PySide is deployed in another way**: turn off **Enabled**.

### Install PySide in Unreal Engine by hand

1. Find Unreal's Python: `Engine/Binaries/ThirdParty/Python3` in the Unreal installation folder, then `Win64/python.exe` on Windows, `Linux/bin/python3` on Linux and `Mac/bin/python3` on macOS.
2. From a terminal that can write to the Unreal installation folder (on Windows, run it as administrator), change to the folder of that Python and install PySide6, or `PySide2` for engines older than 5.4:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Unreal folder>\Engine\Binaries\ThirdParty\Python3\Win64"
python.exe -m pip install --ignore-installed PySide6 --target Lib
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<Unreal folder>/Engine/Binaries/ThirdParty/Python3/Linux/bin"
./python3 -m pip install --ignore-installed PySide6
```

On macOS, the folder is `Python3/Mac/bin`.

</TabItem>
</Tabs>

## Choose how Unreal projects are created

<SettingLocation uri="ayon+settings://unreal/project_setup" scope="studio project" />

The Unreal project is the workfile of the task. When a task has none yet, the [Project setup](../../../reference/addons/unreal/settings.md#project-setup) settings decide what the launch does:

- **Allow project creation** on, the default: AYON generates an empty project.
- **Use Existing UProject for Project Creation**: AYON copies your template project instead. Set it to the folder that holds the `.uproject` file.
- **Allow project creation** off, for example when the projects come from Perforce: with **Force existing project** on, the launch stops when the project is missing. With it off, Unreal starts without a project.

The project is named after the workfile. Unreal allows 20 characters at most, and a longer name stops the launch, so keep the file name of the work template short.

## Check the publish template for UAssets

An Unreal asset can't be renamed outside Unreal, so `uasset` and `umap` files need a publish template that keeps the file name. New AYON projects have it, named `unrealuasset`. For an older project, open its **Anatomy**, go to **Templates > Publish**, and add it with these values:

```text title="Directory"
{root[work]}/{project[name]}/{hierarchy}/{folder[name]}/publish/{product[type]}/{product[name]}/{@version}
```

```text title="File"
{originalBasename}.{ext}
```

The default **Template name profiles** in the Core settings use this template for `uasset` and `umap`. If the studio has changed them, check that these two are still there.

## Render Unreal Engine on Deadline

AYON submits Unreal renders to Deadline's own `UnrealEngine5` plug-in, with version 0.7.6 of the [Deadline addon](../../../reference/addons/deadline/index.md) or newer:

1. In the Deadline Monitor, open **Tools > Configure Plugins > UnrealEngine5** and set the Unreal executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).
3. Prepare a render queue and a render configuration in the Unreal project, see [Prepare the project](../../artists/dcc/unreal/rendering.md#prepare-the-project).

## Learn more

- [Unreal addon](../../../reference/addons/unreal/index.md): features, products and publishing.
- [Unreal addon settings](../../../reference/addons/unreal/settings.md)
