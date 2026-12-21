---
title: Pipeline tools
description: "Overview of the AYON desktop tools: which step of the work each tool serves and whether it opens from the tray menu or from the AYON menu inside a host application, with the Tray and Launcher window and the Process Monitor for administrators."
verified: 2026-12-17
sources:
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/tools/tray/ui/tray.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/tools/utils/host_tools.py
  - https://github.com/ynput/ayon-core/tree/develop/client/ayon_core/tools
  - https://github.com/ynput/ayon-maya/blob/develop/client/ayon_maya/api/menu.py
  - https://github.com/ynput/ayon-applications/tree/develop/client/ayon_applications
  - https://github.com/ynput/ayon-traypublisher/blob/develop/client/ayon_traypublisher/addon.py
---

# Pipeline tools

The pipeline tools are the desktop windows through which artists and TDs work with AYON day to day. They are what keeps work consistent without anyone typing a path: the tools pick the context (project, folder, task), name and place the files from the project templates, and record what was loaded and published. Most of them are part of the core addon and look and behave the same in every integration; a few come from other addons.

The tools open from two places:

- **The tray menu** of the AYON launcher, outside any application. These tools work at the project level: starting work, browsing what was published, publishing files from disk, and monitoring.
- **The AYON menu inside a host application**, added by its integration. These tools work in the context of the open scene: its workfile, what it loaded and what it publishes. The menu is labeled **AYON** unless the launcher sets another `AYON_MENU_LABEL`, and entry names can differ slightly between integrations.

## Tools by step of the work

The order of the work, from launch to publish, is shown in [The pipeline, step by step](index.md#the-pipeline-step-by-step).

| Step | Tool | Opens from |
|---|---|---|
| Start work | [Tray and Launcher window](#tray-and-launcher-window) | Tray |
| Open or save work files | Workfiles | AYON menu |
| Bring in published work | Loader | AYON menu; from the tray as **Browser** |
| Manage what is loaded | Scene Inventory, Look Assigner | AYON menu |
| Create and publish | Publisher, [Tray Publisher](../addons/essentials/traypublisher/index.md) | AYON menu; the Tray Publisher from the tray |
| Read the console output of applications | [Process Monitor](#process-monitor) | Tray, **Admin** submenu |
| Try new tools | Experimental tools | AYON menu |

## Tray and Launcher window

The tray is the AYON launcher running in the system tray; its menu opens the desktop tools. The **Launcher** window lists the actions available for the selected project, folder and task, most commonly starting a host application in that context, and has its own list of the task's workfiles to start an application with a chosen file. The **Admin** submenu of the tray holds the **Console** (Python in the AYON environment of the tray), the **Publish report viewer** (exported publish reports) and the Process Monitor; the version entry of the menu opens a window with the server, bundle, site ID and environment variables of the process.

Opens from: the tray menu entry **Launcher**, or a double click on the tray icon.

## Process Monitor

Lists the applications started through AYON and shows their console output, for reading startup errors and logs of applications without a console window. Provided by the Applications addon.

Opens from: the tray menu > **Admin** > **Process Monitor**.

## Related

- [AYON launcher](launcher.md): the desktop application that runs the tray.
- [Publishing](publishing.md): how a publish runs.
- [Naming conventions](naming-conventions.md): the templates that name and place workfiles and published files.
- [Core addon](../addons/essentials/core/index.md): provides most of the tools; its [settings](../addons/essentials/core/settings.md#tools) shape them.
