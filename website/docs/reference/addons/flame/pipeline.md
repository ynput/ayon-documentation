---
title: Flame pipeline
sidebar_label: Pipeline
description: "How AYON works with Autodesk Flame: the Flame project made through Wiretap, bookmarks and export presets, the AYON menus, editorial publishing of timeline clips as shots and plates, batch and batch render publishing, loading clips into reels and batch groups, color management and troubleshooting."
addon: flame
addon_repo: ayon-flame
addon_version: 1.5.0
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-flame/tree/1.5.0
---

# Flame pipeline

<AddonInfo />

How AYON works in Autodesk Flame: how the [Flame addon](index.md) prepares the Flame project, the menus it adds, how timeline clips, batch groups and batch renders are created, published and loaded, and how colors follow the project. The shared tools are described on their own pages; only the Flame-specific behavior is here.

## Flame project

### Project setup

Before Flame starts on the local machine, a launch hook creates the Flame project through Wiretap so that it matches the AYON project: name, nickname (the project code), resolution, pixel aspect ratio and frame rate, mapped to the nearest rate in a fixed list. With color management enabled, the project also gets the frame depth, field dominance, and the SynColor policy (before Flame 2026) or the OCIO config (Flame 2026 and later) from the [color management settings](settings.md#color-management-imageio).

With **Automated Project setup** off in the [Hooks](settings.md#hooks) settings, the Wiretap setup is skipped: the Flame project with the AYON project name must already exist, and Flame starts in it with a new workspace.

The hook also adds the launch arguments and opens the file permissions of the project data. The launch reads these environment variables of the Flame application; the first three are set per variant and must match the Flame version installed:

| Variable | Purpose |
|---|---|
| `AYON_FLAME_PYTHON_EXEC` | The Python executable of Flame. Required by the pre-launch hook. |
| `AYON_FLAME_PYTHONPATH` | The Python path of Flame. Required by the pre-launch hook. |
| `AYON_WIRETAP_TOOLS` | The Wiretap tools used to talk to the Wiretap server. |
| `FLAME_WIRETAP_VOLUME` | The Wiretap volume that holds the Flame projects, `stonefs` by default. Flame's `vic` tool lists the volumes, for example `/opt/Autodesk/io/<Flame version>/bin/vic -v stonefs`. Flame 2026 and later have no volumes and ignore it. |
| `FLAME_WIRETAP_HOSTNAME` | Optional. The host of the Wiretap server; empty means the Flame machine (`localhost`). |
| `FLAME_WIRETAP_GROUP` | Optional. The group of the Flame project, `staff` by default. Empty means `staff` before Flame 2026, and the group of the current user from Flame 2026; a group that is set must exist on the Wiretap host. |
| `FLAME_SCRIPT_DIRS` | Optional. Folders of studio Flame Python scripts. The launch copies them, with the AYON scripts, into `/opt/Autodesk/shared/python`. |

### Bookmarks and export presets

After Flame launches, a launch hook finds the Flame project folder in the [Flame project roots](settings.md#flame-project-roots) of the current Flame variant, and writes into it:

- **Bookmarks**: the [Project bookmarks](settings.md#project-bookmarks), so the AYON project folders appear in the Media Hub. Existing bookmarks are kept, except those with the same label or path, and the Flame default bookmarks **Project Home** and **Project Setups** can be removed.
- **Export presets**: the presets of a central folder, set in [Export presets](settings.md#export-presets), copied into the project presets and kept in sync on each launch. Presets removed from the central folder are removed from the project; presets made in the project are kept.

Flame 2026 and later keep these files in the project's `setups` folder, which the addon uses when it exists.

### OpenTimelineIO

A launch hook installs OpenTimelineIO into the Python environment of Flame, which the editorial publish needs. It can be turned off in the [Hooks](settings.md#hooks) settings when the library is already installed.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The addon adds an **AYON** menu, the Flame form of the [AYON menu](../../pipeline/ayon-menu.md), in several places: the main menu, opened with the **Flame** button at the bottom right, and the menus that open on a right click in the timeline, Batch and the Media Panel, for example on a clip. Each menu starts with a disabled line that shows the current project name. The right-click menus have the Publisher and Loader entries; the main menu has only the Loader entry. There is no Workfiles tool, Scene Inventory or workfile action.

A studio menu of scripts can be added to the right-click menus with the [Custom menu](settings.md#custom-menu) settings.

</Column>
<Column>

![The AYON submenu in the Flame main menu, opened with the Flame button at the bottom right: the project line 0 - Test_Project, then 1 - Load... and 2 - Library...](assets/ayon-menu-main.webp)

![The AYON submenu in the right-click menu of a clip in Flame: the project line 0 - Test_Project, then 1 - Create..., 2 - Publish..., 3 - Load... and 4 - Library...](assets/ayon-menu-clip.webp)

</Column>
</Columns>

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `editorial` | **Create Publishable Clip** | Marks timeline clips for publishing and creates the shot, plate and audio instances below. |
| `shot` | **Editorial Shot** | A shot folder with its frame range and handles. Made by Create Publishable Clip. |
| `plate` | **Editorial Plate** | A plate from a timeline clip. Made by Create Publishable Clip. |
| `audio` | **Editorial Audio** | The audio of a timeline clip, when **Include audio** is on. Made by Create Publishable Clip. |
| `plate` | **Plate Reel Clip** | A plate from the selected reel clips in the Media Panel. |
| `workfile` | **Batch** | The current batch group. |
| `render` | **Batch Render** | The output of a selected Write File node of the batch. |
| `workfile` | **Workfile** | The Flame workfile, created automatically. |

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in an AYON menu). Which creators are offered depends on the Flame context the Publisher was opened from: the timeline for **Create Publishable Clip**, the Media Panel for **Plate Reel Clip**, Batch for **Batch** and **Batch Render**.

### Publishable clips

**Create Publishable Clip** works on the selected timeline clips (or all clips, with **Use only selected clip(s)** off). Its options set the shot parent hierarchy and the shot template keywords, the clip renaming with a name template and a sequence count, the product variant and plate product type, the source resolution, and whether audio is included. The data is stored as markers on the clips. How editorial publishing makes folders and shots from a timeline is described in [Editorial publishing](../../pipeline/editorial-publishing.md).

- **Vertical sync**: to publish several plate variants for one shot, rename the timeline tracks to the variant names (for example `P01`, `P02`), put the main plate on one track and stack the other plates on the other tracks, aligned with it and not longer. With **Enable Vertical Sync** on and that track as the **Hero track**, the clip on the hero track drives the shot (length, resolution), and the clips on the other tracks become plates of the same shot. With only a plate track and a review track, vertical sync isn't needed.
- **Review**: each plate instance has a **Review** switch and a **Reviewable Source**, either **[ Clip's media ]**, the clip's own source, or a track whose clips hold the review media.
- **Hidden options**: an administrator can hide options of the creator, so that artists only set the ones they need. The **Exposed Overrides** of the [Create Shot Clip](settings.md#create-shot-clip) settings list the options that artists see; a hidden option takes its value from the same settings. **Use only selected clip(s)**, **Product Variant**, **Plate Product Type** and **Reviewable Source** are always shown, and **Hero track** is shown when **Enable Vertical Sync** is exposed or on by default. All options are exposed by default.
- **Retimes**: a TimeWarp effect on a clip is detected and stored with the plate. The retime is computed with the logic of the FlameTimewarpML plugin, which handles most cases; some speed-based timewarps and unusual curves are known limits.

A clip that was converted to BatchFX or hard committed loses the link to its source media and cannot be published.

### Batch and batch render

The **Batch** creator stores its instance data in a Note node of the batch. **Batch Render** publishes the one Write File node selected in the batch. With another node selected, or with **Use Selection** off and nothing selected, it creates a new Write File node, connected to the selected node when that is a clip.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Flame adds.

### What a publish does

- **Collect**: the current sequence as an OpenTimelineIO timeline, the shots, plates and audio of the marked clips, Media Panel plates, the batch and its renders. See [Editorial clips](#editorial-clips) and [Batch and batch renders](#batch-and-batch-renders).
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: clip media transcoded with Flame export presets, the batch as a JSON workfile and the timeline as `.otio`, and the batch renders.
- **Integrate**: optionally a batch group per task with the published clip, and a new iteration of a published batch.

### Editorial clips

- **Collect**: new shots are collected from the marked clips with their hierarchy, tasks, handles, retime data and attributes parsed from segment comments. A handle longer than the media before or after the clip is shortened to the available media, with a warning in the log. Plates and audio are collected from timeline clips, and plates also from Media Panel clips.
- **Extract Product Resources**: transcodes the clip media with Flame XML export presets: a representation for clips with a missing media link, an optional thumbnail, optional additional representations, and optionally the clip's original media. A preset given by file name only is looked up in the shared presets of Flame, then in the central [export presets](#bookmarks-and-export-presets) folder, then in the presets installed with Flame. See [Extract Product Resources](settings.md#extract-product-resources).
- **Integrate Batch Groups**: creates a batch group per task and loads the published clip into it. Off by default.

### Batch and batch renders

- **Batch**: the batch group is exported as a consolidated JSON workfile, and the timeline as an `.otio` representation. After the publish, **Iterate Batch After Publish** saves the batch as a new iteration (optional, active by default).
- **Batch Render**: the batch is rendered in the foreground, once per publish, and the Write File outputs become representations with their colorspace and the representation tags of [Extract Batch Render](settings.md#extract-batch-render). When a custom staging directory profile of the core addon matches, the Write File node renders into that directory: it is set when the instance is created or its product, folder or task changes, **Validate Batch Render Custom Staging Dir** checks it, and **Increment Batch Render Custom Staging Dir** points the node to the next version's directory after the publish.

### Validators

- **Validate Product Attributes** (off by default) fails when collection flagged an attribute problem on the clip of an instance, and reports the clip with its problem. **Deactivate publishing** switches the failing instances off.
- **Validate Timeline Segments** (off by default) fails when a timeline clip was converted to BatchFX or hard committed. **Show Segments with Red Colour** and **Hide Failing Segments** mark the failing segments in the timeline.
- **Validate Batch Render Custom Staging Dir** (optional) fails when a Write File node of a batch render doesn't render into the custom staging directory. Its repair action sets the output folder.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in an AYON menu). Loaders place media in the Media Panel, using OpenClip files, and can't place it directly in a timeline, since the Flame Python API doesn't allow it. They handle the product base types `render2d`, `source`, `plate`, `render` and `review`; the **Product types** list in the [Loader plugins](settings.md#loader-plugins) settings is empty by default.

| Loader | Products | Creates |
|---|---|---|
| **Load as clip** | Media products | A clip in a reel of a reel group (defaults **AYON_Reels** and **Loaded**). |
| **Load as clip to current batch** | Media products | A clip in a reel of the current batch group (default **AYON_LoadedReel**). |
| **Load batch** | `workfile` | A new batch group with every published version of the batch as an iteration, the loaded version being the current one. |

Clip and layer names come from templates in the loader settings. New versions are added to the OpenClip file of the clip, so Flame's source versions action can switch between them. The media information is read with the `dl_get_media_info` tool of the running Flame version.

### Versions of loaded clips

Flame has no Scene Inventory. New versions are added to the OpenClip file of a loaded clip, so the version is changed with Flame's **Source Versions** action in the Reels and Media Panel menus.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md) and [Color management in publishing](../../pipeline/color-management-in-publishing.md). In Flame:

- The OCIO config of a Flame project is set only when the project is created. In Flame 2026 and later, when Flame starts and the project's OCIO config differs from the AYON one, a dialog warns that the published colorspaces might be wrong.
- Before Flame 2026, the SynColor colorspace names of Flame are mapped to OCIO names with the remapping rules of the [color management settings](settings.md#color-management-imageio).
- Published clips and batch renders get the colorspace of their source or Write File node.

## Troubleshooting

- **No bookmarks or export presets in the project**: the Flame project folder was not found. Check the [Flame project roots](settings.md#flame-project-roots) for the Flame variant and platform; the launcher log names the folders it tried.
- **Flame doesn't start in the AYON project**: with **Automated Project setup** off, the Flame project with the AYON project name has to exist already, see [Project setup](#project-setup).
- **OCIO config mismatch dialog**: the Flame project was created with another OCIO config than the one AYON uses now. Published colorspaces can be wrong until the project's config matches.
- **Validate Timeline Segments fails**: a clip was converted to BatchFX or hard committed and has no link to its source media. Use the actions to find the segments, then rebuild them from the source media or leave them out of the publish.
- **Shorter handles than set**: the source media has fewer frames before or after the clip than the handles ask for. The log of **Collect Shots** reports the shortened handles.

## Related

- [Flame addon](index.md)
- [Flame addon settings](settings.md)
- [Editorial publishing](../../pipeline/editorial-publishing.md)
- [Hiero addon](../hiero/index.md)
