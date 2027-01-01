---
title: "Set up ComfyUI"
sidebar_label: "ComfyUI"
description: "How to set up ComfyUI for AYON: the ComfyUI addon, ComfyUI as an additional application, the tasks that offer it, a local profile, a remote ComfyUI server with the ayon_menu plugin, and shared models."
icon: comfyui
help_article: 6794401
guide_for: comfyui
---

# Set up ComfyUI

To use ComfyUI with AYON:

1. [Add the ComfyUI addon to the production bundle](#add-the-comfyui-addon-to-the-production-bundle).
2. [Add ComfyUI to the Applications addon](#add-comfyui-to-the-applications-addon). It isn't one of the default applications.
3. [Choose the tasks that offer ComfyUI](#choose-the-tasks-that-offer-comfyui) in the Applications Filters. By default, every task does.
4. [Add a local ComfyUI profile](#add-a-local-comfyui-profile), when ComfyUI runs on the workstation of the artist.
5. [Connect to a remote ComfyUI server](#connect-to-a-remote-comfyui-server), when it runs on another machine. An artist who has both profiles chooses at launch.
6. [Share the ComfyUI models](#share-the-comfyui-models) between the workstations.

## Add the ComfyUI addon to the production bundle

Install the **ComfyUI** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Add ComfyUI to the Applications addon

<SettingLocation uri="ayon+settings://applications/applications/additional_apps" scope="studio" />

ComfyUI is added as an [additional application](../../../reference/addons/applications/settings.md#additional-applications). To open the setting, paste the location above into the [URI bar](../../../reference/web-ui/app-header.md#uri-bar) of AYON.

1. Copy this application:

   ```json title="ComfyUI application"
   {
     "enabled": true,
     "name": "comfyui",
     "label": "ComfyUI",
     "host_name": "comfyui",
     "icon": "",
     "environment": "{}",
     "variants": [
       {
         "name": "main",
         "label": "ComfyUI",
         "group_label": "",
         "show_grouped": true,
         "executables": {
           "windows": [
             "powershell.exe"
           ],
           "linux": [
             "/bin/bash"
           ],
           "darwin": [
             "/bin/bash"
           ]
         },
         "arguments": {
           "windows": [],
           "linux": [],
           "darwin": []
         },
         "environment": "{}",
         "redirect_output": false
       }
     ]
   }
   ```

2. Under **Additional Applications**, click the **+** button (**Add item**).
3. Right-click the title of the new application, **Unnamed item**, and choose **Paste**.
4. Click **Save changes**.

The name and the host name have to be `comfyui`, in lowercase. The executables are only placeholders that exist on every workstation: AYON launches an application only when it finds its executable, and the launch hook of the ComfyUI addon then replaces it with its own launch script. Where ComfyUI is, is set in the profiles below.

## Choose the tasks that offer ComfyUI

<SettingLocation uri="ayon+settings://applications/project_applications" scope="studio project" />

By default, one profile offers all applications for every task, and there is nothing to do. When the studio chooses the applications per task type, add the ComfyUI variants to the profiles of the [Applications Filters](../../../reference/addons/applications/settings.md#applications-filters) for the task types that use ComfyUI. Without a matching profile, ComfyUI isn't shown in the launcher for a task. How the profiles work is in [Applications and tools](../applications-and-tools.md#choose-which-tasks-offer-an-application).

## Add a local ComfyUI profile

<SettingLocation uri="ayon+settings://comfyui/local_settings/local_setting_list" scope="studio project" />

With a local profile, AYON starts ComfyUI on the workstation of the artist and adds its `ayon_menu` plugin at launch.

1. Get [ComfyUI](https://github.com/Comfy-Org/ComfyUI/releases), and put it in a folder that the workstations can reach.
2. Add an entry in the setting above, and set its **Setting name** and the ComfyUI folder for each platform. The folder is the one that contains ComfyUI itself. In the portable build for Windows, that's the `ComfyUI` folder inside the unpacked one.

The paths can use the roots of the project, for example `{roots[work]}/tools/comfyui/ComfyUI`.

On Windows, the portable build brings its own Python. For a ComfyUI that isn't the portable build, turn off **Is windows path a 'portable windows' build?** under **Launch configuration**. On Linux and macOS, AYON uses the `python3` of the workstation: keep **Use managed virtual environment with python** on, so that it installs the requirements of ComfyUI into an environment of their own. AYON opens ComfyUI in `x-terminal-emulator` on Linux, so the workstation needs that command. Local profiles haven't been tested on Linux and macOS: when one doesn't start, use a remote profile. The other fields are described in [Local configuration entry](../../../reference/addons/comfyui/settings.md#local-configuration-entry).

## Connect to a remote ComfyUI server

<SettingLocation uri="ayon+settings://comfyui/remote_settings/remote_setting_list" scope="studio project" />

With a remote profile, AYON connects to a ComfyUI that is already running. This is the simpler way for Linux and macOS workstations.

1. Install ComfyUI on the server.
2. Copy the folder `client/ayon_comfyui/_comfyui_plugin/ayon_menu` of the ComfyUI addon into `custom_nodes` of that ComfyUI. Without it, ComfyUI opens without the AYON tools. Copy it again after each update of the addon.
3. Start ComfyUI so that the workstations can reach it.
4. Add an entry in the setting above, and set its **Entry Name** and **ComfyUI Web Address**, for example `http://<server>:8188`.

The ports, and what a reverse proxy must not block, are in [ComfyUI pipeline](../../../reference/addons/comfyui/pipeline.md#wrapper-page). The fields are described in [ComfyUI remote launch options](../../../reference/addons/comfyui/settings.md#comfyui-remote-launch-options).

## Share the ComfyUI models

A local profile can load models from a shared folder, so that they aren't copied to every workstation. In the local profile, open **Launch configuration**, add an entry under **Extra directories**, and set the shared folder for each platform.

With the folder type **Automatic (Based on subdirectory name)**, AYON adds the subfolders that are named as in ComfyUI, such as `checkpoints` and `loras`.

## Learn more

- [ComfyUI addon](../../../reference/addons/comfyui/index.md): features, products and publishing.
- [ComfyUI addon settings](../../../reference/addons/comfyui/settings.md)
- [ComfyUI pipeline](../../../reference/addons/comfyui/pipeline.md): the connection, the ports and reverse proxies.
