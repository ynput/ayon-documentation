---
title: Launcher command line
description: "The command line of the AYON launcher for technical directors and administrators: its executables, the launcher arguments, the Core addon commands and the addon commands, for terminals, scripts and render farms."
verified: 2026-11-21
sources:
  - https://github.com/ynput/ayon-launcher/blob/develop/start.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/cli.py
  - https://github.com/ynput/ayon-core/blob/develop/client/ayon_core/addon/click_wrap.py
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Launcher command line

The AYON launcher runs from a terminal, in scripts and on render farms as well as from the tray. This page lists its command line. What the launcher does is described in [AYON launcher](launcher.md), and its environment variables, shim and builds in [AYON launcher development](../developer/launcher/index.md).

## Executables

| Platform | Executable |
|---|---|
| Windows | `ayon.exe`, and `ayon_console.exe`, which opens a console with the output. `ayon.exe` has no console and no `stdout` or `stderr` output, so `ayon_console.exe` is the one for terminals and debugging. |
| Linux | `ayon` |
| macOS | `ayon` inside the app: `/Applications/AYON.app/Contents/MacOS/ayon` for the shim, which also waits for the launcher to finish. |

The examples on this page use the name of the executable. Run them from the launcher's installation folder (on macOS `/Applications/AYON.app/Contents/MacOS`), where PowerShell needs `.\` in front of the name and Linux and macOS shells `./`, or use the full path of the executable: the installers don't add the launcher to the `PATH`.

## Command line

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
ayon_console.exe [arguments] [command] [options]
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
ayon [arguments] [command] [options]
```

</TabItem>
</Tabs>

The launcher reads its own **arguments** first. Everything else goes to the command line of the Core addon, which provides the **commands**. Without a command, the launcher starts the tray. A path to a Python script in place of a command runs that script in the AYON context, with the arguments after it:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
ayon_console.exe C:\path\to\script.py arg1 arg2
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
ayon /path/to/script.py arg1 arg2
```

</TabItem>
</Tabs>

### Arguments

| Argument | Effect |
|---|---|
| `--use-staging` | Staging mode: the staging bundle and settings. |
| `--use-dev` | Development mode: the dev bundle of the logged-in user. See [Developer mode](../developer/developer-mode.md). |
| `--bundle <name>` | Uses the named bundle instead of the one of the current mode, for example to test a bundle before release. See [How to use different bundles with different projects?](https://community.ynput.io/t/how-to-use-different-bundles-with-different-projects/1096) on the forum. |
| `--project-bundle <name>` | Uses the named bundle as the project bundle. |
| `--project <name>` | Sets the project of the session. |
| `--ayon-login` | Shows the login dialog, to change the server or the user. Cannot be combined with `--headless`. |
| `--headless` | Shows no UI while the launcher starts. |
| `--verbose <level>` | Log level: `NOTSET`, `DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`, or a number. |
| `--debug` | Debug mode, with the `DEBUG` log level unless another level is set. |
| `--skip-headers` | Leaves out the headers in the console output. |
| `--skip-bootstrap` | Skips the bootstrap (updates and addon preparation). |
| `init-ayon-launcher` | Deploys the shim and registers the `ayon-launcher://` protocol scheme, then exits. The installer runs it. |

The launcher sets environment variables from these arguments, such as `AYON_USE_STAGING`, `AYON_USE_DEV` and `AYON_LOG_LEVEL`. The full list is in [Environment variables](../developer/launcher/index.md#environment-variables).

### Commands

A command follows the executable, with its options after it, for example to open the Browser:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
ayon_console.exe browser
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
ayon browser
```

</TabItem>
</Tabs>

These commands come from the [Core addon](../addons/essentials/core/index.md), not from the launcher itself: the launcher loads them from the Core version in the bundle, so they can change with Core releases. `--help` after a command lists its options.

| Command | Options | What it does |
|---|---|---|
| `tray` | `--force` closes a running tray first | Starts the tray. This is also what happens without a command. |
| `publish <JSON_PATH>` | `-t`, `--targets` | Publishes from a JSON file, as publish jobs on a render farm do. |
| `publish-report-viewer` | None | Opens the [Publish report viewer](tray-and-launcher-window.md#publish-report-viewer). |
| `browser` | None | Opens the [Loader](loader.md) without an application, as the Browser. |
| `contextselection <OUTPUT_PATH>` | `--project`, `--folder` (needs `--project`), `--strict` (the dialog can only be closed with a full context) | Opens the **Select Context** dialog and writes the chosen context to a JSON file. |
| `run <SCRIPT_PATH>` | Arguments for the script | Runs a Python script in the AYON context, like passing the script path directly. |
| `interactive` | None | Opens an interactive Python console in the AYON context. Does not work with `ayon.exe` on Windows. |
| `create-project-structure` | `--project` (required) | Creates the project folders set in the Core addon setting **Project folder structure**. |
| `deliver` | `--project` (required), and `--event_id` or `--version_ids` | Opens the delivery dialog for versions. |
| `version` | `--build` | Prints the launcher version. Deprecated. |

### Addon commands

Other addons can add commands of their own. These need `addon` and the name of the addon before the command:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
ayon_console.exe addon <addon name> <command> [options]
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
ayon addon <addon name> <command> [options]
```

</TabItem>
</Tabs>

`ayon_console.exe addon --help` lists the addons of the bundle that have commands, and `ayon_console.exe addon <addon name> --help` lists their commands. The commands of an addon are described on its page. These addons add commands:

| Addon | Name on the command line |
|---|---|
| [Applications](../addons/essentials/applications/index.md#command-line) | `applications` |
| [ArchivalTool](../addons/pipeline-features/archival-tool/index.md#command-line) | `archival_tool` |
| [Batch delivery](../addons/pipeline-features/batch-delivery/index.md#command-line) | `batchdelivery` |
| [Deadline Cloud](../addons/farm-managers/deadline-cloud/pipeline.md#command-line) | `deadline_cloud` |
| [Open RV](../addons/review-and-media-players/open-rv/pipeline.md#command-line) | `openrv` |
| [Review Desktop](../addons/production-tracking/review-desktop/index.md#command-line) | `review_desktop` |
| [SiteSync](../addons/pipeline-features/sitesync/index.md#command-line) | `sitesync` |
| [Slater](../addons/pipeline-features/slater/index.md#command-line) | `slater` |
| [TrayPublisher](../addons/essentials/traypublisher/pipeline.md#command-line) | `traypublisher` |
| [Web Publisher](../addons/pipeline-features/web-publisher/index.md#command-line) | `webpublisher` |
| [Workflow](../addons/automation/workflow/index.md#command-line) | `workflow` |
| [ZBrush](../addons/3d-applications/zbrush/pipeline.md#command-line) | `zbrush` |

For example, the Applications addon starts an application in a context:

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
ayon_console.exe addon applications launch --project <project> --folder <folder path> --task <task> --app <application>
```

</TabItem>
<TabItem value="unix" label="Linux & macOS">

```bash
ayon addon applications launch --project <project> --folder <folder path> --task <task> --app <application>
```

</TabItem>
</Tabs>

## Related

- [AYON launcher](launcher.md)
- [Tray and Launcher window](tray-and-launcher-window.md)
- [AYON launcher development](../developer/launcher/index.md)
- [Artist workstation setup](../ayon/workstation-setup.md)
- [Bundles](../ayon/how-ayon-works/bundles.md)
