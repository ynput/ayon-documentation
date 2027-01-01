---
title: "Set up Fusion"
sidebar_label: "Fusion"
description: "How to set up Fusion for AYON: the Fusion addon, installing Python 3, Fusion versions in the Applications addon, the Python home variable of each version, the tasks that offer it, PySide2, and rendering on Deadline."
icon: fusion
guide_for: fusion
---

# Set up Fusion

To use Fusion with AYON:

1. [Add the Fusion addon to the production bundle](#add-the-fusion-addon-to-the-production-bundle).
2. [Install Python 3 for Fusion](#install-python-3-for-fusion) on every workstation. Fusion doesn't ship with one.
3. [Set the Fusion versions in the Applications addon](#set-the-fusion-versions-in-the-applications-addon): one variant per version, with the version number in its name.
4. [Set the Python folder of Fusion](#set-the-python-folder-of-fusion) in the environment of the application. Fusion doesn't launch without it.
5. [Choose the tasks that offer Fusion](#choose-the-tasks-that-offer-fusion) in the Applications Filters. By default, every task does.
6. [Check PySide2 in Fusion's Python](#check-pyside2-in-fusions-python). A launch hook installs it when it's missing.
7. [Render Fusion on Deadline](#render-fusion-on-deadline), if you use it.

## Add the Fusion addon to the production bundle

Install the **Fusion** addon from the Market; it also comes with the pipeline releases. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Install Python 3 for Fusion

Fusion runs the AYON tools in a Python 3 that is installed on the workstation:

| Fusion | Python |
|---|---|
| 18 and newer | 3.9 or 3.10. PySide2, which the launch hook installs, has no packages for newer versions. |
| 9, 16 and 17 | 3.6 |

## Set the Fusion versions in the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/fusion/variants" scope="studio" />

Fusion versions are the variants of the [Fusion entry](../../../reference/addons/applications/settings.md#fusion) in the settings of the Applications addon. To open it, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON. The defaults are 20, 19, 18 and 17, with the default install path on Windows. There is no default path for Linux and macOS.

For each Fusion version in the studio, check that there is a variant and that its executable path exists on the workstations.

To add a version, for example Fusion 21:

1. Copy this variant:

   ```json title="Fusion 21 variant"
   {
     "name": "21",
     "label": "21",
     "group_label": "",
     "show_grouped": true,
     "executables": {
       "windows": [
         "C:\\Program Files\\Blackmagic Design\\Fusion 21\\Fusion.exe"
       ],
       "linux": [
         "/opt/BlackmagicDesign/Fusion21/Fusion"
       ],
       "darwin": [
         "/Applications/Blackmagic Fusion 21/Fusion.app"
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

Name the variant with the major version only, such as `21`. AYON reads the Fusion version from the name: it knows 9 and 16 to 21, and the launch stops when the name has none of these numbers. The fields are described in [Variant](../../../reference/addons/applications/settings.md#variant).

## Set the Python folder of Fusion

<SettingLocation uri="ayon+settings://applications/applications/fusion/environment" scope="studio" />

The environment of Fusion points to the Python folder. This is the default, for Fusion 18 and newer:

```json title="Environment"
{
    "FUSION_PYTHON3_HOME": {
        "windows": "{LOCALAPPDATA}/Programs/Python/Python39",
        "darwin": "~/Library/Python/3.9/bin",
        "linux": "/opt/Python/3.9/bin"
    }
}
```

Change the paths to the folder that holds `python.exe` on Windows, and `python3` on Linux and macOS. When the folder doesn't exist, the launch stops with **Python 3 is not installed at the provided path**.

Older versions use another variable, set in the environment of their variant: `FUSION16_PYTHON36_HOME` for Fusion 16 and 17, and `FUSION_PYTHON36_HOME` for Fusion 9.

## Choose the tasks that offer Fusion

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the Fusion variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use Fusion. Without a matching profile, Fusion isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Check PySide2 in Fusion's Python

The AYON tools in Fusion are Qt windows and need PySide in the Python set above. When Fusion is launched from AYON on a workstation, a launch hook looks for it and runs `pip install PySide2` when it's missing. On Windows, this asks for administrator rights if the user can't write to the Python folder. To turn the hook off, use **Install PySide2** in the [Hooks](../../../reference/addons/fusion/settings.md#hooks) settings.

When the AYON tools don't open, run **AYON > Admin > Install PySide2** in Fusion. On a workstation without access to PyPI, install PySide2 into this Python by hand.

## Render Fusion on Deadline

AYON submits Fusion renders to Deadline's own Fusion plug-in. No AYON plug-in is needed for Fusion itself:

1. In the Deadline Monitor, open **Tools > Configure Plugins > Fusion** and set the Fusion executables of the render nodes.
2. Check that the AYON plug-in is installed and configured in the Deadline repository. It publishes the rendered frames and is the same for all applications, see [Set up Deadline](../addons/deadline.md).

## Learn more

- [Fusion addon](../../../reference/addons/fusion/index.md): features, products and publishing.
- [Fusion addon settings](../../../reference/addons/fusion/settings.md)
