---
title: TrayPublisher pipeline
sidebar_label: Pipeline
description: "How the AYON Tray Publisher works: where it opens, the products it creates with the simple, editorial, CSV ingest, texture and other creators, what a publish does, color management, and its command line."
addon: traypublisher
addon_repo: ayon-traypublisher
addon_version: 0.5.0
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-traypublisher/tree/0.5.0
---

# TrayPublisher pipeline

<AddonInfo />

How the Tray Publisher of the [TrayPublisher addon](index.md) publishes files that already exist on disk: where it opens, the products it creates, how they are created and published, and its commands. The [Publisher](../../pipeline/publisher.md) itself is described on its own page; only the Tray Publisher behavior is here.

## Opening the Tray Publisher

<!-- screenshot: the Tray Publisher with a simple creator and files dropped into its file field -->

- **Tray menu**: **Publisher** opens a **Choose project for Tray Publisher** window. After a project is chosen, the Tray Publisher starts for that project, with the addon versions of the project's bundle when the project has a [project bundle](../../server/bundles.md#project-bundles).
- **Web app**: the **Tray Publisher** action, in the **Desktop tools** category on a project, folder or task, starts it in that context, see [Frontend](index.md#frontend).
- **Command line**: `launch` starts it directly, and `ingestcsv` runs a [CSV ingest](#csv-ingest) without a UI, see [Command line](#command-line).

## Products

The creators of the Tray Publisher make these products. The Publisher lists them alphabetically; which creators appear depends on the project settings.

| Product base type | Creator | What is published |
|---|---|---|
| Set per entry | Simple creators | Files of the product types an admin configures, see [Simple creators](#simple-creators). |
| `editorial` | **Editorial Simple**, **Editorial Advanced** | An edit file with its media, as shots and per-shot products, see [Editorial workflows](#editorial-workflows). |
| `editorial_pkg` | **Editorial package** | A folder with an `.otio` timeline and the media it references, as one product. |
| `render` | **Batch Movies** | Several movie files at once, each matched to a folder by file name. |
| `csv_ingest_file` | **CSV Ingest** | The products described in a CSV file, see [CSV ingest](#csv-ingest). |
| `online` | **Online** | A file or sequence, keeping its original file name as the product name. |
| `texture` | **Texture** | Texture files or UDIM sequences. |
| `workfile` and `image` | **PSD Workfile + Image** | A `.psd` file published as a workfile and also as an `image` product. |
| `ociolook` | **Colorspace Look** | Color look files (`.cc`, `.cube`, `.3dl`, `.spi1d`, `.spi3d`, `.csp`, `.lut`, `.ccc`, `.cdl`). Offered only when an OCIO config can be resolved for the context. |

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher, by choosing a creator and dropping files into its file field.

- **Online** accepts `.mov`, `.mp4`, `.mxf`, `.m4v`, `.mpg`, `.exr`, `.dpx`, `.tif`, `.png` and `.jpg` by default.
- **Texture** accepts the extensions listed in its settings, handles UDIMs, and takes the variant name from the file name or from the part after its last underscore.

### Simple creators

Each simple creator comes from one **Simple Create Plugins** item in the settings, so admins can change, remove or add them. An item sets the label, icon, default variants, accepted extensions, whether sequences and several files are allowed, and whether the version can be chosen. These are the default items; an empty extension filter accepts any file.

| Label | Product base type | Default variants | Sequences | Multiple items | Extensions |
|---|---|---|---|---|---|
| Workfile | `workfile` | Main | No | No | `.ma .mb .nk .hrox .hip .hiplc .hipnc .blend .scn .tvpp .comp .zip .prproj .drp .psd .psb .aep .spm` |
| Model | `model` | Main, Proxy, Sculpt | No | Yes | `.ma .mb .obj .abc .fbx .bgeo .bgeogz .bgeosc .bgeo.gz .bgeo.sc .usd .blend` |
| Pointcache | `pointcache` | Main | Yes | Yes | `.abc .bgeo .bgeogz .bgeosc .bgeo.gz .bgeo.sc` |
| Plate | `plate` | Main, BG, Animatic, Reference, Offline | Yes | Yes | `.exr .sxr .png .dng .dpx .jpg .jpeg .tiff .tif .mov .mp4 .avi` |
| Render | `render` | none | Yes | Yes | same as Plate |
| Camera | `camera` | none | No | Yes | `.abc .ma .hip .blend .fbx .usd` |
| Image | `image` | Reference, Texture, Concept, Background | No | Yes | `.exr .sxr .jpg .jpeg .dng .dpx .bmp .tif .tiff .png .psb .psd` |
| VDB Volumes | `vdbcache` | none | Yes | Yes | `.vdb` |
| Matchmove | `matchmove` | Camera, Object, Mocap | No | Yes | any |
| Rig | `rig` | none | No | No | `.ma .blend .hip .hda` |
| Simple UE texture | `simpleUnrealTexture` | none | No | Yes | any |
| Audio | `audio` | Main | No | No | `.wav` |

### Editorial workflows

The editorial creators read an edit file into a timeline (an `.edl` uses the frame rate set in the creator, because EDL files carry none), split it into clips and create a shot and its products for each clip, as far as the settings allow.

| Creator | Inputs | Per-clip products |
|---|---|---|
| Editorial Simple | **Edit Decision List** file (`.edl`, `.xml`, `.aaf`, `.fcpxml`) and the media files | Editorial Shot, Editorial Plate, Editorial Audio and Editorial Review. The products, their review flag and output type come from the **Product Base Type Presets** setting. Clips are trimmed from the source media with ffmpeg (`Extract Trim Video/Audio`) to `.mov`, `.mp4` or `.wav`. |
| Editorial Advanced | **Edit Project Files** (same extensions) and a **Media Source Folder** | Editorial Shot, Plate product, Image product, Render product, Audio product, Model product, Camera product and Workfile product. The files of each product are found in the media folder with the **Representations** filters (extensions and regular expression patterns) of its preset, and the version can be incremental, taken from the file name, or locked. |

Shots that already exist get the attributes of the edit, such as the frame range, when **Edit shot attributes on update** is on in the Publisher; its default is under [Collect Hierarchy](../core/settings.md#collectors) of the core addon.

Both creators build the shot hierarchy from the **Shot Hierarchy** setting, can rename shots from a template that uses tokens extracted from clip names, and can add tasks to each created shot. Both also offer the available tasks as a creator attribute. With **Use product name templates** on, the product names follow the product name profiles of the core addon and keep the case of the variant; otherwise a name is the product base type with the capitalized variant, such as `reviewEditreference`, see [Editorial simple creator](settings.md#editorial-simple-creator).

### CSV ingest

CSV Ingest creates and publishes many products from one `.csv` file. Spaces before and after a cell value are ignored. The columns are defined by a preset in the settings; the `Default` preset has columns such as **File Path**, **Folder Path**, **Task Name**, **Product Type**, **Variant**, **Version**, **Frame Start**, **Frame End**, **FPS**, **Representation** and **Representation Colorspace**. A preset can also create missing folders and tasks (**Folder creation config**), define entity lists for the published products (**List config**), and set how each prevalidation problem is handled: **Raise Error** or **Ignore and report**. The **Readable Videos (ffprobe)** prevalidation, skipped by default, checks with `ffprobe` that every video can be read before extraction starts. The `Extract CSV Report` plugin writes a report of the ingest.

Review media made from a CSV ingest, such as review movies and burn-ins, is written to the staging folder of the publish, not next to the source media: **Extract CSV Ingest Staging Dir** links or copies the review sources there first (a hard link on the same volume, otherwise a symbolic link outside Windows, otherwise a copy). For a large ingest, a custom staging dir profile on the volume of the sources avoids copies, see [Publish tool](../core/settings.md#publish-tool). The publish stops when a source file listed in the CSV was moved or renamed after the CSV was read.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what the Tray Publisher adds. It has few validators of its own, which makes it flexible but also means the content of published files is not checked.

### What a publish does

- **Collect**: the files of each instance become its representations. Frame ranges come from the frame numbers in the file names, and missing values from the task or folder. Editorial instances get their shot and parent, and the review input the artist chose. CSV ingests read the rows of the file with the preset's version list.
- **Validate**: every file in the file field and every file listed in a CSV exists, a chosen version is higher than the latest published one (with a repair action that switches back to the next version), image sequences of `render` and `plate` products have as many files as the task's frame range plus handles, an **Online** product doesn't exist yet in the folder, and an editorial package folder holds every media file its `.otio` file references. The colorspace checks are under [Color management](#color-management). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: editorial clips are trimmed from the source media with FFmpeg to `.mov`, `.mp4` or `.wav`, using the clip's in and out points and handles. An editorial package publishes its `.otio` file with the media copied into a `resources` folder next to it, and its media paths rewritten to the published files; the media can also be converted. A CSV ingest publishes the CSV file and writes a report.
- **Thumbnails**: review products get their thumbnail from Core's thumbnail extraction, with its profiles and colorspace handling; other products, such as plates, models and workfiles, use their first reviewable file. A thumbnail dropped in the Publisher is always kept.

## Color management

- Artists can set the colorspace of each representation of `render`, `plate`, `reference`, `image` and `online` products. The publish checks that the colorspace exists in the OCIO config it refers to. When a representation has a display and view instead of a colorspace, the pair has to exist in the config; having both fails.
- A **Colorspace Look** product needs a working colorspace, and each look item needs an input colorspace, an output colorspace, a direction and an interpolation.

## Command line

The addon adds the command group `addon traypublisher` to the [launcher command line](../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `launch` | Starts the Tray Publisher with a context selected. Options: `--project` (environment variable `AYON_PROJECT_NAME`), `--folder-path` (`AYON_FOLDER_PATH`), `--task-name` (`AYON_TASK_NAME`, needs `--folder-path`). The **Tray Publisher** action in the web app (category **Desktop tools**, on a project, folder or task) starts it. |
| `ingestcsv` | Publishes the instances described in a CSV file, without a UI. See [CSV ingest](#csv-ingest). Options: `--filepath`, `--project` and `--folder-path` (required), `--preset` (default `Default`), `--task`, and `--ignore-validators`, which leaves out the plugins that only run for the `local` target. |

When `AYON_USERNAME` is set and the connection uses a service user, `ingestcsv` publishes as that user.

## Related

- [Publisher](../../pipeline/publisher.md)
- [Editorial publishing](../../pipeline/editorial-publishing.md)
- [TrayPublisher addon settings](settings.md)
