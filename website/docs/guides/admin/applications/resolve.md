---
title: "Set up DaVinci Resolve"
sidebar_label: "DaVinci Resolve"
description: "How to set up DaVinci Resolve for AYON: the Resolve addon, Python with PySide6 and OpenTimelineIO, the Resolve executable and Python folder in the Applications addon, the tasks that offer it, and external scripting in Resolve."
icon: resolve
help_article: 3786946
guide_for: resolve
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Set up DaVinci Resolve

To use DaVinci Resolve with AYON:

1. [Add the DaVinci Resolve addon to the production bundle](#add-the-davinci-resolve-addon-to-the-production-bundle).
2. [Check the DaVinci Resolve edition](#check-the-davinci-resolve-edition). From version 21, AYON needs Resolve Studio.
3. [Install Python for DaVinci Resolve](#install-python-for-davinci-resolve) on every workstation, with PySide6 and OpenTimelineIO.
4. [Set the DaVinci Resolve executable in the Applications addon](#set-the-davinci-resolve-executable-in-the-applications-addon).
5. [Set the Python folder of DaVinci Resolve](#set-the-python-folder-of-davinci-resolve) in the environment of the application. Resolve doesn't launch without it.
6. [Choose the tasks that offer DaVinci Resolve](#choose-the-tasks-that-offer-davinci-resolve) in the Applications Filters. By default, every task does.
7. [Allow external scripting in DaVinci Resolve](#allow-external-scripting-in-davinci-resolve) on every workstation.

## Add the DaVinci Resolve addon to the production bundle

Install the **DaVinci Resolve** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Check the DaVinci Resolve edition

The free edition of DaVinci Resolve 21 and newer has no external scripting, so it can't run AYON; **Resolve Studio** can. Up to version 20, both work. The launch checks this and stops with a message, unless **Check Resolve license version compatibility on start** is off in the [Resolve settings](../../../reference/addons/resolve/settings.md#general).

## Install Python for DaVinci Resolve

Resolve runs the AYON tools in a Python that is installed on the workstation. Install Python 3.9, which the default settings expect, and add PySide6 and OpenTimelineIO to it. AYON doesn't install them.

From a terminal that can write to the Python folder:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```bat
cd "<Python folder>"
python.exe -m pip install PySide6 OpenTimelineIO
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
cd "<Python folder>/bin"
./python3 -m pip install PySide6 OpenTimelineIO
```

</TabItem>
</Tabs>

For Resolve 18 and 19, install version 0.17.0 of OpenTimelineIO: `OpenTimelineIO==0.17.0`.

## Set the DaVinci Resolve executable in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/resolve/variants" scope="studio" />

The [DaVinci Resolve entry](../../../reference/addons/applications/settings.md#resolve) in the settings of the Applications addon has one variant, `stable`, since a workstation has one Resolve at a time. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. Only Windows has a default path. For Linux and macOS:

1. Copy this variant:

   ```json title="DaVinci Resolve variant"
   {
     "name": "stable",
     "label": "",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:/Program Files/Blackmagic Design/DaVinci Resolve/Resolve.exe"
       ],
       "linux": [
         "/opt/resolve/bin/resolve"
       ],
       "darwin": [
         "/Applications/DaVinci Resolve/DaVinci Resolve.app"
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

2. Right-click the title of the variant **stable** and choose **Paste**.
3. Change the paths to yours, and click **Save changes**.

The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Set the Python folder of DaVinci Resolve

<SettingLocation uri="ayon+settings://applications/applications/resolve/environment" scope="studio" />

`RESOLVE_PYTHON3_HOME` in the environment of Resolve points to the Python folder. These are the defaults:

```json title="Environment"
{
    "RESOLVE_UTILITY_SCRIPTS_SOURCE_DIR": [],
    "RESOLVE_PYTHON3_HOME": {
        "windows": "{LOCALAPPDATA}/Programs/Python/Python39",
        "darwin": "~/Library/Python/3.9",
        "linux": "/opt/Python/3.9"
    }
}
```

Change the paths to the Python with PySide6 and OpenTimelineIO: the folder that holds `python.exe` on Windows, and the folder above `bin` on Linux and macOS. When the folder doesn't exist, Resolve doesn't launch.

## Choose the tasks that offer DaVinci Resolve

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the DaVinci Resolve variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use DaVinci Resolve. Without a matching profile, DaVinci Resolve isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Allow external scripting in DaVinci Resolve

On each workstation, open **Preferences > System > General** in Resolve, set **External scripting using** to **Local**, and restart Resolve. Without it, Resolve starts without AYON.

## When DaVinci Resolve has no AYON menu

Open the console on the Fusion page of Resolve and click **Py3**:

- **It's grayed out or shows an error**: Resolve doesn't find Python. Check `RESOLVE_PYTHON3_HOME`, and the Python version in the Fusion settings under **Script**.
- **It works**: PySide6 or OpenTimelineIO is missing in this Python. Install them with the Python that `RESOLVE_PYTHON3_HOME` points to.

## Learn more

- [Resolve addon](../../../reference/addons/resolve/index.md): features, products and publishing.
- [Resolve addon settings](../../../reference/addons/resolve/settings.md)
