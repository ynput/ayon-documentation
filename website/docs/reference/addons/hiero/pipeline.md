---
title: Hiero pipeline
sidebar_label: Pipeline
description: "How AYON works with Hiero and Nuke Studio: the AYON menu and the custom tools menu, editorial publishing of shots, plates, audio, effects and editorial packages from a timeline, loading clips, timelines and effects, path mapping, color management and troubleshooting."
addon: hiero
addon_repo: ayon-hiero
addon_version: 0.7.0
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-hiero/tree/0.7.0
---

# Hiero pipeline

<AddonInfo />

How AYON works in Hiero and Nuke Studio: the menus the [Hiero addon](index.md) adds, how timeline clips become shots, plates, audio and effects, how products are loaded into the timeline, and how paths and colors follow the project. Everything here applies to Nuke Studio too, which uses the same `hiero` host. The shared tools are described on their own pages; only the Hiero-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in Hiero's menu bar has the context line, the AYON tools, the workfile actions **Apply Colorspace Project** and **Apply Colorspace Clips**, see [Color management](#color-management), and **Experimental tools...**. Hiero adds:

- **Create Default Tags**: recreates the AYON tags in the project's tags bin and resets them to their default values. The tags are also added each time a project is created or opened; the entry restores them after they were deleted or changed.
- **Reload pipeline**: shown only in dev mode.

</Column>
<Column>

![The AYON menu in Hiero, before the Custom Tools menu: the context /Hiero, editorial, then Work Files..., Create Default Tags, Create..., Publish..., Load..., Manage..., Library..., Reload pipeline, Apply Colorspace Project, Apply Colorspace Clips and Experimental tools...](assets/ayon-menu.webp)

</Column>
</Columns>

### Custom tools menu

A second menu in the menu bar, named by the [Scripts menu definition](settings.md#scripts-menu-definition) settings (**Custom Tools** by default), holds the actions and submenus a studio defines. Its default action, **AYON Hiero Docs**, opens the Hiero documentation in a web browser.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `editorial` | **Create Publishable Clip** | Tags the selected clips and creates the shot, plate and audio instances for them. |
| `shot` | **Editorial Shot** | The shot of a clip. Made by **Create Publishable Clip**. |
| `plate` | **Editorial Plate** | A plate from a clip, with optional review media and effects. Made by **Create Publishable Clip**. |
| `audio` | **Editorial Audio** | The audio of a clip. Made by **Create Publishable Clip**. |
| `effect` | Collected from plates | The soft effects of a clip, as JSON. |
| `editorial_pkg` | **Editorial Package** | An intermediate render of the timeline with an OpenTimelineIO file. Hiero 16.0 or newer. |
| `workfile` | Created automatically | The Hiero project (`.hrox`). |

How editorial publishing makes folders and shots from a timeline is described in [Editorial publishing](../../pipeline/editorial-publishing.md).

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). Instances are stored as AYON tags on the timeline clips, or on the project for the workfile.

### Preparing the timeline

By default, media isn't converted during the publish (see [Extract Product Resources](settings.md#publish-extract-product-resources) for rendered plates), so raw camera sources and other formats that 2D and 3D work can't use are best converted first and the converted media used in the timeline. Then:

1. Merge tracks that can be one, so there are as few as possible.
2. Name the tracks after the plates they hold, without spaces or the characters `[-/_.,%&*]`: the track name becomes part of the product name, for example `plateMain` or `plateFg01` from the tracks `main` and `fg01`.
3. Set the **Set Media Color Transform** of every clip. It is published with the plate and used to load it with the right colorspace.
4. Put the reviewable media, such as an offline edit, on a track named `review`. It can match the clips of the main track or be one long clip below them, since the publish trims it to each shot.
5. Drop task tags from the **[Tasks]** bin of the project's tags on the clips that become shots. The tasks are created with the shot; the label of a tag is the name of its task.

### Create Publishable Clip

The creator tags the selected clips. Its options cover the shot hierarchy and naming, vertical sync, publishing and the shot attributes, with defaults from the [Creator plugins](settings.md#creator-plugins) settings:

- **Selection**: **Use only selected clip(s).**
- **Shot hierarchy and rename**: **Shot Parent Hierarchy**, **Rename clips**, **Clip Name Template**, **Count sequence from**, **Stepping number**.
- **Shot template keywords**: `{folder}`, `{episode}`, `{sequence}`, `{track}` and `{shot}`. In the track and shot values, `{_track_}` and `{_shot_}` give the original Hiero names. Hashes in `{shot}` become the padded number.
- **Vertical sync**: **Enable Vertical Sync** and **Hero track**. Clips on the other tracks that sit above a clip of the hero track share its shot, so one shot can publish several plates; the hero clip drives the shot's length and resolution. Clips can be shorter than the hero clip, not longer. With only a plate track and a review track, vertical sync isn't needed.
- **Publish**: **Product Variant**, **Plate Product Type**, **Reviewable Source**, **Review track regex pattern**, **Include audio**, **Source resolution**.
- **Shot attributes**: **Workfiles Start Frame**, **Handle start (head)**, **Handle end (tail)**.

**Reviewable Source** is none, **[ Clip's media ]**, **[ Review track regex pattern ]** or a named track. The regex pattern matches track names, so vertically aligned clips can have several review tracks.

Plate and audio instances have a **Task** attribute with the tasks of the task tags on the shot's clip. A product with a task, and the effects of a plate, are published to that task of the shot; with **&lt; No task &gt;** they are published to the shot folder only. The [Product task assignment](settings.md#create-shot-clip) setting preselects a task when the clip is created.

Each plate instance has its own attributes in the Publisher: **Review**, **Reviewable Source**, and **Publish clip effects**, with the values **Ignore Effects**, **Publish Effects** and **Publish Only Effects**; the last one publishes the effects without integrating a new plate version. Shot instances have **Set shot resolution from plate**.

### Editorial Package

The **Editorial Package** creator, available in Hiero 16.0 or newer because it uses the quick export of that version, publishes the active timeline as an intermediate render with an `.otio` file. The render is made in the 8-bit colorspace of the Hiero project, and that colorspace is stored on the representation and the version.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Hiero adds.

### What a publish does

- **Collect**: the current project and its OpenTimelineIO timeline; shot, plate and audio instances; tasks from the tags of the clips; handles, shortened with a warning when the clip has less media than they ask for; comments from the tags of clips and their sources; frames marked by tags as `image` products; the soft effects of each clip, not of audio clips, as `effect` products; editorial package instances and the workfile.
- **Validate**: **Validate Collected Timeline Clip** fails when a `shot`, `audio`, `plate` or `take` instance isn't linked to a clip of the active timeline, which happens when a clip was copied from another sequence. Its repair action relinks the instance. **Validate Clip Task** fails when the task of a plate, audio or effect product is neither a task tag on the shot's clip nor a task of the shot in AYON. Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**:
  - **Extract Product Resources**: with a matching profile in the [settings](settings.md#publish-extract-product-resources), renders the outputs of the profile from the source range of each plate, with a progress dialog that can cancel the render. They replace the original media of the clip unless the profile keeps it. Retimes are not baked. Without a profile, the original media is published.
  - **Export Clip Effects**: the effects of a clip as JSON, which the Nuke loaders can recreate.
  - **Extract Editorial Package**: the intermediate media of the package.
  - **Extract Frames**: frames of the source media, with OpenImageIO.
  - **Extract Thumbnail**: a thumbnail of `plate` and `take` clips.
  - **Extract Workfile**: the Hiero project and a thumbnail of the sequence window.
  - The review media of plates are made by the core addon, see [Review media](../../pipeline/review-generation.md).
- **Integrate**: after the publish, the optional **Version-up Workfile** saves the next workfile version.

The data of the Publisher context is stored in the Hiero project and restored when it is opened again.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load as clip** | Image and video files of any product | A clip on a track of the current or a new timeline, with or without handles, at its original timing or one after another. The clip is named from a template, see [Loader plugins](settings.md#loader-plugins), and its bin item is green for the latest version and red for an older one. |
| **Load as Timeline** | `editorial_pkg` as `.otio` | A timeline imported from the package, in a bin named after it. |
| **Load Effects** | `effect` as `.json` | The soft effects, as sub-track items on the active track. |

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded clips, to update or switch them.

## Workfiles

Hiero projects (`.hrox`) are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...** in the AYON menu). At launch, core's [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch) opens the last workfile of the task, on by default. Hiero doesn't follow core's [Open workfile tool on launch](../core/settings.md#workfiles-open-workfile-tool-on-launch); `WORKFILES_STARTUP` in the environment of the application does that job instead, see [Set up an application](../../../guides/admin/applications/hiero.md#open-the-workfiles-tool-when-hiero-or-nuke-studio-starts). With it set to `1`, the Workfiles tool opens once per session, when Hiero starts with a new project: when no workfile is opened at launch, because the task has none yet or the last workfile setting is off. It doesn't override the last workfile setting.

### New and opened projects

- **New project**: the project directory is set to the work root of the AYON project, the output format gets the resolution and pixel aspect of the AYON project (named after the project code) and the frame rate follows the project. Then the AYON tags and the [path mappings](#path-mapping) are added and **Apply Colorspace Project** runs.
- **Opened project**: the project directory, output format and frame rate are synced the same way, and the AYON tags and path mappings are added.

## Path mapping

At startup and when a project opens, the addon adds the mappings of the [Path mappings](settings.md#path-mappings) settings to the path remapping of the Hiero project, optionally with the roots of the project anatomy, so a project made on one platform finds its media on another. Mappings that AYON added before are replaced; mappings added by hand are kept.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md) and [Color management in publishing](../../pipeline/color-management-in-publishing.md). The [Color management](settings.md#color-management-imageio) settings are applied with two entries of the AYON menu:

- **Apply Colorspace Project**: writes the workfile colorspace settings of the project into the color management settings of the Hiero project. It also runs when a new project is created.
- **Apply Colorspace Clips**: sets the media color transform of the clips in the active timeline whose source path matches a rule of **Assign colorspace to clips via rules**.

## Troubleshooting

- **Validate Collected Timeline Clip fails**: the clip was copied from another sequence and its tag points to a clip that is not in the active timeline. The repair action relinks the instance.
- **No Editorial Package creator**: the creator needs Hiero 16.0 or newer.
- **Validate Clip Task fails**: the task tag was removed from the shot's clip. Put it back, or pick another task or **&lt; No task &gt;** in the **Task** attribute of the product.
- **Old projects**: instances and containers stored in legacy `openpypeData` tags are read, and converted to AYON data when something is written.

## Related

- [Hiero addon](index.md)
- [Hiero addon settings](settings.md)
- [Editorial publishing](../../pipeline/editorial-publishing.md)
- [Nuke pipeline](../nuke/pipeline.md)
