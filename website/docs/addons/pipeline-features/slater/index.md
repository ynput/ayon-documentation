---
title: Slater addon
icon: slater
sidebar_label: Overview
description: "The AYON Slater addon: the Slate Editor web action and desktop tool, its layout items, menus and template keys, the Generate slates publish plugin that puts slates in front of review media, the launcher command, the slate templates stored on the server with their endpoints, and its settings."
addon: slater
addon_repo: ayon-slater
addon_version: 1.0.7
addon_surfaces: [frontend, pipeline, server, settings]
addon_requires: {core: ">=1.8.2"}
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-slater/tree/1.0.7
---

# Slater addon

<AddonInfo />

The Slater addon adds slates to review media. A slate is an image drawn from a layout, placed in front of a review video or image sequence, that shows production data such as the project, folder, task, version, frame range and timecode. Pipeline TDs design the layouts in the **Slate Editor**, and the **Generate slates** publish plugin fills them with the data of each publish.

## Requirements

- An AYON launcher on the workstations: the Slate Editor and the slate rendering run in launcher processes.

## Features

- **Slate Editor**: a desktop tool to design slate layouts with text, lines, images, color bars and rectangles, see [Slate Editor](slate-editor.md).
- **Templates on the server**: layouts uploaded to the AYON server and chosen in the settings, see [Slate templates](#slate-templates).
- **Slates on publish**: slates rendered with the publish data and put in front of review representations, see [Publishing](#publishing).
- **Web action**: the Slate Editor opened from the web app for a project, folder or task, see [Frontend](#frontend).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production).
2. Design a layout in the [Slate Editor](slate-editor.md) and upload it with **Upload Layout...**.
3. Select the template in the [Extract Slates](settings.md#extract-slates) profiles.
4. Tag the review outputs that get a slate with `slate-frame` in [Extract Review](../../essentials/core/settings.md#extract-review) of Core.

## Frontend

- **Slate Editor**: a web action in the category **Desktop tools**, on a project, a folder or a task. It opens the [Slate Editor](slate-editor.md) for the selected entity on the workstation of the user, through the AYON launcher, see [Web app actions run on the workstation](../../../pipeline/launcher.md#web-app-actions-run-on-the-workstation).

## Pipeline

### Slate Editor

The [Slate Editor](slate-editor.md) is the desktop tool that designs slate layouts: text, lines, images, color bars and rectangles on a canvas, with template keys and a preview. Layouts are uploaded to the AYON server as slate templates with **Upload Layout...**.

### Template keys

Text can contain keys such as `{project[name]}`, `{task[name]}`, `{folder[path]}`, `{product[name]}`, `{version}`, `{fps}`, `{frames}`, `{timecode}`, `{studio[name]}` and `{user[name]}`. The editor suggests the supported keys while typing. With the preview on, keys are replaced with the values of the context the editor was started from; a key that can't be resolved stays as typed. The default template `ayon_default` uses, among others, `{studio[name]}`, `{frames}`, `{timecode}` and `{fps}`.

### Publishing

The extractor **Generate slates** (`ExtractGeneratedSlates`) runs after the review extractors and is optional in the Publisher. It processes only representations tagged `slate-frame`; the tag is set by the output definitions of Extract Review in the Core settings.

1. **Profile**: the best matching [Extract Slates](settings.md#extract-slates) profile for the host name, product base type (the product type when there is none) and product name is used; empty lists match everything.
2. **Slates**: every slate of the profile whose **Families** filter matches the families of the instance is generated (an empty filter always matches).
3. **Rendering**: the layout is filled with the publish data, with the studio logo of the slate definition, and rendered to an EXR image by a headless launcher process.
4. **Merging**: for an image sequence the slate is added as a frame before the first frame; for a video it is joined in front, keeping the source audio.
5. **Timecode**: when the source has a start timecode, the slate gets that timecode minus one frame, and the result keeps the timecode.

The new representations are placed first, and the instance gets the `slate` family. The **Representation Flow** of each slate decides what happens to the source representation:

- **Replace Source Representation**: the slated representation keeps the name of the source, and the source is removed.
- **Append new with Slate name as Suffix**: a new representation is added, named from the extension, the output name when set, and the slate name, joined by underscores.
- **Append new with Name Template**: a new representation is added, named by the **Representation name template**.

### Command line

The addon adds the command group `addon slater` to the [launcher command line](../../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `launch` | Opens the Slate Editor for an entity. Options: `--project` (or the environment variable `AYON_PROJECT_NAME`), `--entity-type` (`project`, `folder` or `task`), `--entity-id`. The **Slate Editor** web action starts it. |

## Server

### Slate templates

The templates are JSON files in `/storage/addons/slater/templates` on the server. The addon copies its default template `ayon_default` there when the server starts, and again after a template is deleted.

:::caution Don't edit `ayon_default` in place
`ayon_default` is overwritten when the server starts. Upload a changed layout under a name of its own.
:::

### Endpoints

Under `/api/addons/slater/<version>`:

| Endpoint | What it does |
|---|---|
| `GET /templates` | Lists the stored templates. |
| `GET /templates/{template_name}` | Returns a template. |
| `POST /upload` | Stores a template under its name, replacing one with the same name. |
| `DELETE /templates/{template_name}` | Deletes a template. |

The endpoints are called by the Slate Editor and the publish plugin. The template list of the settings reads the folder directly.

## Settings

<SettingLocation uri="ayon+settings://slater" scope="studio project" />

The settings cover the fonts of the slates, the working colorspace of the slate and the **Extract Slates** profiles that choose the slate templates per host and product. They can be overridden per project. See the [settings page](settings.md).

## Related

- [Premium burnins addon](../premium-burnins/index.md)
- [Nuke addon](../../compositing-editorial-applications/nuke/index.md), which can use slates in its review
- [Publishing](../../../pipeline/publishing.md)
