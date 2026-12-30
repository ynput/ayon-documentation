---
title: "Set up ComfyUI"
sidebar_label: "ComfyUI"
description: "How to set up ComfyUI for AYON: the application entry, a local or a remote profile, shared models, and your own Python."
icon: comfyui
help_article: 6794401
guide_for: comfyui
---

# Set up ComfyUI

First decide where ComfyUI runs: on the artist's own machine, or on a server with a big graphics card. You can offer both.

You need the ComfyUI addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

## Add the application

AYON doesn't know ComfyUI as an application yet. In the settings of the **Applications** addon, add it under **Additional applications**. The name and the host name both have to be `comfyui`, in lowercase.

Add it to the [filters](../applications-and-tools.md#decide-who-gets-it) of the tasks that should have it.

## On the artist's machine

Download ComfyUI, and put it in a folder that the workstations can reach.

In the settings of the ComfyUI addon, add a **local** profile. It only needs a name and the path to the `ComfyUI` folder. If you use the portable version for Windows, that's the folder **inside** the one you unpacked.

You can use your project roots in the path, for example `{roots[work]}/tools/comfyui/ComfyUI`.

On Linux and macOS, you also need a Python. Leave the **managed virtual environment** on, so ComfyUI's libraries don't end up in your normal Python.

## On a server

This is the simpler way if your workstations are mixed. ComfyUI runs on one machine, and the artists connect to it.

1. Install ComfyUI on the server.
2. Copy the folder `ayon_menu` from the addon to ComfyUI's `custom_nodes`. Without it, artists see ComfyUI, but not AYON.
3. Start ComfyUI.
4. Add a **remote** profile in the settings, with its address.

When you update the addon, copy `ayon_menu` again.

## Share your models

Checkpoints are huge, so don't keep them on every machine. In the profile, add an entry under **Extra directories** that points to a shared folder. If its subfolders have the names ComfyUI uses, such as `checkpoints` and `loras`, AYON finds them by itself.

## Learn more

- [ComfyUI pipeline](../../../reference/addons/comfyui/pipeline.md): the connection, the ports and reverse proxies.
