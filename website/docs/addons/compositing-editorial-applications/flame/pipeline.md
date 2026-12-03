---
title: Flame pipeline
sidebar_label: Pipeline
description: "How AYON works with Autodesk Flame: the Flame project made through Wiretap, bookmarks and export presets, the AYON menus, editorial publishing of timeline clips as shots and plates, batch and batch render publishing, loading clips into reels and batch groups, color management, launch hooks and troubleshooting."
addon: flame
addon_repo: ayon-flame
addon_version: 1.5.0
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-flame/tree/1.5.0
---

# Flame pipeline

<AddonInfo />

How AYON works in Autodesk Flame: how the [Flame addon](index.md) prepares the Flame project, the menus it adds, how timeline clips, batch groups and batch renders are created, published and loaded, and how colors follow the project. The shared tools are described on their own pages; only the Flame-specific behavior is here.

## Flame project

### Project setup

Before Flame starts, the addon creates the Flame project through Wiretap so that it matches the AYON project: name, nickname (the project code), resolution, pixel aspect ratio and frame rate, mapped to the nearest rate in a fixed list. With color management enabled, the project also gets the frame depth, field dominance, and the SynColor policy (before Flame 2026) or the OCIO config (Flame 2026 and later) from the [color management settings](settings.md#color-management-imageio).

With **Automated Project setup** off in the [Hooks](settings.md#hooks) settings, the Wiretap setup is skipped: the Flame project with the AYON project name must already exist, and Flame starts in it with a new workspace.

The Wiretap setup needs these environment variables on the Flame application variant:

| Variable | Purpose |
|---|---|
| `AYON_FLAME_PYTHON_EXEC` | The Python executable of Flame. Required by the pre-launch hook. |
| `AYON_FLAME_PYTHONPATH` | The Python path of Flame. Required by the pre-launch hook. |
| `AYON_WIRETAP_TOOLS` | The Wiretap tools used to talk to the Wiretap server. |
| `FLAME_WIRETAP_VOLUME` | The Wiretap volume that holds the Flame projects. |
| `FLAME_WIRETAP_HOSTNAME`, `FLAME_WIRETAP_GROUP` | Optional. The Wiretap host and group. |

### Bookmarks and export presets

After Flame launches, the addon finds the Flame project folder in the [Flame project roots](settings.md#flame-project-roots) of the current Flame variant, and writes into it:

- **Bookmarks**: the [Project bookmarks](settings.md#project-bookmarks), so the AYON project folders appear in the Media Hub. Existing bookmarks are kept, except those with the same label or path, and the Flame default bookmarks **Project Home** and **Project Setups** can be removed.
- **Export presets**: the presets of a central folder, set in [Export presets](settings.md#export-presets), copied into the project presets and kept in sync on each launch. Presets removed from the central folder are removed from the project; presets made in the project are kept.

Flame 2026 and later keep these files in the project's `setups` folder, which the addon uses when it exists.

## AYON menus

The addon adds an **AYON** menu, the Flame form of the [AYON menu](../../../pipeline/ayon-menu.md), to four places in Flame. The first, disabled entry of each menu shows the current project name.

| Flame context | Entries |
|---|---|
| Main menu | **Load...** |
| Timeline | **Create...**, **Publish...**, **Load...** |
| Batch | **Create...**, **Publish...**, **Load...** |
| Media Panel | **Create...**, **Publish...**, **Load...** |

**Create...** and **Publish...** open the [Publisher](../../../pipeline/publisher.md) on its create or publish tab. **Load...** opens the [Loader](../../../pipeline/loader.md). There is no Scene Inventory: the version of a loaded clip is changed with Flame's own source versions action.

A studio menu of scripts can be added to these menus with the [Custom menu](settings.md#custom-menu) settings.

## Products

Which creators are offered depends on the Flame context the Publisher was opened from.

| Product base type | Creator | Context | What is published |
|---|---|---|---|
| `editorial` | **Create Publishable Clip** | Timeline | Marks the selected timeline clips for publishing and creates the shot, plate and audio instances below, with shot hierarchy, clip naming, handles and vertical sync options. |
| `shot` | **Editorial Shot** | Made by Create Publishable Clip | A shot folder with its frame range and handles. |
| `plate` | **Editorial Plate** | Made by Create Publishable Clip | A plate from a timeline clip. |
| `audio` | **Editorial Audio** | Made by Create Publishable Clip | The audio of a timeline clip, when **Include audio** is on. |
| `plate` | **Plate Reel Clip** | Media Panel | A plate from the selected reel clips. |
| `workfile` | **Batch** | Batch | The current batch group. Its instance data is stored in a Note node of the batch. |
| `render` | **Batch Render** | Batch | The output of a selected Write File node of the batch. |
| `workfile` | **Workfile** | Created automatically | The Flame workfile. |

**Create Publishable Clip** stores its data as markers on the clips. A clip that was converted to BatchFX or hard committed loses the link to its source media and cannot be published. How editorial publishing makes folders and shots from a timeline is described in [Editorial publishing](../../../pipeline/editorial-publishing.md).

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Flame adds.

### Editorial clips

- **Collect**: the current sequence is collected as an OpenTimelineIO timeline. New shots are collected from the marked clips with their hierarchy, tasks, handles, retime data and attributes parsed from segment comments. A handle longer than the media before or after the clip is shortened to the available media, with a warning in the log. Plates and audio are collected from timeline clips, and plates also from Media Panel clips.
- **Extract Product Resources**: transcodes the clip media with Flame XML export presets: a representation for clips with a missing media link, an optional thumbnail, optional additional representations, and optionally the clip's original media. A preset given by file name only is looked up in the shared presets of Flame, then in the central [export presets](#bookmarks-and-export-presets) folder, then in the presets installed with Flame. See [Extract Product Resources](settings.md#extract-product-resources).
- **Integrate Batch Groups**: creates a batch group per task and loads the published clip into it. Off by default.

### Batch and batch renders

- **Batch**: the batch group is exported as a consolidated JSON workfile, and the timeline as an `.otio` representation. After the publish, **Iterate Batch After Publish** saves the batch as a new iteration (optional, active by default).
- **Batch Render**: the batch is rendered in the foreground, once per publish, and the Write File outputs become representations with their colorspace and the representation tags of [Extract Batch Render](settings.md#extract-batch-render). When a custom staging directory profile of the core addon matches, the Write File node renders into that directory: it is set when the instance is created or its product, folder or task changes, **Validate Batch Render Custom Staging Dir** checks it with a repair action, and **Increment Batch Render Custom Staging Dir** points the node to the next version's directory after the publish.

### Validators

| Validator | Checks |
|---|---|
| **Validate Product Attributes** | The clip of an instance has no attribute problem flagged during collection. The failing clip is reported with its problem. The action **Deactivate publishing** switches the failing instances off. Off by default. |
| **Validate Timeline Segments** | The timeline clips can still be published: they are not converted to BatchFX or hard committed. The actions **Show Segments with Red Colour** and **Hide Failing Segments** mark the failing segments in the timeline. Off by default. |
| **Validate Batch Render Custom Staging Dir** | A Write File node of a batch render renders into the custom staging directory. Its repair action sets the output folder. Optional. |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

## Loading

Loaders place media in the Media Panel, using OpenClip files. They handle the product base types `render2d`, `source`, `plate`, `render` and `review`; the **Product types** list in the [Loader plugins](settings.md#loader-plugins) settings is empty by default.

| Loader | Products | Creates |
|---|---|---|
| **Load as clip** | Media products | A clip in a reel of a reel group (defaults **AYON_Reels** and **Loaded**). |
| **Load as clip to current batch** | Media products | A clip in a reel of the current batch group (default **AYON_LoadedReel**). |
| **Load batch** | `workfile` | The batch group of a published batch workfile. |

Clip and layer names come from templates in the loader settings. New versions are added to the OpenClip file of the clip, so Flame's source versions action can switch between them. The Flame Python API cannot place loaded media directly into a timeline. The media information is read with the `dl_get_media_info` tool of the running Flame version.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../../pipeline/color-management-on-launch.md) and [Color management in publishing](../../../pipeline/color-management-in-publishing.md). In Flame:

- The OCIO config of a Flame project is set only when the project is created. In Flame 2026 and later, when Flame starts and the project's OCIO config differs from the AYON one, a dialog warns that the published colorspaces might be wrong.
- Before Flame 2026, the SynColor colorspace names of Flame are mapped to OCIO names with the remapping rules of the [color management settings](settings.md#color-management-imageio).
- Published clips and batch renders get the colorspace of their source or Write File node.

## Launch hooks

These hooks run when Flame is started from the [Launcher](../../../pipeline/launcher.md) on the local machine:

- **Flame prelaunch**: creates the Flame project through Wiretap (unless **Automated Project setup** is off), adds the launch arguments and opens the file permissions of the project data.
- **Flame postlaunch**: writes the bookmarks and syncs the export presets.
- **Install OpenTimelineIO to Flame**: installs OpenTimelineIO into the Python environment of Flame. It can be turned off in the [Hooks](settings.md#hooks) settings.

## Troubleshooting

- **No bookmarks or export presets in the project**: the Flame project folder was not found. Check the [Flame project roots](settings.md#flame-project-roots) for the Flame variant and platform; the launcher log names the folders it tried.
- **OCIO config mismatch dialog**: the Flame project was created with another OCIO config than the one AYON uses now. Published colorspaces can be wrong until the project's config matches.
- **Validate Timeline Segments fails**: a clip was converted to BatchFX or hard committed and has no link to its source media. Use the actions to find the segments, then rebuild them from the source media or leave them out of the publish.
- **Shorter handles than set**: the source media has fewer frames before or after the clip than the handles ask for. The log of **Collect Shots** reports the shortened handles.

## Related

- [Flame addon](index.md)
- [Flame addon settings](settings.md)
- [Editorial publishing](../../../pipeline/editorial-publishing.md)
- [Hiero addon](../hiero/index.md)
