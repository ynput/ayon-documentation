---
title: "Set up Blender"
sidebar_label: "Blender"
description: "How to set up Blender for AYON: the Blender addon, Blender versions in the Applications addon with their arguments and environment, the tasks that offer Blender, PySide in Blender's Python, and rendering Blender on Deadline."
icon: blender
guide_for: blender
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up Blender

To use Blender with AYON:

1. [Add the Blender addon to the production bundle](#add-the-blender-addon-to-the-production-bundle).
2. [Set the Blender versions in the Applications addon](#set-the-blender-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Blender](#choose-the-tasks-that-offer-blender) in the Applications Filters. By default, every task does.
4. [Check PySide in Blender's Python](#check-pyside-in-blenders-python). A launch hook installs it when it's missing, if it can write to the Blender folder.
5. [Render Blender on Deadline](#render-blender-on-deadline), if you use it: configure Deadline's Blender plug-in.

## Add the Blender addon to the production bundle

Install the **Blender** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Blender versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/blender/variants" scope="studio" />

Blender versions are the variants of the [Blender entry](../../../reference/addons/applications/settings.md#blender) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 3.6.5, 4.2, 4.4 and 5.0, with the default install path on Windows and macOS. There is no default path for Linux.

For each Blender version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Blender 4.5:

1. Copy this variant:

   ```json title="Blender 4.5 variant"
   {
     "name": "4-5",
     "label": "4.5",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Blender Foundation\\Blender 4.5\\blender.exe"
       ],
       "linux": [
         "/opt/blender-4.5/blender"
       ],
       "darwin": [
         "/Applications/Blender.app"
       ]
     },
     "arguments": {
       "windows": [
         "--python-use-system-env"
       ],
       "linux": [
         "--python-use-system-env"
       ],
       "darwin": [
         "--python-use-system-env"
       ]
     },
     "environment": "{\n    \"AYON_BLENDER_USE_SYSTEM_PATH\": \"1\"\n}",
     "redirect_output": true
   }
   ```

2. Under **Variants**, click the **+** button (**Add item**) below the last variant.
3. Right-click the title of the new variant, **Unnamed item**, and choose **Paste**.
4. Change the version and the paths to yours, and click **Save changes**.

The AYON integration needs `--python-use-system-env` to load. A launch hook adds it when a variant doesn't have it, unless **Add --python-use-system-env argument** is off in the [Hooks](../../../reference/addons/blender/settings.md#hooks) settings. `AYON_BLENDER_USE_SYSTEM_PATH` is for Blender 4.4 and newer, and keeps `BLENDER_USER_SCRIPTS` free for the scripts of the studio or the artist. For older versions, set the environment to `{}`. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

**Redirect output to Process Monitor** sends Blender's output to the [Process Monitor](../../../reference/pipeline/process-monitor.md) of the launcher. Turn it off on the variant to keep the output in Blender's system console.

## Choose the tasks that offer Blender

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Blender variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Blender. Without a matching profile, Blender isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check PySide in Blender's Python

The AYON tools in Blender, such as the Publisher and the Loader, are Qt windows and need PySide in Blender's own Python: PySide6 for Blender 4 and newer, PySide2 for Blender 3.

When Blender is launched from AYON on a workstation, a launch hook tries to import PySide with Blender's Python. If the import fails, it runs `pip install` there, with PySide6 6.10.2 for Blender 4 and newer. On Windows, this asks for administrator rights. To turn the hook off, use **Execute PySide hook** in the [Hooks](../../../reference/addons/blender/settings.md#hooks) settings.

The installation fails, and the AYON tools don't open, when:

- the user can't write to the Blender folder or get administrator rights;
- the workstation has no access to PyPI;
- the executable of the variant is a wrapper script outside the Blender installation folder. Then the hook doesn't find Blender's Python: set the path of Blender itself, or put the wrapper into the installation folder.

For the first two, or to prepare Blender before it's deployed, install PySide in Blender by hand.

### Install PySide in Blender by hand

1. Find Blender's Python: `<version>/python/bin` in the Blender installation folder, where `<version>` is the Blender version, such as `4.5`. On macOS, `<version>` is in `Blender.app/Contents/Resources`. It holds `python.exe` on Windows, and `python3.<N>` on Linux and macOS. In Blender, `import sys; print(sys.executable)` in the Python console shows the path too.
2. From a terminal that can write to the Blender installation folder (on Windows, run it as administrator), change to the folder of that Python and install PySide6, or `PySide2` for Blender 3:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Blender folder>\<version>\python\bin"
python.exe -m pip install --ignore-installed PySide6==6.10.2 --target "..\lib\site-packages"
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<Blender folder>/<version>/python/bin"
./python3.<N> -m pip install --ignore-installed PySide6==6.10.2
```

</TabItem>
</Tabs>

When the command fails with `No module named pip`, run the same Python with `-m ensurepip` first, then install again. Some Linux builds of Blender use the system Python; then install PySide into that Python.

## Render Blender on Deadline

AYON submits Blender renders to Deadline's own Blender plug-in. No AYON plug-in is needed for Blender itself:

1. In the Deadline Monitor, open **Tools > Configure Plugins > Blender** and set the Blender executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

## Learn more

- [Blender addon](../../../reference/addons/blender/index.md): features, products and publishing.
- [Blender addon settings](../../../reference/addons/blender/settings.md)
