---
title: OCIO configs addon
icon: ayon
sidebar_label: OCIO configs
description: "The OCIO configs addon (ayon_ocio): the built-in OpenColorIO configs (ACES 2.0, ACES 1.3, ACES 1.2 and Nuke default) it ships to workstations, the BUILTIN_OCIO_ROOT environment variable that points to them, and how the core addon uses them."
addon: ayon_ocio
addon_repo: ayon-ocio
addon_category: essentials
addon_version: 1.2.2
addon_surfaces: [pipeline]
addon_requires: {core: ">=0.3.0"}
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-ocio/tree/1.2.2
  - https://github.com/ynput/ayon-ocio/releases
---

# OCIO configs addon

<AddonInfo />

The OCIO configs addon (`ayon_ocio`, shown as **OCIO Distribution**) ships a set of ready-made [OpenColorIO](https://opencolorio.org/) configs to every workstation that runs the AYON launcher, and tells the rest of AYON where they are. It adds no menus, products or tools.

## Features

- **Built-in OCIO configs**: ACES and Nuke default configs on every workstation, see [Configs in the package](#configs-in-the-package).
- **`BUILTIN_OCIO_ROOT`**: one variable for the config paths of every machine, see [How the configs are used](#how-the-configs-are-used).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production). A [pipeline release](../../ayon/web-ui/studio/bundles.md#pipeline-releases) already includes it.
2. Choose the config of the studio or of a project in the [color management settings](../core/settings.md#color-management-imageio) of the core addon.

## Pipeline

### Configs in the package

The configs are part of the addon's client code, in a folder named `OpenColorIOConfigs`, so workstations get them with the addon and download nothing at run time. `create_package.py` builds the package from the `OpenColorIO-Configs-1.0.2.zip` archive and the ACES studio configs of the OpenColorIO-Config-ACES project, with checksums.

| Folder | Config file | Source |
|---|---|---|
| `aces_2.0` | `studio-config-v3.0.0_aces-v2.0_ocio-v2.4.ocio` | ACES studio config 3.0.0 (ACES 2.0, OCIO 2.4) |
| `aces_1.3` | `studio-config-v1.0.0_aces-v1.3_ocio-v2.1.ocio` | ACES studio config 1.0.0 (ACES 1.3, OCIO 2.1) |
| `aces_1.3` | `studio-config-v1.0.0_aces-v1.3_ocio-v2.0.ocio` | ACES studio config 1.0.0 (ACES 1.3, OCIO 2.0) |
| `aces_1.2`, `nuke-default` and others | `config.ocio` | `OpenColorIO-Configs-1.0.2.zip` |

The addon version can be set per project, so a project can keep the configs of another version, see [Project bundles](../../ayon/how-ayon-works/bundles.md#project-bundles).

### How the configs are used

The OCIO configs addon sets the global environment variable `BUILTIN_OCIO_ROOT` to the `OpenColorIOConfigs` folder of the installed addon version. The color management settings of the core addon list the built-in configs as `{BUILTIN_OCIO_ROOT}/...` paths, for example `aces_1.2/config.ocio` and `nuke-default/config.ocio`, so the paths resolve on every workstation to the configs of the version it has. When publishing, Core turns a colorspace path inside `BUILTIN_OCIO_ROOT` back into a `{BUILTIN_OCIO_ROOT}/...` template, so published data doesn't store a machine-specific path. See [Color management on launch](../../pipeline/color-management-on-launch.md#ocio-config-profiles).

Without the addon the variable is not set, and the default paths can't be solved (`TemplateUnsolved ... Missing keys: "BUILTIN_OCIO_ROOT"`). A custom config path, a published `ocioconfig` product or disabled color management avoid the variable, see [Core requirements](../core/index.md#requirements).

## Related

- [Core addon settings: Color management](../core/settings.md#color-management-imageio)
- [Color management on launch](../../pipeline/color-management-on-launch.md)
- [Color management in publishing](../../pipeline/color-management-in-publishing.md)
- [3rd party binaries addon](../3rd-party-binaries/index.md)
