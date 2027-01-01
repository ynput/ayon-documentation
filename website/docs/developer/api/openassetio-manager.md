---
title: AYON OpenAssetIO Manager Plugin
sidebar_label: OpenAssetIO Manager
description: "Developer setup of the experimental AYON OpenAssetIO Manager Plugin: what it implements and needs, creating its environment with uv, config.toml, the tool environment in the Applications addon with per-platform PYTHONPATH, testing in Nuke, and troubleshooting."
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/README.md
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/config.toml
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/pyproject.toml
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/tools/manage.ps1
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/plugin/ayon_openassetio_manager/manager_interface.py
  - https://github.com/ynput/ayon-openassetio-manager-plugin/blob/develop/plugin/ayon_openassetio_manager/ayon.py
---

# AYON OpenAssetIO Manager Plugin

This page sets up the [manager plugin](https://github.com/ynput/ayon-openassetio-manager-plugin) for development and testing, here with Nuke on Windows. What the plugin does and what it could bring to AYON is described in the [OpenAssetIO workflow](../../reference/pipeline/openassetio.md).

## Requirements

- The AYON launcher installed and run at least once on the workstation. The plugin gets the site ID from the server and loads the Core addon and the dependency package of the bundle from the launcher's storage (`addons/core_<version>` and `dependency_packages`), so the bundle needs a dependency package for the platform.
- A Production or Staging bundle. With a [dev bundle](../developer-mode.md), the Core addon is not in the launcher storage and the plugin fails to start.
- `AYON_SERVER_URL`, `AYON_API_KEY` and `AYON_BUNDLE_NAME`, from the environment or from the config file, where the file takes precedence. An application launched from AYON has them in its environment.

## Setup

1. **Get the plugin.** Clone the repository and create its Python environment with [uv](https://docs.astral.sh/uv/), which installs the dependencies into `.venv`. The Python version of the environment must match the Python of the application, for example 3.11 for Nuke 16.

   ```shell
   git clone https://github.com/ynput/ayon-openassetio-manager-plugin.git
   cd ayon-openassetio-manager-plugin
   uv sync --all-extras --python 3.11
   ```

   The generated trait classes are part of the repository, in `plugin/ayon_openassetio_manager/ayon_traits`. After a change of `traits.yml`, `.\tools\manage.ps1 generate-traits` generates them again on Windows.

   :::caution The `create-env` command does not work
   The repository has a PowerShell script, `tools/manage.ps1`, whose `create-env` command stops with an error, since it calls a function that the script doesn't have. Use `uv sync` as above.
   :::

2. **Configure the plugin.** `config.toml` in the repository tells OpenAssetIO which manager to use (`io.ynput.ayon.openassetio.manager`). Its `[manager.settings]` section sets `AYON_SERVER_URL` and `AYON_BUNDLE_NAME`. Remove the section to take the values from the environment of the launch, or set them to the server and the bundle. Values in the file take precedence over the environment, so the section of the repository, which points to `http://localhost:5000`, has to be removed or edited.

3. **Add a tool.** In the [Tools Definitions](../../reference/addons/applications/settings.md#tools-definitions) of the Applications addon, add a tool with this environment, and add the tool to a profile of the [Tool Filters](../../reference/addons/applications/settings.md#tool-filters) for the project and the application. The `site-packages` folder of the environment differs per platform, so `PYTHONPATH` has a value per platform, see [Environment values](../../reference/addons/applications/settings.md#environment-values):

   ```json
   {
     "AYON_OPENASSETIO_ROOT": "E:/ASWF/ayon-openassetio-manager-plugin",
     "OPENASSETIO_DEFAULT_CONFIG": "{AYON_OPENASSETIO_ROOT}/config.toml",
     "OPENASSETIO_PLUGIN_PATH": "{AYON_OPENASSETIO_ROOT}/plugin",
     "PYTHONPATH": {
       "windows": ["{PYTHONPATH}", "{AYON_OPENASSETIO_ROOT}/.venv/Lib/site-packages"],
       "linux": ["{PYTHONPATH}", "{AYON_OPENASSETIO_ROOT}/.venv/lib/python3.11/site-packages"],
       "darwin": ["{PYTHONPATH}", "{AYON_OPENASSETIO_ROOT}/.venv/lib/python3.11/site-packages"]
     }
   }
   ```

   `OPENASSETIO_PLUGIN_PATH` points to the `plugin` folder that holds the plugin package, not to the package itself.

4. **Try it in Nuke.** Start Nuke 15 or newer from AYON with the tool, create a Read node and paste the entity URI of a published representation, for example `ayon+entity://<project>/<folder>?product=<product>&version=<version>&representation=exr`, into its file knob. The Read node loads the published files with the frame range of the version.

## Troubleshooting

The errors of the plugin are in the output of the application, which the [Process Monitor](../../reference/pipeline/process-monitor.md) shows for applications launched from AYON. The plugin prefixes them with `[Asset System Error]`.

![The AYON Process Monitor with a Nuke process selected; its output shows "[Asset System Error] Failed to create the default OpenAssetIO Manager" with a connection error to localhost port 5000](assets/openassetio/process-monitor-connection-error.webp)

- **Failed to create the default OpenAssetIO Manager, with a connection error**: the plugin can't reach the server. Here `config.toml` still has `http://localhost:5000` from the repository, which takes precedence over the server URL of the launch; remove the `[manager.settings]` section or set the URL of the server.
- **The Read node doesn't resolve the URI and there is no `[Asset System Error]`**: OpenAssetIO may have found no manager. Check `OPENASSETIO_DEFAULT_CONFIG` and `OPENASSETIO_PLUGIN_PATH` in the tool.
- **The plugin fails to load ayon-core**: the bundle is a dev bundle, or the launcher hasn't run with the bundle on the workstation, see [Requirements](#requirements).

## Related

- [OpenAssetIO workflow](../../reference/pipeline/openassetio.md): what the plugin brings to AYON
- [USD Resolver](usd-resolver.md): resolving AYON URIs in USD
- [Representation traits](../addon-development/traits.md)
- [OpenAssetIO documentation](https://docs.openassetio.org/OpenAssetIO/) on the OpenAssetIO site
