---
title: Houdini pipeline
sidebar_label: Pipeline
description: "How AYON works with Houdini: the AYON menu and integration points, the ROP-based products, extractors, validators and collectors, render products and AOV names, loading and the loader HDAs, workfiles and the license extension, templated workfile build, Houdini variables and color management."
addon: houdini
addon_repo: ayon-houdini
addon_version: 0.10.12
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-houdini/tree/0.10.12
---

# Houdini pipeline

<AddonInfo />

How AYON works in Houdini: the menus and nodes the [Houdini addon](index.md) adds, how products are created from ROP nodes, published and loaded, what happens to a scene when it is created, opened or saved, and how variables and colors follow the project. The shared tools are described on their own pages; only the Houdini-specific behavior is here.

## Menus and integration points

### AYON menu

The Houdini addon adds the [AYON menu](../../../pipeline/ayon-menu.md) to the Houdini main menu bar. Its label is **AYON**, or the value of the `AYON_MENU_LABEL` environment variable when it is set. The first entry, disabled, shows the current folder path and task name.

| Entry | What it does |
|---|---|
| **Version Up Workfile** | Saves the workfile as the next version. Only enabled when the core [Version Up Workfile](../../essentials/core/settings.md#tools-version-up-workfile) setting is on. |
| **Create...** | Opens the [Publisher](../../../pipeline/publisher.md) on its create tab. |
| **Load...** | Opens the [Loader](../../../pipeline/loader.md). |
| **Publish...** | Opens the Publisher on its publish tab. |
| **Manage...** | Opens the [Scene Inventory](../../../pipeline/scene-inventory.md), which lists what is loaded in the scene. |
| **Work Files...** | Opens the [Workfiles tool](../../../pipeline/workfiles.md). |
| **Set Frame Range** | Sets the scene's frame range and FPS from the current task. |
| **Update Houdini Vars** | Updates the Houdini variables of the [General](settings.md#general) settings and shows what changes. |
| **Clear AYON USD Resolver Cache** | Clears the cache of the AYON USD resolver. |
| **Experimental tools...** | Opens the [experimental tools](../../../pipeline/experimental-tools.md) dialog of the core addon. |
| **Template Builder** | A submenu for the [templated workfile build](#templated-workfile-build): *Build Workfile from template*, *Update Workfile from template*, *Open Template*, *Create Placeholder...* and *Update Placeholder*. |

<!-- screenshot: the AYON menu in Houdini -->

### Other integration points

| Where | What it adds |
|---|---|
| TAB menu | Every creator is registered in the TAB menu, so a publish instance can be created interactively from the network editor. |
| Node context menu | **Create Digital Asset (AYON)...** creates an `hda` publish instance from a node that can become a digital asset. |
| Parameter context menu | **Load with AYON** on a file reference parameter of a non-ROP node connects it to an `AYON Generic Loader` node. If the parameter is already connected, the loader's parameters are shown instead. |
| Shelves | Shelves can be added in the [Shelves Manager](settings.md#shelves-manager) settings. |
| Publish button | When **Add Self Publish Button** is on, each created ROP gets a self-publish button. |
| USD output processors | **AYON URI Output Processor** resolves AYON entity URIs into file paths when USD is written. A hidden **AYON Remap Paths** processor remaps paths for publishing. |

## Products

Each creator makes one kind of publish instance, usually by creating a ROP node. The output path and frame range of the ROP are set when it is created, unless **Set ROP Output Directory on Create** is turned off in the [Creator plugins](settings.md#creator-plugins) settings.

| Creator | Product base type | What it publishes |
|---|---|---|
| Camera (Abc) | `camera` | A single baked camera, from an Alembic ROP |
| Arnold ASS | `ass` | An Arnold `.ass` archive |
| Arnold ROP | `render` | A render with Arnold |
| Karma ROP | `render` | A render with Karma |
| Mantra ROP | `render` | A render with Mantra |
| Redshift ROP | `render` | A render with Redshift |
| VRay ROP | `render` | A render with V-Ray |
| USD Render | `render` | A render with a USD Render ROP in `/stage` |
| Composite (Copernicus) | `render` | An image sequence from the Copernicus Image ROP |
| Composite (COP2) | `imagesequence` | An image sequence from a Composite ROP of a COP2 network |
| Model (Abc) | `model` | A static model as Alembic |
| Model (FBX) | `model` | A static model as FBX |
| Static Mesh (FBX) | `staticMesh` | A static mesh as FBX, usually for Unreal Engine |
| PointCache (Abc) | `pointcache` | Geometry as an Alembic point cache |
| PointCache (Bgeo) | `pointcache` | Geometry as a BGEO point cache |
| APEX Rig | `rig` | An APEX rig as BGEO, with a USD layer of the rig |
| PointCloud (PRT) | `pointcloud` | A PRT point cloud. Disabled by default |
| VDB Cache | `vdbcache` | OpenVDB volumes from a Geometry ROP |
| Redshift Proxy | `redshiftproxy` | A Redshift proxy (`.rs`) |
| Houdini Digital Asset (Hda) | `hda` | A digital asset definition |
| Review | `review` | A viewport render from an OpenGL ROP, or from a Flipbook ROP in Houdini 20.5 and newer |
| USD | `usd` | A USD layer from a USD ROP in `/stage` |
| USD Asset Model | `model` | A USD layer of an asset model |
| USD Asset Assembly | `assembly` | A USD layer of an assembly |
| USD Asset Groom | `groom` | A USD layer of fur or hair |
| USD Asset Look | `look` | A USD look, with localized textures |
| USD Component Builder LOPs | `usd` | USD created from Component Builder LOPs |
| Workfile | `workfile` | The workfile itself, created automatically |

A legacy convertor finds products created by earlier versions of the addon and converts them.

Most creators that make a ROP have a **Render target** attribute: **Local machine rendering**, **Use existing frames (local)** or **Farm Rendering**. The Arnold, Mantra, Redshift, V-Ray and USD Render creators add **Farm Export & Farm Rendering** and **Local Export & Farm Rendering**. The render ROP creators also have a **Review** toggle that marks the render as reviewable. Farm submission is done by the [Deadline addon](../../farm-managers/deadline/index.md), see [Farm](../../../pipeline/farm.md). A USD Render ROP that writes a single USD file has it exported in a single farm task.

The `render` product base type is shared by all render ROPs. When **Render ROPs use legacy product types** is on, the Arnold, Karma, Mantra, Redshift, V-Ray and USD Render ROPs use the older product types such as `arnold_rop`, `mantra_rop` and `usdrender` instead.

The **Houdini Digital Asset (Hda)** creator has the options **Set Current User**, **Use Project as menu entry** and **Promote Spare Parameters**. The **Review** creator has options for the node type (`opengl` or `flipbook`), keeping image sequences, the image format and an override of the resolution and pixel aspect.

The **USD** creator uses the first selected node as its LOP path when it is a LOP node. When it is another kind of node, a dialog asks whether to create the instance with an empty LOP path, to set on the node afterwards.

## Publishing

How a publish runs is described in [Publishing](../../../pipeline/publishing.md); this section covers what Houdini adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### Extractors

| Extractor | Used for | Published as |
|---|---|---|
| Extract ROP | Camera, Alembic models and point caches, BGEO point caches, FBX models and static meshes, VDB caches, Arnold ASS, Redshift proxies, PRT point clouds, Copernicus images | The file written by the ROP: `.abc`, `.bgeo` variants, `.fbx`, `.vdb`, `.ass`, `.rs`, `.prt` or images |
| Extract Composite (Image Sequence) | `imagesequence` | Image sequence |
| Extract Render | Render ROPs: Arnold, Karma, Mantra, Redshift, V-Ray, USD Render | Rendered images, rendered locally during the publish, or submitted to the farm by the Deadline addon |
| Extract Review (OpenGL & Flipbook) | `review` | Viewport render, optionally with the image sequence kept |
| Extract USD | Products of the USD creators | USD layers written by the USD ROP |
| Extract APEX To USD | `rig` | The USD rig layer |
| Extract HDA | `hda` | `.hda`, with the version of the publish set on the definition |
| Extract Active View Thumbnail | `workfile` | A thumbnail grabbed from the active viewport. Enabled by default |
| Extract Last Published | All products | Copies files of the last published version into the staging directory, for frames to fix |

**Save current file** saves the scene before extraction. **Increment current file** saves the workfile as the next version after a publish of a workfile or a render, and is optional.

### Validators

In the second column, "Yes" means the validator has settings in the addon (see the [settings](settings.md)); the others have no settings of their own.

| Validator | Setting | Checks | Applies to |
|---|---|---|---|
| Workfile Extension Matches License | | That the workfile's extension is the one the Houdini license saves, see [Workfiles](#workfiles). Its actions save the next workfile version with that extension or open the Workfiles tool | Workfile |
| Validate ROP Bypass | | That the ROP is not bypassed | All instances with a ROP |
| Instance in same Context | Yes | That the instance's folder and task match the current context | All instances |
| Validate no errors | Yes | That the instance has no cook errors | All instances |
| Validate Frame Range | | That the start frame is not higher than the end frame, which happens when task handles are applied to a short range. Repair disables **Use task handles** on the instance | Instances with frame data |
| Validate Frame Range Frames to Fix | | That the ROP's frame range covers the frames to fix, and that the pattern (for example `5,10-15`) is valid | Instances with frames to fix |
| Create Intermediate Directories Checked | | That the ROP creates intermediate directories | Point cache, camera, VDB cache, model |
| Validate Render Product Paths Unique | | That no two ROPs write to the same file paths. Optional | Caches, renders, review |
| Houdini Apprentice License | | That Houdini does not run with an Apprentice license, which cannot export Alembic and scrambles USD files | USD, Alembic, FBX, camera |
| Validate Output Node (SOP) | Yes | That the SOP path is set, exists, is a SOP node with an input and has geometry | Point cache, VDB cache, Alembic and APEX instances |
| Validate Input Node (Abc) | Yes | That the connected node is not a VDB or a volume | Alembic instances |
| Validate Primitive to Detail (Abc) | Yes | That the *Primitive to Detail* attributes exist on all primitives of the same hierarchy path, because inconsistent values can crash Houdini | Alembic instances |
| Validate Prims Hierarchy Path | Yes | That the path attribute used by *Build Hierarchy from Attribute* exists on the primitives | Alembic instances |
| Validate Alembic ROP Face Sets | | Logs a warning when the ROP saves face sets. It does not fail | Alembic instances |
| Camera ROP | | That the Alembic ROP is not set to use a SOP path, has a root and a single object, and that the object is a camera | Camera |
| Output File Extension | | That the output is `.abc` for a camera and `.vdb` for a VDB cache | Camera, VDB cache |
| Validate Single Frame | Yes | That the export is a single frame | Model |
| Validate Mesh is Static | Yes | That the output node is not time dependent | Model, static mesh |
| Validate FBX Output Node | Yes | That the output node path is set, exists, is a SOP or object node with geometry and has no invalid primitive types | FBX |
| Validate Product Name | Yes | That the product name matches the name built from the project's naming settings. Repair sets it | Static mesh, HDA |
| Unreal Static Mesh Name (FBX) | Yes | That the output node name has a collision prefix and the product name follows `{prefix}_{FolderName}{Variant}` | Static mesh |
| Validate Frame Settings, Validate Frame Token | | That the output path contains the `$F` frame token when a frame range is exported | VDB cache |
| Validate Output Node (VDB) | Yes | That all primitives of the output are VDBs | VDB cache |
| Validate COP2 Output Node | | That the COP2 path is set, exists and is a COP node | `imagesequence` |
| Validate Export Toggle | | That the export parameter of the render ROP agrees with the render target. Repairable | Render ROPs |
| Validate Review Colorspace | Yes | That the OpenGL or Flipbook ROP uses *OpenColorIO* with a valid colorspace, and the review colorspace of the settings when one is set | Review |
| Scene Setting for review | | That the scene path and camera of the ROP exist (object or LOP camera), and that an override resolution is not zero | Review |
| Validate Output Node (USD) | | That the LOP path is set, exists and is a LOP node | USD |
| Validate USD ROP Default Prim | | That the default prim set on the ROP exists | USD |
| Validate USD Asset Contribution Default Prim | | That a default prim is set when the USD contribution is an asset. Optional | USD |
| Validate USD Clip Files Exist | | That the clip files a Geometry Clip Sequence node loads from **Load Clip File Path** exist for the frames of the ROP range | USD |
| Validate USD Geometry Clip Sequence Flatten | | That a Geometry Clip Sequence node that gets its geometry from its second input has **Flatten Clip Files** on, because the USD ROP fails otherwise | USD |
| Validate USD Geometry Clip Sequence Frame Range | | That the publish frame range overlaps the clip range of the Geometry Clip Sequence nodes, so the clip animation is published | USD |
| Validate Component Builder Localize | | That **Localize External Non-USD Files** is on in the Component Output, so textures are published inside the component. Repairable | USD Component Builder LOPs |
| Validate All Geometry Has Material Assignment | Yes | That all geometry prims have a material binding | Look |
| Validate Look No Disallowed Types | Yes | That the look layers define none of the configured USD types (by default boundable geometry, render settings, render vars and cameras) | Look |
| Validate Look Shaders Are Defined | | That material prims are defined and not overs. Optional | Look |
| Validate Render Products | | That at least one render product exists | USD Render |
| Validate USD Render ROP Settings | | That a single USD file is written by a single process | USD Render |
| Validate USD Render Arnold Settings | | For the Arnold delegate, that render products use the *Arnold Product Type* and that *Delegate Products* is on in the Husk settings | USD Render |
| Validate USD Render Camera | | That a valid render camera is defined by the ROP override, a render product or the render settings | USD Render |
| Validate USD Render Product Names | | That render product names are set correctly. Optional | USD Render |
| Validate USD Render Product Paths | Yes | That render product paths contain `$HIPNAME` in a parent folder | USD Render |
| Validate Render Resolution | Yes | That the resolution and pixel aspect of the render products match the context | USD Render |
| Validate Wait For Render to Complete | | That *Wait For Render to Complete* is on for a local render | USD Render |
| Validate Workfile Paths | Yes | That file parameters do not use the prohibited variables, matched as whole variable names. The repair expands only those variables | Workfile |

Core's [shared validators](../../essentials/core/pipeline.md#shared-validators) run as well.

### Collectors

Collectors gather the current file, the frame range of the ROP, the frames that will be written, output node paths, render products per ROP type (Arnold, Karma, Mantra, Redshift, V-Ray, USD), the render colorspace, review data, reviewable instances, task handles, USD layers, USD value clips, USD look assets and their file transfers, the frames to fix, and the source inputs (containers) used. **Collect Frames to Fix** adds a text field for frames to re-render and an optional **Rewrite latest version** toggle. **Collect Local Render Instances** creates one instance per AOV for local renders. **Disable CPU (Karma XPU)** adds an optional toggle to Karma ROP and USD Render instances that sets `KARMA_XPU_DISABLE_EMBREE_DEVICE=1` in the farm job, so Karma XPU renders on GPU devices only; see [Collectors](settings.md#collectors).

### Render products and AOV names

Each render instance is published as one product per AOV, named by the render product name template, by default `{product[type]}{Task[name]}{Variant}<_{Aov}>` (see [Product naming](../../../pipeline/naming-conventions.md#product-naming)). An AOV with an empty name drops the `<_{Aov}>` part, so the product is named without a suffix, for example `renderLightingMain` instead of `renderLightingMain_Beauty`. Local renders are split by **Collect Local Render Instances**, farm renders by the Deadline publish job; both use the same naming.

The AOV name of the beauty depends on the ROP:

| ROP | Beauty AOV name | Beauty without a suffix |
|---|---|---|
| Arnold, V-Ray | Empty | Already the case |
| Redshift | The ROP's **Beauty AOV suffix** (`RS_outputBeautyAOVSuffix`, set to `beauty` by the creator) | Clear the parameter; the suffix is then also left out of the file name. In full multilayer EXR mode the suffix is ignored and the name is always empty |
| Karma ROP, Mantra | Always `beauty` | Not possible |
| USD Render | Resolved per render product, see below | Set `ayon:aov_identifier` to an empty string, or use one multilayer product |

For a USD Render ROP, the AOV name ends up in a product name for two reasons:

1. The render product name template has `<_{Aov}>`. That part is filled whenever the AOV name isn't empty, and `{Aov}` capitalizes it, so `beauty` becomes `_Beauty`.
2. The render product has no `ayon:aov_identifier` attribute, so the name of its render var is used as a fallback. That fallback only happens when the product has exactly one render var, such as a separate beauty product with a `beauty` var. Products with several vars, like a multilayer main product, get an empty name and no suffix (`renderLightingMain`). A product made only of cryptomatte vars gets their common prefix instead.

When the string attribute `ayon:aov_identifier` exists on the RenderProduct prim, its value is used as it is, including an empty string: `s@ayon:aov_identifier = "beauty_dcm";` in a wrangle on the render product gives `_Beauty_dcm`.

So the suffix can be removed for a product in either of two ways:

- Set `s@ayon:aov_identifier = "";` on that render product.
- Remove `<_{Aov}>` from the render product name template. That removes the suffix for every AOV, and gives all AOVs of a render the same product name, so it doesn't fit a convention where only the beauty has no suffix.

Only one render product of a ROP can resolve to a given AOV name, including the empty one. When two products resolve to the same name, for example a multilayer product and a beauty product with `ayon:aov_identifier` set to `""`, the publish logs *Multiple render products are identified as the same AOV* and only one of the two products is published.

Reviews are chosen by the **AOV regex** of [Collect Local Render Instances](settings.md#collect-local-render-instances) for local renders (default `.*([Bb]eauty).*`), or by the Deadline filter when **Use Deadline AOV Filter** is on and for farm renders. The patterns are matched against the rendered file name, not the product name: a beauty written without `beauty` in its file name needs a pattern that matches it. Multipart EXR renders are always reviewable.

## Loading

Products are loaded with the [Loader](../../../pipeline/loader.md) (**Load...** in the AYON menu). The loader options are in the [Loader plugins](settings.md#loader-plugins) settings.

| Loader | Loads | Formats |
|---|---|---|
| Load Alembic | Model, animation, point cache, GPU cache | `.abc` |
| Load Alembic as Archive | The same types, as the full geometry hierarchy | `.abc` |
| Load Camera (abc) | Camera | `.abc` |
| Load bgeo | Any product | `.bgeo` and its compressed variants |
| Load FBX | Any product | `.fbx` |
| Load VDB | VDB cache | `.vdb` |
| Load Arnold Procedural | `ass` | `.ass` |
| Load Redshift Proxy | Redshift proxy | `.rs` |
| Load Hda | `hda` | `.hda` |
| Load Layout | Layout | `.json` |
| Load Image (COP2) | Image sequence, review, render, plate, image, online | Images |
| Load Image (Copernicus) | The same types, into a Copernicus network. Houdini 20.5 and newer | Images |
| Load Asset (LOPs) | Any product, through the `AYON Load Asset` HDA | `.usd`, `.usda`, `.usdc`, `.usdlc`, `.usdnc`, `.abc` |
| Load Shot (LOPs) | Any product, through the `AYON Load Shot` HDA | The same formats |
| Reference USD | `usd`, `usdCamera`, as a reference in Solaris | `.usd`, `.usda`, `.usdlc`, `.usdnc`, `.abc` |
| Sublayer USD | `usd`, `usdCamera`, as a sublayer in Solaris | The same formats |
| Load USD to SOPs | Any product, with `usdimport` | `.usd`, `.usda`, `.usdc`, `.usdlc`, `.usdnc` |
| Load filepath to node | Any product, as a managed file path on an `AYON Generic Loader` node | Any |
| Show in usdview | Any USD product | `.usd`, `.usda`, `.usdlc`, `.usdnc`, `.abc` |
| Set frame range, Set frame range (with handles) | Actions that set the scene's frame range from a loaded animation, camera, point cache, VDB cache or USD product | `.abc`, `.vdb`, USD |

A loaded camera gets the resolution and pixel aspect of the task the version was published from, or of its folder when the version has no task. The [Scene Inventory](../../../pipeline/scene-inventory.md) has the actions **Select in scene**, **Set Camera Resolution** and **Show parameters** for Houdini containers. Loaded paths can be collapsed to project root variables, see [Loader plugins](settings.md#loader-plugins).

When a scene with outdated containers is opened, a pop-up says so, with a button that opens the Scene Inventory.

## Loader HDAs

The Houdini addon ships digital assets that select an AYON product from within a node network. The choice of product, version and representation is stored in node parameters, so it can be driven by expressions and context options.

| HDA | Network | What it does |
|---|---|---|
| AYON Generic Loader (`ayon::generic_loader`) | Objects, SOPs and LOPs | Selects a product, version and representation and exposes the resulting file path in its **File** parameter. Any file parameter can reference it. |
| AYON Load Asset (`ayon::lop_import`) | LOPs | References or payloads an AYON USD product, usually an asset, into the stage. It combines the generic loader with a *Reference* LOP and filters representations to `.usd .usda .usdc .usdlc .usdnc .abc`. |
| AYON Load Shot (`ayon::load_shot`) | LOPs | Sublayers a USD file, usually a shot, into the stage. It combines the generic loader with a *Sublayer* LOP and the same representation filter. |
| AYON Mute Layers (`ayon::mute_layers`) | LOPs | Mutes USD layers by wildcard path patterns, for example all look layers. The Houdini addon ships it, but none of its plugins creates it. |

The generic loader has the parameters **Project**, **Folder Path**, **Folder Name**, **Product**, **Version**, **Representation**, optional representation and extension filters, **Clear Cache**, **File** and **Use AYON Entity URI**. When the entity URI option is on, the file parameter holds an AYON URI that the AYON USD resolver turns into a path at runtime. The nodes can show the product thumbnail in the network view, and **Nodes Referencing File** lists the nodes that use the file. Load Asset adds reload, primitive root, reference type and time offset and scale options; Load Shot adds mute layer and time offset and scale options.

The loaders **Load Asset (LOPs)** and **Load Shot (LOPs)** create these nodes in `/stage`, and **Load filepath to node** creates a generic loader in the AYON container network in `/obj`.

## Workfiles

Scenes are opened and saved with the [Workfiles tool](../../../pipeline/workfiles.md) (**Work Files...**). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../../essentials/core/settings.md#workfiles-open-last-workfile-on-launch).

- **License extension**: the Workfiles tool saves with the extension of the Houdini license: `.hip` for a commercial license, `.hiplc` for Indie and `.hipnc` for Apprentice and Education. Workfiles of all three extensions can be opened. **Workfile Extension Matches License** stops a publish when the current workfile has another extension, for example a `.hip` file opened with an Apprentice license; its **Save Workfile** action saves the next version with the right extension.
- **New scene**: the frame range and FPS of the task are applied and the Houdini variables are updated, then the [templated workfile build](#templated-workfile-build) runs when its profile says so.
- **Opened or saved scene**: the Houdini variables are updated, see [Scene setup](#scene-setup), and the FPS is checked against the task.
- **Saved into another folder or task**: when the Workfiles tool saves the scene into another context, a dialog offers to reset the FPS and the frame range, and to move the publish instances to the new folder and task.

## Templated workfile build

The [templated workfile builder](../../../pipeline/template-builder.md) builds a scene from a template set in the [Templated Workfile Build](settings.md#templated-workfile-build) settings. Profiles select a template by task type, task name, folder type and folder path. A template can be applied when Houdini starts without a workfile, to every new empty scene, or from the **Template Builder** menu, and it can save the first workfile version. The placeholder types are **Houdini Create**, **Houdini Load** and **Run Python Script**; the script fields of Run Python Script have Python syntax highlighting with core 1.10.8 or newer.

## Scene setup

| Feature | Behavior |
|---|---|
| Houdini variables | On context change the variables from the settings are updated, for example `$JOB` is set to the work folder of the task. Variables marked as directories are created when missing. |
| Frame range | **Set Frame Range** applies the frame range and FPS of the task. A new scene gets them automatically. When an opened or saved scene has another FPS than the task, a dialog offers to update it. |
| Task handles | **Collect Task Handles** applies the handles of the task to publish instances. It can be turned off, so that the handles are ignored. |
| Launch directory | The launch hook **SetPath** starts Houdini with the work directory as its current directory. |

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../../pipeline/color-management-on-launch.md). When the [Color Management (ImageIO)](settings.md#color-management-imageio) settings are on, Houdini follows the studio's global color management through the OCIO files of the core addon. File rules map file patterns to colorspaces. The **Workfile** color settings set the active displays and views of Houdini through the environment variables `OCIO_ACTIVE_DISPLAYS` and `OCIO_ACTIVE_VIEWS` when Houdini launches (hook **SetDefaultDisplayView**), and can define the review colorspace. The render space of Houdini is always the `scene_linear` role.

## Related

- [Houdini addon](index.md)
- [Houdini addon settings](settings.md)
- [Publisher](../../../pipeline/publisher.md)
- [Templated workfile builder](../../../pipeline/template-builder.md)
- [Deadline addon](../../farm-managers/deadline/index.md)
