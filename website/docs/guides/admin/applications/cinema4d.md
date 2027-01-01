---
title: "Set up Cinema 4D"
sidebar_label: "Cinema 4D"
description: "How to set up Cinema 4D for AYON: the Cinema 4D addon, Cinema 4D versions in the Applications addon, the tasks that offer it, installing PySide with c4dpy, and rendering on Deadline."
icon: cinema4d
guide_for: cinema4d
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up Cinema 4D

To use Cinema 4D with AYON:

1. [Add the Cinema 4D addon to the production bundle](#add-the-cinema-4d-addon-to-the-production-bundle).
2. [Set the Cinema 4D versions in the Applications addon](#set-the-cinema-4d-versions-in-the-applications-addon): one variant per version, with its executables.
3. [Choose the tasks that offer Cinema 4D](#choose-the-tasks-that-offer-cinema-4d) in the Applications Filters. By default, every task does.
4. [Install PySide in Cinema 4D's Python](#install-pyside-in-cinema-4ds-python) on every workstation. AYON doesn't install it.
5. [Render Cinema 4D on Deadline](#render-cinema-4d-on-deadline). Renders published from AYON always go to the farm.

## Add the Cinema 4D addon to the production bundle

Install the **Cinema 4D** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Set the Cinema 4D versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/cinema4d/variants" scope="studio" />

Cinema 4D versions are the variants of the [Cinema 4D entry](../../../reference/addons/applications/settings.md#cinema4d) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 2025, 2024 and 2023, with the default install path on Windows. There is no default path for macOS.

For each Cinema 4D version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Cinema 4D 2026:

1. Copy this variant:

   ```json title="Cinema 4D 2026 variant"
   {
     "name": "2026",
     "label": "2026",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Maxon Cinema 4D 2026\\Cinema 4D.exe"
       ],
       "linux": [],
       "darwin": [
         "/Applications/Maxon Cinema 4D 2026/Cinema 4D.app"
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

The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Choose the tasks that offer Cinema 4D

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Cinema 4D variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Cinema 4D. Without a matching profile, Cinema 4D isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Install PySide in Cinema 4D's Python

The AYON tools in Cinema 4D are Qt windows and need PySide in the Python of Cinema 4D. Without it, there is no AYON menu. The addon doesn't install PySide, so it has to be done once per Cinema 4D version on every workstation.

1. Find the Python of Cinema 4D: `c4dpy.exe` in the Cinema 4D installation folder on Windows, and `c4dpy.app/Contents/MacOS/c4dpy` on macOS.
2. When `c4dpy` has no pip, download [get-pip.py](https://bootstrap.pypa.io/get-pip.py).
3. From a terminal that can write to the Cinema 4D installation folder (on Windows, run it as administrator; on macOS, use `sudo`), change to that folder, run `get-pip.py` if pip is missing, and install PySide6, or `PySide2` for an older release whose Python has no `PySide6`:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Cinema 4D folder>"
c4dpy.exe "<download folder>\get-pip.py"
c4dpy.exe -m pip install --ignore-installed PySide6
```

</TabItem>
<TabItem value="macos" label="macOS">

```bash
cd "<Cinema 4D folder>"
sudo c4dpy.app/Contents/MacOS/c4dpy "<download folder>/get-pip.py"
sudo c4dpy.app/Contents/MacOS/c4dpy -m pip install --ignore-installed PySide6
```

</TabItem>
</Tabs>

## Render Cinema 4D on Deadline

Cinema 4D renders are submitted to Deadline, with version 0.7.0 of the [Deadline addon](../../../reference/addons/deadline/index.md) or newer. No AYON plug-in is needed for Cinema 4D itself:

1. In the Deadline Monitor, open **Tools > Configure Plugins > Cinema4D** and set the Cinema 4D executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

## Learn more

- [Cinema 4D addon](../../../reference/addons/cinema4d/index.md): features, products and publishing.
- [Cinema 4D addon settings](../../../reference/addons/cinema4d/settings.md)
