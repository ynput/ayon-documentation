---
title: "Set up DaVinci Resolve"
sidebar_label: "DaVinci Resolve"
description: "How to set up DaVinci Resolve for AYON: Python with its libraries, the scripting preference, and what to check if the menu is missing."
icon: resolve
help_article: 3786946
guide_for: resolve
---

# Set up DaVinci Resolve

Resolve doesn't come with its own Python, so AYON needs one on every workstation.

You need the Resolve addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

:::caution Which edition?

From version 21, only **Resolve Studio** works with AYON, because the free edition no longer allows external scripts.

:::

## Install Python

Install **Python 3.9 or 3.10** on the workstation. Then add the two libraries AYON uses. Open a terminal in the Python folder:

```bat
python.exe -m pip install PySide6 OpenTimelineIO
```

On macOS and Linux, use `./python3` instead of `python.exe`. The [addon page](../../../reference/addons/resolve/index.md#installing-the-python-dependencies) has the versions that go with Resolve 18 and 19.

## Tell AYON where it is

In the settings of the **Applications** addon, find Resolve. In its environment, `RESOLVE_PYTHON3_HOME` points to the folder of that Python. It's already set to the usual place for Python 3.9, so you only have to change it if yours is somewhere else.

Check the executable of your version too. The one that's there is Resolve in its normal Windows folder. Then add it to the [filters](../applications-and-tools.md#decide-who-gets-it) of the tasks that should have it.

## Allow scripts in Resolve

On each workstation, open **Preferences → System → General** in Resolve, and set **External scripting using** to **Local**. Then restart Resolve.

## If there's no AYON menu

Open the console in Resolve's Fusion page and click **Py3**.

- **It's grayed out or shows an error:** Resolve can't find Python. Check `RESOLVE_PYTHON3_HOME`, and the Python version in the Fusion settings under **Script**.
- **It works:** the libraries may be missing. Install them again, with exactly the Python that the variable points to.

## Learn more

- [Resolve addon](../../../reference/addons/resolve/index.md): the requirements, and the setup for older versions.
