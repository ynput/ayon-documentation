---
title: Nuke pipeline
sidebar_label: Pipeline
description: "How AYON works with Nuke: the AYON menu, the studio scripts and gizmo menus, the products Nuke creates and how, render groups and publishing with review and slate, loading and the Scene Inventory, workfile callbacks and templates, directory mapping, color management and troubleshooting."
addon: nuke
addon_repo: ayon-nuke
addon_version: 0.5.2
addon_flags: []
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-nuke/tree/0.5.2
---

# Nuke pipeline

<AddonInfo />

How AYON works in Nuke: the menus the [Nuke addon](index.md) adds, how products are created, published and loaded, what happens to a script when it is created or opened, and how paths and colors follow the project. The shared tools are described on their own pages; only the Nuke-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in Nuke's menu bar has the context line, the AYON tools (with **Version Up Workfile** when its core setting is on), the workfile actions **Set Resolution**, **Set Frame Range**, **Set Colorspace** and **Apply All Settings**, which applies the three, **Build Workfile** with the **Template Builder** submenu, and **Experimental tools...**. Nuke adds:

- **Push to Project**: copies the script and its linked resources into another project, folder and task.
- **Reload Pipeline**: shown only when `NUKE_DEBUG` is set.

In Nuke Assist, which a launch hook recognizes when Nuke starts from the `nukeassist` application group, the context line, **Create...**, **Publish...** and the template editing entries are hidden. Shortcuts for the main entries come from the [General settings](settings.md#general).

</Column>
<Column>

![The AYON menu in Nuke, next to the Custom Tools menu: the context /shots/sq001/sh010, comp, then Work Files..., Create..., Publish..., Load... and Manage... with their shortcuts, Set Resolution, Set Frame Range, Set Colorspace, Apply All Settings, Build Workfile, Template Builder, Push to Project and Experimental tools...](assets/ayon-menu.webp)

</Column>
</Columns>

### Studio scripts and gizmos

Two more menus come from the project settings.

<Columns widths="60 40">
<Column>

**Studio scripts menu**: a menu in Nuke's main menu bar, named by the [Scripts menu definition](settings.md#scripts-menu-definition) settings (**Custom Tools** by default), whose entries run Python commands and can have a keyboard shortcut. It is skipped when the definition is empty. The default entries are a link to the AYON Nuke documentation and two tools:

- **Set Frame Start (Read Node)**: a dialog that sets a start frame on all Read nodes, or only on the selected ones.
- **Set non publish output for Write Node**: sets the knobs of the selected Write or DeepWrite nodes from a write preset of the [Nodes](settings.md#nodes) color settings, and their path from the template of the **Render (write)** creator, for renders that are not published.

</Column>
<Column>

![The Custom Tools menu in Nuke with a search field and its default entries: Ayon Nuke Docs, Set Frame Start (Read Node) and Set non publish output for Write Node](assets/custom-tools-menu.webp)

</Column>
</Columns>

<Columns widths="60 40">
<Column>

**Gizmo menus**: each entry of the [Gizmo menu](settings.md#gizmo-menu) settings adds a menu to Nuke's Nodes toolbar (**AYON Gizmo** by default, with the AYON icon when no icon is set, and one item, **Gizmo Note**, which creates a sticky note that explains how to add menus). A menu is filled either from definitions, items that run a Python command or create a node by its gizmo file name, with separators and submenus, or from gizmo folders, which are added with their subfolders to Nuke's plugin path. Paths and icons can use the context template keys and environment variables.

</Column>
<Column>

![The AYON Gizmo menu in Nuke's Nodes toolbar, with the AYON icon, showing its default item Gizmo Note](assets/gizmo-menu.webp)

</Column>
</Columns>

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products:

| Product base type | Creator | What is published |
|---|---|---|
| `render` | **Render (write)**, **Render (deep write)** | A render group with a Write or DeepWrite node, with optional review and slate. |
| `prerender` | **Prerender (write)**, **Prerender (deep write)** | The same groups, for intermediate renders. |
| `image` | **Image (write)** | A still frame. |
| `source` | **Source (read)** | The files of a Read node. |
| `nukenodes` | **Nukenodes (backdrop)** | A backdrop and the nodes on it, as `.nk`. |
| `gizmo` | **Gizmo (group)** | A Group node, as `.nk`. |
| `camera` | **Camera (3d)** | A Camera node, as Alembic or FBX, set in [Extract Camera Format](settings.md#extractors-extract-camera-format). |
| `model` | **Model (3d)** | A Scene node with its geometry, as Alembic. |
| `matteshapes` | **Silhouette Shapes** | The shapes of a Roto or RotoPaint node, as `.fxs` for [Silhouette](../silhouette/index.md). |
| `workfile` | Created automatically | The script itself. |

:::tip Product base types and product types
The creators define product base types, which decide how a product is published and loaded. By default, each creator makes one product type with the name of its base type, for example `render`. In a creator's [Product type items](settings.md#creator-product-type-items) setting, a studio can list the product types it wants instead, for example `render_low_res` and `render_high_res` on the base type `render`. Each item appears as its own entry in the Publisher and is processed like its base type. Every creator has the setting except the workfile one. See [Product types](../../pipeline/product-types.md).

<Columns widths="50 50">
<Column>

![The Product type items setting of Render (write) with three items: render labeled Render (write), render_low_res labeled Render Low Res and render_high_res labeled Render High Res](assets/product-type-items.webp)

</Column>
<Column>

![The create tab of the Publisher in Nuke: Render High Res selected in the list next to Render (write) and Render Low Res, with the header render_high_res [render] and the product name render_high_resCompMain](assets/product-type-items-publisher.webp)

</Column>
</Columns>

<p align="center"><em>Left: the setting. Right: the three product types in the Publisher; the header shows the product type and, in brackets, its base type.</em></p>

The list replaces the default product type: to keep `render` next to the new types, add it to the list too, as in the example.
:::

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). The **Use selection** option is on by default, and decides which nodes a creator works on:

- **Write creators** (render, prerender, image): one selected node of any kind. A render group is connected below it; prerender and image groups are inserted between it and the nodes that followed it. With nothing selected, or with **Use selection** off, the group is created on its own. More than one selected node stops the creator with an error.
- **Source (read)**: the selected Read nodes, each becoming its own `source` product, with the node's name appended to the product name. No Read node in the selection stops the creator with an error. With **Use selection** off, every Read node in the script does.
- **Camera (3d)**, **Model (3d)**, **Gizmo (group)**, **Silhouette Shapes**: one selected node of the matching kind, a Camera, a Scene, a Group, or a Roto or RotoPaint node. With nothing selected, a new node is created. A selection without such a node, or with more than one, stops the creator with an error. With **Use selection** off, the only node of that kind in the script is used, and a new one is created when there is none.
- **Nukenodes (backdrop)**: the selected nodes are wrapped in a new backdrop.

The creator stores the product's data in a hidden knob of the node. The node's name is the product name: renaming the node renames the product, and a disabled node is not listed in the Publisher. The `workfile` product is stored on the script's root.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Nuke adds.

### Render groups

A write creator builds a Group node named after the product. Inside are an Input node, the preceding nodes from the [write creator](settings.md#write-creators) settings (by default a Reformat for renders and a FrameHold for images), the Write or DeepWrite node, and an Output node. The write node's knobs come from the [Nodes](settings.md#nodes) color settings, and knobs listed as exposed knobs of the creator are linked on the group.

In the Publisher, each group has these attributes, depending on the creator's [instance attributes](settings.md#write-creator-instance-attributes):

- **Render target**: **Local machine rendering**, **Use existing frames**, and with the **Allow farm rendering (publish)** instance attribute, **Farm rendering** and **Use existing frames - farm**. The default comes from the creator's [Render target](settings.md#write-creator-render-target) setting. **Image (write)** always renders locally, from the frame set in its **Active frame** create option.
- **Review**: the output gets review media. With **Conditional Reviewable**, the toggle is shown only for the listed task types.
- **Slate Generation**: a slate frame is added before the sequence; it needs the [Slater addon](../slater/index.md).

The group's properties panel has these buttons:

![The properties panel of the render group renderCompMain: the User tab with the Rendering buttons Render Local, Read From Rendered and Clear Rendered](assets/render-group-panel.webp)


- **Render Local**: renders the write node; on an image group it renders the single frame.
- **Read From Rendered**: creates a Read node (a DeepRead for a DeepWrite) next to the group, with the write node's colorspace and the rendered frame range. When nothing is rendered yet, the Read node points to the render path and a message asks to reload it after rendering.
- **Clear Rendered**: deletes the files in the render folder of the write node.
- **Render On Farm**: with the **Render On Farm button (no publish)** instance attribute, submits only this group to the farm without the regular publish: no review, no version check, no new workfile version and no workfile version-up. The script is copied to a timestamped file in a `farm_submissions` folder next to it.

The default render path, `{work}/renders/nuke/{product[name]}/{product[name]}.{frame}.{ext}` from the [Temporary rendering path template](settings.md#write-creator-temporary-rendering-path-template), has no version: each render overwrites the previous one in the work folder, and only a publish copies the frames into a new version. With custom staging directory profiles of the core addon, the render path follows the staging directory and its version is synced to the workfile version, except when existing frames are published; the optional **Increment path in Write node** plugin in the [Integrators](settings.md#integrators) settings updates it after the workfile version-up.

### What a publish does

- **Collect**: the frame range comes from the write node's limit range, or from the script. With both existing-frames targets, it is the range of the frames found on disk. For `render` products the script's handles are taken off the range; other products keep the full range. Values of the Nuke metadata stream entering the write node, by default the `camera/` keys, become burnin keys. A TimeWarp node connected directly below the group is stored as retime data of the version. Each publish records which loaded products feed its nodes, and only those are checked by **Validate Outdated Containers**. Products of the base types listed in [Collect Sync Workfile Version](settings.md#collectors), by default `render`, `source`, `nukenodes`, `camera` and `gizmo`, take the workfile's version number.
- **Validate**: the folder context, knob values (disabled by default), exposed knobs, the write node knobs against the settings, the Reformat inside the group against the script format, the existing frames, proxy mode, the frame range of the write node against the task or folder of the product, handles included, for `render` and `prerender` products, the script's frame range, handles, fps and resolution against the current task, whichever products are published, one output for backdrops and one Output node for gizmos. Most have a repair action; their defaults are in the [Validators](settings.md#validators) settings. Core's [shared validators](../core/pipeline.md#shared-validators), such as **Validate Version**, run as well.
- **Extract**: the script is saved, then each render target is processed:
  - **Local machine rendering** renders the frame range with the write node.
  - **Use existing frames** collects the frames already on disk.
  - **Farm rendering** and **Use existing frames - farm** leave the render and the review to the farm.
- **Review intermediates**: for a reviewable group, each baking stream of [Extract Review Intermediates](settings.md#extract-review-intermediates) reads the frames back, bakes the viewer input process and the baking colorspace, optionally reformats, and writes an intermediate file, by default an Apple ProRes 4444 `.mov` with timecode at the render resolution. The core addon converts it into the review outputs and burnins, see [Review media](../../pipeline/review-generation.md). For local and existing-frames targets this runs on the artist's machine. For both farm targets a baking script is saved and rendered on the farm, so **Use existing frames - farm** makes the review on the farm from frames that are already rendered.
- **Slate**: for targets that are not farm targets, a node with `slate` in its name connected above the group is rendered as an extra frame before the first frame, with the publish comment filled into its knobs as set in the [Extractors](settings.md#extractors) settings. The **Slate Generation** attribute instead marks the frames for the Slater addon.
- **Other products**: backdrops and gizmos are exported as `.nk`, cameras and models with a WriteGeo node, and Silhouette shapes as `.fxs`.
- **Integrate**: after a successful publish, the next workfile version is saved, see [Integrators](settings.md#integrators).

### Re-rendering some frames

With [Collect Frames to Fix](../core/settings.md#collectors-collect-frames-to-fix) on in the core addon, `render` and `prerender` products have a **Frames to fix** field, for example `1005,1010-1015`. With a local render target, the files of the last published version are copied into the render folder and only the listed frames are rendered. The **Rewrite latest version** toggle, when shown, publishes into the latest version instead of a new one.

### Farm rendering

The farm path is described in [Farm](../../pipeline/farm.md). With the [Deadline addon](../deadline/index.md), the submit plugin adds **Use GPU** and **Continue on Error** to the Publisher, sends the review baking as jobs that wait for the render job, and renders the published copy of the script when **Use Published scene** is on in the Deadline job settings.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu):

| Loader | Products | Creates |
|---|---|---|
| **Load Clip** | `source`, `plate`, `render`, `prerender`, `review` image sequences and movies | A Read node, or a DeepRead; options set the frame range from the version, start at the workfile's start frame, re-create the retime of the version and choose the node type. |
| **Load Image** | Still images of render, plate, image and other products | A Read node for one frame, chosen in the options. |
| **Import Nuke Nodes** | Any `.nk` representation | The nodes, on a backdrop. |
| **Load Precomp** | `workfile`, `nukenodes` | A Precomp node that references the published `.nk`. With several write nodes in it, a panel asks which one is the output. |
| **Load Gizmo**, **Load Gizmo - Input Process** | `gizmo` (and `lensDistortion` for the first) | The Group node; the input process variant connects it to `Viewer1` as its input process. |
| **Load Effects - nodes**, **Load Effects - Input Process** | `effect`, for example from Hiero | A group with the effect's nodes, attached below the plate's Read node or set as the viewer's input process. |
| **Load Alembic Camera**, **Load FBX Camera**, **Load USD Camera** | Cameras | A Camera node reading the file. |
| **Load Geo** | `model`, `pointcache`, `animation` and others in Alembic, FBX, OBJ or USD | A ReadGeo node. |
| **Load GeoImport**, **Load GeoReference** | Alembic and USD files | A GeoImport or GeoReference node. |
| **Load OcioLook [nodes]** | `ociolook` | The nodes of the OCIO look. |
| **Run matchmove script** | `matchmove` | Runs the published Python script. |
| **Set frame range**, **Set frame range (with handles)** | `camera`, `animation`, `pointcache` and others | Nothing: sets the script's frame range to the one of the version. |

A loaded Read node gets its colorspace from the file rules of the color settings, then from the [Read node rules](settings.md#imageio-assign-colorspace-to-read-nodes-via-rules), then from the colorspace the version was published with. The frame range includes the slate frame of a version that has one.

**Effects**: an effect group is attached to the Read node its effect was assigned to, unless **Attach to Read Node** is off. When the plate was loaded with its retime, the node classes in **Skip Node Classes** of the [Load Effects](settings.md#loaders-load-effects) settings, such as `TimeWarp`, are left out of the effect so the retime is not applied twice, and the effect is connected after the retime nodes.

**Read From Rendered** on a render group, described in [Render groups](#render-groups), reads a local render that is not published yet.

### Scene Inventory and version check

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded containers. Nuke adds these actions:

- **Lock versions** and **Unlock versions**: a locked container is left out of the outdated-content check.
- **Repair Old Loaders**: converts Read nodes of the old `LoadSequence` and `LoadMov` loaders to **Load Clip** containers.
- **Select Containers**: selects the nodes in the node graph.

When a product is loaded or updated, and for all containers when a script is opened or saved, the nodes are colored by their state: green for the latest version, orange for an outdated one, red for an invalid container and yellow when the version is not found. At the latest version, cameras are blue and precomps pink instead. On open, a pop-up reports outdated content, unless all outdated containers are locked, with a button that opens the Scene Inventory.

## Workfiles

Scripts are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...**). With a **Task in-use notification** profile of the [Power Pack](../power-pack/index.md), Nuke tells the artist when somebody else is working on the same task. Whether the last workfile or the tool opens at launch, and how workfiles are named, are core settings, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch).

### New and opened scripts

- **New script**: the [Workfile callbacks](settings.md#workfile-callbacks) settings apply the context's resolution, frame range and colorspace, then the [template builder](#workfile-templates) runs. The empty script that **File > Close Comp** leaves gets the settings, and the template only with **Build Workfile Template on Close Comp**.
- **Opened script**: the same callbacks, with their own switches in the settings, then the version check of the loaded containers. When the Workfiles tool opens a script that has an autosave file, a dialog asks whether to load the autosave instead.
- **Every script**: Nuke's file browser gets **Project dir**, **Shot dir** and **Work dir** favorites, and when the Workfiles tool saves or opens a script, the script's project directory is set to its folder.
- **Saved into another folder or task**: a dialog offers to reset the resolution, the frame range and fps, the colorspace, and to move the publish instances to the new context.

**Version Up Workfile**, shown when enabled in the core [AYON menu settings](../core/settings.md#tools-version-up-workfile), saves the next version of the script.

### Context settings

The context values are read from the current task's attributes:

- **Set Resolution**: uses a format named after the project, updating its width, height and pixel aspect or creating it, and sets it as the script format. A message lists missing values.
- **Set Frame Range**: sets the fps and the script range including handles and locks it, sets the frame range of every Viewer to the range without handles and locks it, moves the playhead to the first frame when it is outside that range, and stores the handles in the script.
- **Set Colorspace**: see [Color management](#color-management).
- **Apply All Settings**: runs the three.

### Push to Project

**Push to Project**, in the [AYON menu](#ayon-menu), copies the script into another task, chosen in a project, folder and task dialog. It saves the current script, removes the AYON container data from loaded nodes, turns studio gizmos into groups, copies the frames that the Read nodes use in the script's frame range into `resources/<Read node name>` in the target task's work folder and points the Read nodes there, and saves the script there under the same file name. The original script is opened again, and a message shows the path of the pushed script.

### Workfile templates

The [templated workfile builder](../../pipeline/template-builder.md) builds a script from a template set in the [Templated workfile build](settings.md#templated-workfile-build) settings. In Nuke it runs at launch and on **File > New Comp**, as the profile decides, and from **Build Workfile from template**, which applies all context settings after the build.

The **Template Builder** submenu has **Build Workfile from template**, **Open template**, **Create Place Holder**, which opens the placeholder manager, and **Update Place Holder**, which edits the one selected placeholder. Nuke has create, load and Run Python Script placeholders.

<!-- screenshot: a template script with a red PLACEHOLDER node and the placeholder manager -->

- **Placeholder node**: a red NoOp named `PLACEHOLDER`. Placeholders can be inside groups, and the loaded nodes are moved into the placeholder's group.
- **Connections**: loaded nodes take the placeholder's position and connections. They connect through their input and output nodes: nodes with `Input` or `Output` in their name when there are any, otherwise the nodes with a free input or output, and with several outputs the pair with the longest route between them.
- **Nested placeholders**: when a kept placeholder loads nodes that contain another placeholder, and that inner placeholder loads more than one representation, the nodes loaded with it are copied for each further representation and connected to it.

**Build Workfile** in the AYON menu is a different builder: it loads the products listed in the [Workfile builder](settings.md#workfile-builder) profiles into the script.

## Directory mapping

When the [Nuke directory mapping](settings.md#nuke-directory-mapping) settings are enabled, every file path that Nuke reads is rewritten from a source path to its destination path, for example from another studio's root to the local one, as long as the rewritten file exists. When [SiteSync](../sitesync/index.md) is enabled for the project, the mapping between the roots of the remote and the active site replaces the paths in the settings. With the setting off, Nuke does not rewrite paths, also with SiteSync. On Windows the paths are compared without case.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md) and [Color management in publishing](../../pipeline/color-management-in-publishing.md). **Set Colorspace**, and the workfile callbacks, change the script this way:

- **Project Settings**: with an OCIO config from AYON, color management is set to OCIO and the config path to a custom path, with known root folders written as environment variables. When the path in the settings differs from the `OCIO` environment of the session, a message asks to restart Nuke. Without one, the color management mode and native config of the [Workfile](settings.md#workfile) settings are used; when this Nuke version does not ship that config, a message lists the ones it has and the color settings of the script stay as they are. The working space, the 8-bit, 16-bit, log and float LUTs, the thumbnails and the monitor output come from the same settings; a colorspace that the current config does not have is skipped.
- **Viewers**: every Viewer gets the viewer process of the [Viewer](settings.md#imageio-viewer) setting. A Viewer that does not take the value is replaced by a new one with the same inputs and knobs, which also gets the monitor output transform of [Monitor OUT](settings.md#imageio-monitor-out).
- **Render groups**: the write node of each render group gets the knobs of the [Nodes](settings.md#nodes) settings, matched by creator and optionally by task type and product name; knobs exposed on the group keep their values.
- **Read nodes**: a Read node whose path matches a [Read node rule](settings.md#imageio-assign-colorspace-to-read-nodes-via-rules) and has another colorspace is listed in a dialog, and the colorspaces are changed after confirmation.

Review intermediates are baked to the [baking target colorspace](settings.md#baking-target-colorspace), or to the viewer process when it is off, unless a baking stream overrides it.

## Troubleshooting

- **Validate Outdated Containers fails**: a loaded product that feeds a published node has a newer version. Update it in the Scene Inventory (the **Show Inventory** action opens it), lock its version, or switch the validator off when it is optional.
- **Validate Version fails**: the product takes the workfile's version number (see [What a publish does](#what-a-publish-does)), and that version already exists. Save a higher workfile version, for example with **Version Up Workfile**, and publish again.
- **Validate Frame Range fails**: the write node renders another range than the task has. The repair action limits the write node to the range of the task; for an intended custom range, switch the validator off on the product.
- **Nuke reports that the native OCIO config is not available**: Nuke 17 no longer ships `aces_1.2`, the default of **Native OpenColorIO Config**. Choose a config this Nuke version has in the [Workfile](settings.md#workfile) settings, or enable the global color management.
- **Validate Rendered Frames fails**: **Use existing frames** or **Use existing frames - farm** is set but frames are missing. The repair actions render them locally or on the farm.
- **An FBX camera does not load**: Nuke 15 can fail to validate an FBX camera when Alembic and FBX cameras are mixed in one script, and the loader stops with an error. Reload the camera node by hand.
- **Load Gizmo - Input Process or Load Effects - Input Process stops**: the loader needs a Viewer named `Viewer1`.

## Related

- [Nuke addon](index.md)
- [Nuke addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Templated workfile builder](../../pipeline/template-builder.md)
- [Hiero addon](../hiero/index.md)
