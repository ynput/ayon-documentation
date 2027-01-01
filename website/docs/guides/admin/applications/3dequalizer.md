---
title: "Set up 3DEqualizer"
sidebar_label: "3DEqualizer"
description: "How to set up 3DEqualizer for AYON: the 3DEqualizer addon, 3DEqualizer versions in the Applications addon, the tasks that offer it, and PySide in 3DE's Python."
icon: 3dequalizer
guide_for: 3dequalizer
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up 3DEqualizer

To use 3DEqualizer with AYON:

1. [Add the 3DEqualizer addon to the production bundle](#add-the-3dequalizer-addon-to-the-production-bundle).
2. [Set the 3DEqualizer versions in the Applications addon](#set-the-3dequalizer-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer 3DEqualizer](#choose-the-tasks-that-offer-3dequalizer) in the Applications Filters. By default, every task does.
4. [Check PySide in 3DEqualizer's Python](#check-pyside-in-3dequalizers-python). A launch hook installs it when it's missing, except PySide6 on Windows.

## Add the 3DEqualizer addon to the production bundle

Install the **3DEqualizer** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the 3DEqualizer versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/equalizer/variants" scope="studio" />

3DEqualizer versions are the variants of the [3DEqualizer entry](../../../reference/addons/applications/settings.md#3dequalizer) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The only default is 7.1v2, with a path for Windows.

For each 3DEqualizer version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example 3DEqualizer 8.0:

1. Copy this variant:

   ```json title="3DEqualizer 8.0 variant"
   {
     "name": "8-0",
     "label": "8.0",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\3DE4_win64_r8.0\\bin\\3DE4.exe"
       ],
       "linux": [
         "/opt/3DE4_linux64_r8.0/bin/3DE4"
       ],
       "darwin": []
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

The launch hook finds 3DE's Python from this path, so it has to lead to `3DE4` itself. When it leads to a wrapper script, set `TDE4_ROOT` to the 3DE installation folder in the environment of the variant. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer 3DEqualizer

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the 3DEqualizer variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use 3DEqualizer. Without a matching profile, 3DEqualizer isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check PySide in 3DEqualizer's Python

The AYON tools in 3DEqualizer are Qt windows and need PySide in the Python of 3DE: PySide2 for Python 3.10 and older, PySide6 for Python 3.11 and newer. The folder `sys_data/py3<N>_inst` in the 3DE installation folder shows the version: `py311_inst` is Python 3.11.

When 3DEqualizer is launched from AYON on a workstation, a launch hook looks for PySide in this Python and runs `pip install` there when it's missing. On Windows, this asks for administrator rights.

Install PySide by hand when:

- 3DE has Python 3.11 or newer on Windows, where the hook installs PySide2 only;
- the user can't write to the 3DE folder, for example on a network drive;
- the workstation has no access to PyPI.

### Install PySide in 3DEqualizer by hand

1. Find the Python of 3DE: `sys_data/py3<N>_inst` in the 3DE installation folder. It holds `python.exe` on Windows, and `python` or `python3.<N>m` on Linux and macOS.
2. From a terminal that can write to the 3DE installation folder (on Windows, run it as administrator), change to the folder of that Python and install PySide6, or `PySide2` for Python 3.10 and older:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<3DE folder>\sys_data\py3<N>_inst"
python.exe -m pip install --ignore-installed PySide6
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<3DE folder>/sys_data/py3<N>_inst"
./python -m pip install --ignore-installed PySide6
```

</TabItem>
</Tabs>

When the command fails with `No module named pip`, run the same Python with `-m ensurepip` first, then install again.

## Learn more

- [3DEqualizer addon](../../../reference/addons/3dequalizer/index.md): features, products and publishing.
- [3DEqualizer addon settings](../../../reference/addons/3dequalizer/settings.md)
