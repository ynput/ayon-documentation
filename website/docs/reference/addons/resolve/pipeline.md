---
title: DaVinci Resolve pipeline
sidebar_label: Pipeline
description: "How AYON works with DaVinci Resolve: the startup and where AYON stores its data, the AYON menu window, editorial publishing of shots, plates and audio, editorial packages, the workfile and the project database, loading media and timelines, color management and troubleshooting."
addon: resolve
addon_repo: ayon-resolve
addon_version: 0.8.0
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-resolve/tree/0.8.0
---

# DaVinci Resolve pipeline

<AddonInfo />

How AYON works in DaVinci Resolve: how the [Resolve addon](index.md) starts with Resolve, the window it adds, how timeline clips and timelines are published, how workfiles map to Resolve's project database, and how media and timelines are loaded. The shared tools are described on their own pages; only the Resolve-specific behavior is here.

## How the integration works

The AYON tools run in a separate Python process next to Resolve, through Resolve's external scripting API. Before Resolve starts, launch hooks set the paths of the scripting API (`RESOLVE_SCRIPT_API`, `RESOLVE_SCRIPT_LIB`), `PYTHONHOME`, `PYTHONPATH` and `PATH` from the folder of the launched Resolve executable, so Resolve can be installed anywhere, and the Python in `RESOLVE_PYTHON3_HOME`, and the AYON startup script in `AYON_RESOLVE_STARTUP_SCRIPT`. The launch fails when the `RESOLVE_PYTHON3_HOME` folder doesn't exist. When that Python has PySide6, the AYON tools use it. The startup script runs after Resolve launches, installs the AYON host, optionally opens the last workfile and optionally shows the AYON menu.

With **Check Resolve license version compatibility on start** in the [General](settings.md#general) settings, a launch hook reads the version and edition from Resolve's `ReadMe.html` and stops the launch of a free edition of Resolve 21 or newer, which has no external scripting. It does nothing when the version can't be read.

The launch also copies the AYON utility scripts into Resolve's shared Fusion scripts folder, `Fusion/Scripts/Comp` (on Windows under `%PROGRAMDATA%\Blackmagic Design\DaVinci Resolve`, on macOS under `/Library/Application Support/Blackmagic Design/DaVinci Resolve`, on Linux in the install folder, `/opt/resolve` by default).

:::caution The scripts folder is emptied at each launch
Before copying its scripts, the launch removes everything in that `Comp` folder. Studio scripts kept there are deleted; put them in a folder listed in the `RESOLVE_UTILITY_SCRIPTS_SOURCE_DIR` environment variable of the Resolve application instead, and the launch copies them with the AYON scripts.
:::

### Where AYON stores its data

- **Publishable clips** (shots, plates, audio): a marker named `AYONData` on the timeline item, holding the sub-products of the clip.
- **Loaded clips** (containers): an AYON tag on the timeline item.
- **Editorial package instances and loaded timelines**: the `VFX Notes` metadata of the timeline's media pool item.
- **Workfile instance**: the project setting `colorVersion10Name`, as JSON.

:::caution Don't edit the AYON data
Changing the `AYONData` markers or the `VFX Notes` of AYON timelines breaks their publishing and version management.
:::

During creation, clip colors are used as state: timeline clips colored `Chocolate` are the ones selected for creation, and clips converted to publishable clips are colored `Pink`.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The Resolve integration shows the [AYON menu](../../pipeline/ayon-menu.md) as a small always-on-top window. It opens on start with **Launch AYON menu on start of Resolve** in the [General](settings.md#general) settings, and from the `AYON__Menu` utility script in **Workspace > Scripts**. It has the AYON tools, without workfile actions. Resolve adds:

- **Save current file**: saves the current project to its workfile path; when the project has no workfile yet, it opens the Workfiles tool instead.
- **Console...**: AYON's Python console, to run Python with Resolve's API.

</Column>
<Column>

![The AYON menu window of Resolve: Save current file, Workfiles ..., Create ..., Load ..., Publish ..., Manage ... and Library...](assets/ayon-menu.webp)

</Column>
</Columns>

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `editorial` | **Create Publishable Clip** | Converts the selected timeline clips into publishable clips, with an Editorial Shot and the plate and audio instances chosen in the options for each clip. |
| `shot` | **Editorial Shot** | The shot folder with its frame range, handles, fps and resolution. It has no representation. Made by Create Publishable Clip. |
| `plate` | **Editorial Plate** | The clip as a plate, optionally with a reviewable made from a track or from the clip's own media. Made by Create Publishable Clip. |
| `audio` | **Editorial Audio** | The audio of the clip, optionally used for the review. Made by Create Publishable Clip. |
| `editorial_pkg` | **Editorial Package** | The timeline selected in the Media Pool, with an OTIO file and a rendered reference video. |
| `workfile` | Created automatically | The Resolve project, exported as `.drp`. |

How editorial publishing makes folders and shots from a timeline is described in [Editorial publishing](../../pipeline/editorial-publishing.md).

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create ...** in the AYON menu).

### Create Publishable Clip

Before opening the Publisher, color the timeline clips to publish `Chocolate`. Naming the tracks after the plates they hold (for example `main`, `review`, `bg01`) helps, since product names are made from the track names: a clip on the track `element` with the product type `plate` becomes `plateElement`. The resulting names are shown in the `AYONData` marker, because Resolve doesn't allow renaming the clips.

The option defaults come from the [Create Shot Clip](settings.md#create-shot-clip) settings. The creator dialog has these groups:

- **Selection**: **Use only clips with Chocolate clip color** (on by default).
- **Shot Template Keywords**: the values of the keys `{folder}`, `{episode}`, `{sequence}`, `{track}` and `{shot}`. In `{shot}`, the `#` characters set the number of digits of a running number.
- **Shot Hierarchy and Rename Settings**: **Shot Parent Hierarchy**, **Rename Shots/Clips**, **Rename Template**, **Count Sequence from** and **Stepping Number**. The templates use the keywords above and the tokens `{_sequence_}` (timeline name), `{_track_}` (track name), `{_clip_}` (clip name), `{_trackIndex_}` (track position from the bottom) and `{_clipIndex_}` (clip position from the left). With **Rename Shots/Clips** off, the shot is named after the clip, without the frame range and the extension of its media and with unsupported characters replaced: `plate.[1001-1100].exr` becomes `plate`, and `sh010.v2` becomes `sh010_v2`.
- **Vertical Synchronization of Attributes**: **Enable Vertical Sync** and **Hero Track**. Clips stacked above the hero track clip share its shot name and attributes, and the hero clip drives the shot's length and resolution. Clips on other tracks can be shorter than the hero clip, not longer. With only a plate track and a review track, vertical sync isn't needed.
- **Clip Publish Settings**: **Product Variant**, **Reviewable Source** (none, the clip's media, or a track), **Include audio**, **Source resolution** (the resolution of the source clip instead of the timeline) and the product type of plates and audio.
- **Shot Attributes**: **Workfiles Start Frame**, **Handle Start (head)** and **Handle End (tail)**.

After creation, the clips are colored `Pink` and carry an `AYONData` marker. Plate and audio instances have **Linked to** (the track), **Review** and, for plates, **Reviewable Source**. The shot instance has **Set shot resolution from plate**, and fps, frame range, handles and resolution attributes.

### Editorial Package

The **Editorial Package** creator publishes the timeline selected in the Media Pool. Its options, with defaults from the [Create Editorial Package](settings.md#create-editorial-package) settings:

- **Make intermediate media reviewable**: the rendered reference video is used for review.
- **Clear Marks**: the In and Out marks of the timeline are cleared before rendering, so the whole timeline is rendered.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Resolve adds.

### What a publish does

- **Collect**:
  - **Collect Shots** reads the OTIO clip of the timeline item and the `AYONData` marker. A handle longer than the media before or after the clip is shortened to the available media, with a message in the log. The resolution and pixel aspect come from the timeline, or from the clip with **Source resolution**, and are shared with the plates and audio of the shot.
  - **Collect Plate** and **Collect Shot Audio** take the shared data of their parent shot and fail when the shot instance is missing or disabled. Plates resolve their reviewable source, a track or the clip's media.
  - **Collect Editorial Package Instances** reads the timeline's frame rate and range. A package that was loaded from AYON publishes the next version of the original product.
  - **Collect Workfile** marks the workfile for the OTIO timeline export of the core addon.
- **Validate**: the addon has no validators of its own; Core's [shared validators](../core/pipeline.md#shared-validators) run.
- **Extract**:
  - **Extract Product Resources** renders intermediate files for plates and editorial packages with Resolve's render queue, from the profile of the [Extract Product Resources](settings.md#extract-product-resources) settings that matches the task and product base type. A profile can render several outputs. Without a matching profile nothing is rendered and the clip's original media is published; a matching profile without outputs fails the publish.
  - **Extract Editorial Package** exports the timeline as an OTIO file next to the rendered file, optionally with rootless paths.
  - **Extract Workfile** exports the project to a `.drp` file, published as the `drp` representation.
- **Integrate**: the optional **Version-up Workfile**, on by default, saves the next workfile version after a successful publish.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load ...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load media** | `render2d`, `source`, `plate`, `render`, `review`, `audio`, `image` in image, video and audio formats | A Media Pool item in a bin built from a template, with metadata and the input colorspace, colored by version state, and optionally added to the current timeline. Options: **Load to timeline** and **Re-use existing**. |
| **Load as clip** | `render2d`, `source`, `plate`, `render`, `review` in image and video formats | A clip on a timeline, on a video track named after the product and representation, so several loaded products stay on separate tracks. Options: **Include handles**, **Where to load clips** (current or new timeline) and **How to load clips** (original timing or one after another). |
| **Load as Timeline** | `editorial_pkg` as `.otio` | The published timeline with its source clips, in a bin named after the folder, product and version, ready to be published again. |

**Load media** and **Load as clip** color the loaded clip differently for the latest version and older versions. The colors, the bin path and the metadata of **Load media** are set in the [Load Media](settings.md#load-media) settings.

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded items, to update or switch them. Resolve adds:

- **Remove Unused Selected Media**: removes the selected items loaded with **Load media** that no timeline uses.

## Workfiles and project database

Workfiles are `.drp` files exported from the Resolve project. When a workfile is opened, it is imported as a project into Resolve's project database; when the exported file is more recent than the project in the database, a dialog asks whether to import it again. A launch hook passes the workfile to open, a given one or the last workfile when it exists, to the startup script, and a splash screen is shown until it is open. Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch).

- **Database**: the [Project database override](settings.md#project-database-override) settings choose another database (disk or PostgreSQL) and optionally a folder per project. When the database is not found, a warning is shown and no workfile is opened.
- **Saving**: a save fails with a message when the open project is not in the current folder of the Project Manager, since Resolve exports projects of that folder only. Open a workfile of the context, or start a new project, before saving.
- **Version up**: with **Rename project to match AYON project** on, the project in the database is renamed to the new workfile name; with it off, the project is exported as the new workfile and the old one is imported again, so AYON workfiles and the database stay in sync.
- **Frame rate and resolution**: with **Set FPS and Resolution from current task**, the project gets the task's frame rate and resolution when a workfile is opened from the Workfiles tool or at startup. Resolve limits this: the frame rate can't change once timelines exist, and the vertical resolution can't be set automatically.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md) and [Color management in publishing](../../pipeline/color-management-in-publishing.md). The [Color management](settings.md#color-management-imageio) settings add a table that maps Resolve's native colorspace names to OCIO names, and file rules. **Load media** sets the input colorspace of imported items from the colorspace of the representation, through that table.

## Troubleshooting

- **Resolve starts without AYON**: Resolve's **External scripting using** preference must allow local scripting, and `RESOLVE_PYTHON3_HOME` must point to a Python with PySide2 or PySide6 and OpenTimelineIO, see [Installing the Python dependencies](../../../guides/admin/applications/resolve.md#install-python-for-davinci-resolve). The **Py3** tab of Resolve's console shows whether Python works in Resolve.
- **The launch stops with a license message**: the free edition of Resolve 21 and newer has no external Python scripting; use Resolve Studio.
- **Studio scripts disappeared from the Scripts menu**: the launch empties the `Comp` scripts folder, see [How the integration works](#how-the-integration-works).
- **Saving fails with a folder message**: the open project is in another Project Manager folder than the current one. Open a workfile of the context or start a new project.
- **No representations to integrate**: no [Extract Product Resources](settings.md#extract-product-resources) profile matches and the clip's media is offline. Bring the media online or add a profile with an output.
- **Shorter handles than set**: the source media has fewer frames before or after the clip; the log of **Collect Shots** reports it.

## Related

- [DaVinci Resolve addon](index.md)
- [DaVinci Resolve addon settings](settings.md)
- [Editorial publishing](../../pipeline/editorial-publishing.md)
- [Hiero addon](../hiero/index.md)
