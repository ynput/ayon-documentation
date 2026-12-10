---
title: Applications addon
icon: ayon
sidebar_label: Overview
description: "The AYON Applications addon: how applications and tools are defined and filtered per task, the launch actions it adds to the web app, launching from the launcher and the command line, the Process Monitor, its server endpoints and stored data, and its settings."
addon: applications
addon_repo: ayon-applications
addon_version: 1.4.10
addon_surfaces: [frontend, pipeline, server, settings]
addon_requires: {server: ">=1.3.0", launcher: ">=1.1.0", core: ">=1.4.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-applications/tree/1.4.10
  - https://github.com/ynput/ayon-applications/releases
---

# Applications addon

<AddonInfo />

The Applications addon defines the software AYON can launch and the tools added to its environment, decides which applications and tools a task gets, and starts them with the AYON context. Pipeline admins set it up; artists use it every time they open an application from AYON.

## Requirements

- Executables of the applications installed on the workstations, at the paths set in the [Applications Definitions](settings.md#applications-definitions).
- The integration inside an application comes from that application's own addon, listed in the [addon catalogue](../../index.md); the Applications addon only launches it.

## Features

- **Applications and tools**: application groups and variants, additional applications and tools with their environments, see [Concepts](#concepts).
- **Filters per task**: the applications of a task type and the tools of a folder, task type or task, see [Applications Filters](settings.md#applications-filters).
- **Launching in context**: an application started for a task or a workfile, with the environment of the context, see [Launching](#launching).
- **Web app actions**: launch actions and a terminal for tasks and workfiles in the web app, see [Frontend](#frontend).
- **Command line**: launch and environment extraction commands of the launcher, see [Command line](#command-line).
- **Process Monitor**: the output of launched applications in a tray tool, see [Process Monitor](#process-monitor).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production). A [pipeline release](../../../ayon/web-ui/studio/bundles.md#pipeline-releases) already includes it.
2. Check the executables of the application variants against the installations of the studio, and turn off the groups the studio doesn't use, in the [Applications Definitions](settings.md#applications-definitions).
3. Add the studio's tools, such as renderers and plugins, in the [Tools Definitions](settings.md#tools-definitions).
4. Set which applications each task type gets in the [Applications Filters](settings.md#applications-filters), and which tools each context gets in the [Tool Filters](settings.md#tool-filters).

## Frontend

The Applications addon adds an **Applications** category of actions to the web app, for example in the [details panel](../../../ayon/web-ui/details-panel.md#header). The actions run on the workstation of the user through the AYON launcher, see [Web app actions run on the workstation](../../../pipeline/launcher.md#web-app-actions-run-on-the-workstation).

- **Application actions** (on a task): one per application variant that the [Applications Filters](settings.md#applications-filters) allow for the task type. Variants are grouped under their group label unless **Group in UI** is off for the variant. Each action has a **Skip last workfile** option that starts the application without opening the last workfile.
- **Terminal** (on a task): opens a terminal with the environment of the task.
- **Workfile actions** (on a workfile): the allowed application variants of the workfile's host, which open that workfile.

## Pipeline

### Concepts

| Term | Meaning |
|---|---|
| Application group | One application, for example Maya. It has a host name (the name of the pipeline integration), an enabled switch and an environment that applies to every version. |
| Application variant | One version of an application, for example Maya 2026, with its executables per platform, arguments and environment. Its full name is `<group>/<variant>`, for example `maya/2026`. |
| Additional application | An application without an AYON integration. It starts in the task environment but gets no AYON menu, creators or publish plugins. |
| Tool group and tool variant | A tool and its versions. A variant can be limited to host names and application variants, and its environment is merged into the application environment at launch. |
| Filter profile | A rule in the settings that selects the applications of a task type, or the tools of a folder, task type or task name. |

Environments are JSON objects. Values can be lists, can be split per platform (`windows`, `linux`, `darwin`) or per environment group (such as `farm`), and can refer to other variables in curly braces, see [Environment values](settings.md#environment-values).

### Launching

The addon starts an application for a task, or for an existing workfile, with the environment of the core addon, the application group, the variant and the selected tools. The launch hooks of Core, of the addon and of the host integration prepare the work directory and the scene to open, see [Launching in context](../../../pipeline/launcher.md#launching-in-context). On Windows, a pre-launch hook opens the **Terminal** application in a new console window.

The [Launcher window](../../../pipeline/tray-and-launcher-window.md#launcher-window) and the web app offer the same applications for a task. The **Open Source Workfile** action of the [Loader](../../../pipeline/loader.md) opens the workfile a published version came from in its application.

### Process Monitor

The **Process Monitor** in the tray shows the applications launched from AYON, with the output of the variants that have **Redirect output to Process Monitor** on (the default). See [Process Monitor](../../../pipeline/process-monitor.md).

### Publish plugins

- **Collect App Name**: adds the host name of the running application to the publish context.
- **Collect Applications farm environment variables**: adds `AYON_APP_NAME` to the environment of farm jobs.
- **Add app name to version data**: stores the application name in the data of the published version.

### Command line

The addon adds the command group `addon applications` to the AYON launcher, see [Addon commands](../../../pipeline/launcher-command-line.md#addon-commands).

| Command | Purpose |
|---|---|
| `extractenvironments` | Writes the environment variables of a context to a JSON file. Options select project, folder, task, application and an environment group such as `farm`. Farm integrations use it to build the environment of farm jobs. |
| `launch` | Launches an application by project, folder path and task name, optionally with a workfile path or `--use-last-workfile`. |
| `launch-by-id` | Launches an application for a task id. |
| `launch-by-workfile-id` | Launches an application for a workfile id. |
| `launch-debug-terminal` | Opens a terminal with the environment of a task. |

## Server

### Workfile hosts

Workfile actions need the host name stored on each workfile. The first time the addon is in a production bundle, it fills the missing host names of the workfiles of all projects from their file extensions, once.

### Application and tool attributes

:::danger Deprecated
The `applications` and `tools` attributes have no effect: applications and tools come only from the filters in the settings, see [Legacy application and tool attributes](settings.md#legacy-application-and-tool-attributes).
:::

### Custom icons

Icons for application groups can be uploaded to the server and picked in the settings of an additional application.

### Endpoints

Under `/api/addons/applications/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /apps`, `GET /apps/{project_name}` | The application variants of the studio or a project, with their executables and the **Show only available applications** value. |
| `GET /apps/{project_name}/task/{task_id}` | The application variants allowed for a task. |
| `GET /tools`, `GET /tools/{project_name}` | The tool variants of the studio or a project. |
| `GET /icons/{filename}` | An application icon, custom or built-in. |
| `GET /customIcons` | Lists the uploaded custom icons. |
| `GET`, `POST`, `PUT`, `DELETE /customIcons/{filename}` | Reads, uploads or deletes a custom icon. |

The application, tool and custom icon list endpoints need a signed-in user, and uploading or deleting a custom icon is for managers. Reading an icon needs no sign-in.

## Settings

<SettingLocation uri="ayon+settings://applications" scope="studio project" />

The settings define the applications and tools with their executables and environments, which are studio settings, and the filters that pick the applications and tools of a context, which can be overridden per project. Environment variables for all applications of a project are set in the [Core settings](../core/settings.md#project-project-environments). See the [settings page](settings.md).

## Related

- [AYON launcher](../../../pipeline/launcher.md)
- [Launcher command line](../../../pipeline/launcher-command-line.md)
- [Core addon](../core/index.md)
- [Farm](../../../pipeline/farm.md)
