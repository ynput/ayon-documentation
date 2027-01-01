---
title: Houdini pipeline
sidebar_label: Pipeline
description: "How AYON works with Houdini: the AYON menu and integration points, the ROP-based products and how they are created, what a publish does, render products and AOV names, loading and the loader HDAs, workfiles and the license extension, templated workfile build, Houdini variables, color management and troubleshooting."
addon: houdini
addon_repo: ayon-houdini
addon_version: 0.10.13
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-houdini/tree/0.10.13
---

# Houdini pipeline

<AddonInfo />

How AYON works in Houdini: the menus and nodes the [Houdini addon](index.md) adds, how products are created from ROP nodes, published and loaded, what happens to a scene when it is created, opened or saved, and how variables and colors follow the project. The shared tools are described on their own pages; only the Houdini-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in Houdini's main menu bar has the context line, the AYON tools (with **Version Up Workfile** when its core setting is on), the workfile action **Set Frame Range**, **Experimental tools...** and the **Template Builder** submenu, see [Templated workfile build](#templated-workfile-build). Houdini adds:

- **Update Houdini Vars**: updates the Houdini variables of the [General](settings.md#general) settings and shows what changes, see [Scene setup](#scene-setup).
- **Clear AYON USD Resolver Cache**: clears the cache of the AYON USD resolver.

The menu label can be changed with the `AYON_MENU_LABEL` environment variable.

The menus, the shelves and the startup script come from the addon's startup folder, which the launch puts first in `HOUDINI_PATH`, before the folders already set there and the standard Houdini path (`&`).

</Column>
<Column>

![The AYON menu in Houdini: the context /assets/characters/sloth, FX, then Create..., Load..., Publish..., Manage..., Library..., Work Files..., Set Frame Range, Update Houdini Vars, Experimental tools... and the Template Builder submenu](assets/ayon-menu.webp)

</Column>
</Columns>

:::caution Keep `HOUDINI_PATH`
A `houdini.env` file or a studio package that sets `HOUDINI_PATH` without keeping its existing value removes the AYON menu and the other integration points.
:::

### Other integration points

- **TAB menu**: every creator is registered in the TAB menu of the network editor, so a publish instance can be created from there.
- **Node context menu**: **Create Digital Asset (AYON)...** creates an `hda` publish instance from a node that can become a digital asset.
- **Parameter context menu**: **Load with AYON** on a file reference parameter of a non-ROP node connects it to an `AYON Generic Loader` node. If the parameter is already connected, the loader's parameters are shown instead.
- **Shelves**: added in the [Shelves Manager](settings.md#shelves-manager) settings, to share studio tools, menus and digital assets.
- **Publish button**: when **Add Self Publish Button** is on, each created ROP gets an **AYON Publish** button (named after `AYON_MENU_LABEL` when it is set). It asks for a comment, activates only that ROP and the AYON ROPs it depends on, and publishes; the order of the ROPs isn't taken into account.
- **USD output processors**: **AYON URI Output Processor** resolves AYON entity URIs into file paths when USD is written. A hidden **AYON Remap Paths** processor remaps paths for publishing.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products, most of them by creating a ROP node in `/out`:

| Product base type | Creator | What is published |
|---|---|---|
| `camera` | **Camera (Abc)** | A single baked camera, from an Alembic ROP. |
| `ass` | **Arnold ASS** | An Arnold `.ass` archive. |
| `render` | **Arnold ROP**, **Karma ROP**, **Mantra ROP**, **Redshift ROP**, **VRay ROP** | A render with that renderer. |
| `render` | **USD Render** | A render with a USD Render ROP in `/stage`. |
| `render` | **Composite (Copernicus)** | An image sequence from the Copernicus Image ROP. |
| `imagesequence` | **Composite (COP2)** | An image sequence from a Composite ROP of a COP2 network. |
| `model` | **Model (Abc)**, **Model (FBX)** | A static model as Alembic or FBX. |
| `staticMesh` | **Static Mesh (FBX)** | A static mesh as FBX, usually for Unreal Engine. |
| `pointcache` | **PointCache (Abc)**, **PointCache (Bgeo)** | Geometry as an Alembic or BGEO point cache. |
| `rig` | **APEX Rig** | An APEX rig as BGEO, with a USD layer of the rig. |
| `pointcloud` | **PointCloud (PRT)** | A PRT point cloud. Disabled by default. |
| `vdbcache` | **VDB Cache** | OpenVDB volumes from a Geometry ROP. |
| `redshiftproxy` | **Redshift Proxy** | A Redshift proxy (`.rs`). |
| `hda` | **Houdini Digital Asset (Hda)** | A digital asset definition. |
| `review` | **Review** | A viewport render from an OpenGL ROP, or from a Flipbook ROP in Houdini 20.5 and newer. |
| `usd` | **USD** | A USD layer from a USD ROP in `/stage`. |
| `model`, `assembly`, `groom`, `look` | **USD Asset Model**, **USD Asset Assembly**, **USD Asset Groom**, **USD Asset Look** | A USD layer of an asset model, an assembly, fur or hair, or a look with localized textures. They work like **USD**, with the target product and department layer preset from the settings. |
| `usd` | **USD Component Builder LOPs** | USD created from Component Builder LOPs. |
| `workfile` | Created automatically | The scene itself. |

The `render` product base type is shared by all render ROPs. When **Render ROPs use legacy product types** is on, the Arnold, Karma, Mantra, Redshift, V-Ray and USD Render ROPs use the older product types such as `arnold_rop`, `mantra_rop` and `usdrender` instead.

A legacy convertor finds products created by earlier versions of the addon and converts them.

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu), or from the TAB menu. With **Use selection**, the creator uses the selected node. The output path and frame range of the ROP are set when it is created, unless **Set ROP Output Directory on Create** is turned off in the [Creator plugins](settings.md#creator-plugins) settings.

The ROP is named after the product, for example `cameraMain` for a `camera` product with the variant `Main`. Renaming the node is safe; changing the product name in its **Extra** attributes isn't.

- **Selected object nodes**: when an object node is selected for a SOP-based product, such as a point cache or a VDB cache, its output SOP with the lowest **Output Index** is used, or the SOP with the display flag.
- **Render target**: most creators that make a ROP have a **Render target** attribute: **Local machine rendering**, **Use existing frames (local)**, which publishes frames already on disk, or **Farm Rendering**. The Arnold, Mantra, Redshift, V-Ray and USD Render creators add **Farm Export & Farm Rendering** and **Local Export & Farm Rendering**, see [Farm rendering](#farm-rendering). The render ROP creators also have a **Review** toggle that marks the render as reviewable.
- **Houdini Digital Asset (Hda)**: with **Use selection**, a single selected subnet becomes the asset, or the selected nodes are collapsed into a subnet first; without it, an empty subnet is created in `/obj`. Connected inputs are kept, and spare parameters become parameters of the asset definition. The options are **Set Current User**, **Use Project as menu entry** and **Promote Spare Parameters**.
- **Review**: options for the node type (`opengl` or `flipbook`), keeping image sequences, the image format and an override of the resolution and pixel aspect.
- **USD**: uses the first selected node as its LOP path when it is a LOP node. When it is another kind of node, a dialog asks whether to create the instance with an empty LOP path, to set on the node afterwards.

:::caution Digital assets made by AYON
Don't change the definition of a digital asset that AYON created, and keep its content consistent: the publish doesn't validate what is inside. Spare parameters can be published, but after loading and updating such an asset in the Scene Inventory they may show up in another place, because of how Houdini handles them.
:::

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Houdini adds. The settings of the plugins are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the current file, the frame range of the ROP, the frames that will be written, output node paths, render products per ROP type (Arnold, Karma, Mantra, Redshift, V-Ray, USD), the render colorspace, review data, reviewable instances, task handles, USD layers, USD value clips, USD look assets and their file transfers, the frames to fix, and the source inputs (containers) used.
  - **Collect Frames to Fix** adds a text field for frames to re-render and an optional **Rewrite latest version** toggle.
  - **Collect Local Render Instances** creates one instance per AOV for local renders, see [Render products and AOV names](#render-products-and-aov-names).
  - **Disable CPU (Karma XPU)** adds an optional toggle to Karma ROP and USD Render instances that render with Karma XPU. It sets `KARMA_XPU_DISABLE_EMBREE_DEVICE=1` in the farm job, so Karma XPU renders on GPU devices only; see [Collectors](settings.md#collectors).
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators) run as well.
- **Extract**: the scene is saved first (**Save current file**), then each product is written:
  - **Extract ROP**: the file the ROP writes, for cameras, Alembic models and point caches, BGEO point caches, FBX models and static meshes, VDB caches, Arnold ASS, Redshift proxies, PRT point clouds and Copernicus images: `.abc`, `.bgeo` variants, `.fbx`, `.vdb`, `.ass`, `.rs`, `.prt` or images.
  - **Extract Composite (Image Sequence)**: the image sequence of `imagesequence`.
  - **Extract Render**: the images of the render ROPs (Arnold, Karma, Mantra, Redshift, V-Ray, USD Render), rendered locally during the publish, or on the farm, see [Farm rendering](#farm-rendering).
  - **Extract Review (OpenGL & Flipbook)**: the viewport render of `review`, optionally keeping the image sequence. Conversion to video and burnins follow the core settings.
  - **Extract USD**: the USD layers written by the USD ROP, for the products of the USD creators. **Extract APEX To USD**: the USD rig layer of `rig`.
  - **Extract HDA**: the `.hda`, with the version of the publish set on the definition.
  - **Extract Active View Thumbnail**: a thumbnail of the `workfile` grabbed from the active viewport, unless a thumbnail was set in the Publisher. On by default.
  - **Extract Last Published**: copies the files of the last published version into the staging directory, for frames to fix.
- **Integrate**: after a publish of a workfile or a render, **Increment current file**, which is optional, saves the workfile as the next version.

### Validators

Whether a validator runs, can be skipped or is selected by default is set in the [Publish plugins](settings.md#publish-plugins) settings, where some validators also have options of their own.

- **Every instance**: **Validate ROP Bypass** fails when the ROP is bypassed. **Instance in same Context** fails when the folder and task of the instance aren't the current context. **Validate no errors** fails when the instance has cook errors. **Houdini Apprentice License** fails for USD, Alembic, FBX and camera instances when Houdini runs with an Apprentice license, which can't export Alembic and scrambles USD files.
- **Frame range**: **Validate Frame Range** fails when the start frame is higher than the end frame, which happens when task handles are applied to a short range; its repair turns off **Use task handles** on the instance. **Validate Frame Range Frames to Fix** fails when the frames to fix are outside the ROP's frame range, or their pattern (for example `5,10-15`) is invalid.
- **Output paths**: **Create Intermediate Directories Checked** fails for point caches, cameras, VDB caches and models when the ROP doesn't create intermediate directories. **Unique Render Product Paths** (optional) fails for caches, renders and reviews when two ROPs write to the same file paths.
- **SOP output and Alembic**: **Validate Output Node (SOP)** fails for point cache, VDB cache, Alembic and APEX instances when the SOP path isn't set, doesn't exist, isn't a SOP node with an input, or has no geometry. For Alembic, **Validate Input Node (Abc)** fails when the connected node is a VDB or a volume, **Validate Primitive to Detail (Abc)** when the *Primitive to Detail* attributes don't exist on all primitives of the same hierarchy path (inconsistent values can crash Houdini), and **Validate Prims Hierarchy Path** when the path attribute of *Build Hierarchy from Attribute* is missing on primitives; its repair action adds a default `path` attribute, which other applications need to keep the hierarchy. **Validate Alembic ROP Face Sets** only logs a warning when the ROP saves face sets.
- **Camera and VDB cache**: **Validate Camera ROP** fails when the Alembic ROP uses a SOP path, when **Root** isn't set or is `/`, when **Objects** isn't a single object without patterns, or when the two don't lead to a camera that the ROP exports. **Output File Extension** fails when the output isn't `.abc` for a camera or `.vdb` for a VDB cache. **Validate Frame Token** fails when a VDB frame range is exported without the `$F` frame token in the output path. **Validate Output Node (VDB)** fails when not all primitives of the output are VDBs: the Geometry ROP doesn't export Houdini volumes, so convert them to VDB.
- **Model and static mesh**: **Validate Single Frame** fails when a model exports more than one frame, and **Validate Mesh is Static** when the output node of a model or static mesh is time dependent. **Validate FBX Output Node** fails when the output node path isn't set, doesn't exist, isn't a SOP or object node with geometry, or has invalid primitive types. **Validate Product Name** fails for static meshes and digital assets when the product name doesn't match the one built from the project's naming settings; its repair sets it. **Unreal Static Mesh Name (FBX)** fails when the output node name has no collision prefix or the product name doesn't follow `{prefix}_{FolderName}{Variant}`.
- **Images and review**: **Validate COP2 Output Node** fails for `imagesequence` when the COP2 path isn't set, doesn't exist or isn't a COP node. **Validate Review Colorspace** fails when the OpenGL or Flipbook ROP doesn't use *OpenColorIO* with an existing colorspace, or not the review colorspace of the settings when one is set. **Scene Setting for review** fails when the scene path or camera of the ROP (object or LOP camera) doesn't exist, or an override resolution is zero.
- **Render ROPs**: **Validate Export Toggle** fails when the export parameter of the render ROP doesn't agree with the render target; it can be repaired.
- **USD**: **Validate Output Node (USD)** fails when the LOP path isn't set, doesn't exist or isn't a LOP node. **Validate USD ROP Default Prim** fails when the default prim set on the ROP doesn't exist, and **Validate USD Asset Contribution Default Prim** (optional) when no default prim is set for an asset contribution. For Geometry Clip Sequence nodes, **Validate USD Clip Files Exist** fails when clip files from **Load Clip File Path** are missing for frames of the ROP range, **Validate USD Geometry Clip Sequence Flatten** when a node that gets its geometry from its second input has **Flatten Clip Files** off (the USD ROP fails otherwise), and **Validate USD Geometry Clip Sequence Frame Range** when the publish frame range doesn't overlap the clip range, so the clip animation wouldn't be published. **Validate Component Builder Localize** fails for Component Builder products when **Localize External Non-USD Files** is off in the Component Output, so textures wouldn't be published inside the component; it can be repaired.
- **Look**: **Validate All Geometry Has Material Assignment** fails on geometry prims without a material binding. **Validate Look No Disallowed Types** fails when the look layers define one of the configured USD types (by default boundable geometry, render settings, render vars and cameras). **Validate Look Shaders Are Defined** (optional) fails when material prims are overs rather than defined.
- **USD Render**: **Validate Render Products** fails without a render product. **Validate USD Render ROP Settings** fails unless a single USD file is written by a single process. **Validate USD Render Arnold Settings** fails, for the Arnold delegate, when render products don't use the *Arnold Product Type* or *Delegate Products* is off in the Husk settings. **Validate USD Render Camera** fails when no valid render camera is set by the ROP override, a render product or the render settings. **Validate USD Render Product Names** (optional) fails on render product names that aren't set correctly, and **Validate USD Render Product Paths** on render product paths without `$HIPNAME` in a parent folder. **Validate Render Resolution** fails when the resolution or pixel aspect of the render products differ from the context. **Validate USD Render Tiles** (optional) fails, for a ROP with **Tiled Render** on, when an output isn't EXR, when the Karma denoiser is on, or when only one tile would be rendered: without **Render All Tiles and Stitch Final Image** (Houdini 21 and newer), the render target has to be one of the two farm export targets. **Validate Wait For Render to Complete** fails when *Wait For Render to Complete* is off for a local render.
- **Workfile**: **Workfile Extension Matches License** fails when the workfile's extension isn't the one the Houdini license saves, see [License extension](#license-extension); its actions save the next workfile version with that extension or open the Workfiles tool. **Validate Workfile Paths** fails when file parameters use the prohibited variables, matched as whole variable names; its repair expands only those variables.

### Farm rendering

The farm path is described in [Farm](../../pipeline/farm.md). Instances with a farm render target are submitted by the [Deadline addon](../deadline/index.md), with a dependent publish job:

- **Farm Rendering**: the ROP is rendered on the farm.
- **Farm Export & Farm Rendering**: two farm jobs, one that exports the scene description (for example `.ifd` or `.ass`) and one that renders it. The export job has job info of its own in the Publisher.
- **Local Export & Farm Rendering**: the scene description is exported locally during the publish, then rendered on the farm.

A USD Render ROP that writes a single USD file has it exported in a single farm task. The Deadline job info shown in the Publisher is set in the Deadline addon settings.

:::caution Deadline ROP
Houdini's own Deadline ROP submits renders to Deadline, but no AYON publish job. Publish through the AYON creators, or publish the rendered files afterwards, for example with the Tray Publisher.
:::

### Render products and AOV names

Each render instance is published as one product per AOV, named by the render product name template, by default `{product[type]}{Task[name]}{Variant}<_{Aov}>` (see [Product naming](../../pipeline/naming-conventions.md#product-naming)). An AOV with an empty name drops the `<_{Aov}>` part, so the product is named without a suffix, for example `renderLightingMain` instead of `renderLightingMain_Beauty`. Local renders are split by **Collect Local Render Instances**, farm renders by the Deadline publish job; both use the same naming.

The AOV name of the beauty depends on the ROP:

| ROP | Beauty AOV name | Beauty without a suffix |
|---|---|---|
| Arnold, V-Ray | Empty | Already the case |
| Redshift | The ROP's **Beauty AOV suffix** (`RS_outputBeautyAOVSuffix`, set to `beauty` by the creator) | Clear the parameter; the suffix is then also left out of the file name. In full multilayer EXR mode the suffix is ignored and the name is always empty |
| Karma ROP, Mantra | Always `beauty` | Not possible |
| USD Render | Resolved per render product, see below | Set `ayon:aov_identifier` to an empty string on the render product, or use one multilayer product |

For a USD Render ROP, the AOV name ends up in a product name for two reasons:

1. The render product name template has `<_{Aov}>`. That part is filled whenever the AOV name isn't empty, and `{Aov}` capitalizes it, so `beauty` becomes `_Beauty`.
2. The render product has no `ayon:aov_identifier` attribute, so the name of its render var is used as a fallback. That fallback only happens when the product has exactly one render var, such as a separate beauty product with a `beauty` var. Products with several vars, like a multilayer main product, get an empty name and no suffix (`renderLightingMain`). That also goes for a product of several cryptomatte vars, so give it an `ayon:aov_identifier` when the ROP has a multilayer main product too.

When the string attribute `ayon:aov_identifier` exists on the RenderProduct prim, its value is used as it is, including an empty string: `s@ayon:aov_identifier = "beauty_dcm";` in a wrangle on the render product gives `_Beauty_dcm`. The wrangle is an **Attribute Wrangle** after the **Render Product** node, with **Primitives** set to the path of the render product:

![An Attribute Wrangle named add_aov_identifier_for_N below the Render Var N and the Render Product N_Product in Solaris. Its Primitives field is /Render/Products/N and its VEXpression sets s@ayon:aov_identifier to N](assets/aov-identifier-wrangle.webp)

So the suffix can be removed for a product in either of two ways:

- Set `s@ayon:aov_identifier = "";` on that render product.
- Remove `<_{Aov}>` from the render product name template. That removes the suffix for every AOV, and gives all AOVs of a render the same product name, so it doesn't fit a convention where only the beauty has no suffix.

Only one render product of a ROP can resolve to a given AOV name, including the empty one. When two products resolve to the same name, for example a multilayer product and a beauty product with `ayon:aov_identifier` set to `""`, the publish logs *Multiple render products are identified as the same AOV* and only one of the two products is published.

Reviews are chosen by the **AOV regex** of [Collect Local Render Instances](settings.md#collect-local-render-instances) for local renders (default `.*([Bb]eauty).*`), or by the Deadline filter when **Use Deadline AOV Filter** is on and for farm renders. The patterns are matched against the rendered file name, not the product name: a beauty written without `beauty` in its file name needs a pattern that matches it. Multipart EXR renders are always reviewable.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu), from the current project or a library project. The loader options are in the [Loader plugins](settings.md#loader-plugins) settings. Most loaded nodes are wrapped in a container subnet inside `/obj/AYON_CONTAINERS` (formerly `AVALON_CONTAINERS`); the nodes can be moved out of it and still be managed.

| Loader | Products | Formats |
|---|---|---|
| **Load Alembic** | Model, animation, point cache, GPU cache | `.abc` |
| **Load Alembic as Archive** | The same types, as the full geometry hierarchy | `.abc` |
| **Load Camera (abc)** | Camera | `.abc` |
| **Load bgeo** | Any product | `.bgeo` and its compressed variants |
| **Load FBX** | Any product | `.fbx` |
| **Load VDB** | VDB cache | `.vdb` |
| **Load Arnold Procedural** | `ass` | `.ass` |
| **Load Redshift Proxy** | Redshift proxy | `.rs` |
| **Load Hda** | `hda`; installs the asset definition in the scene from the published file, and sets the new definition as preferred when the version is switched | `.hda` |
| **Load Layout** | Layout | `.json` |
| **Load Image (COP2)** | Image sequence, review, render, plate, image, online | Images |
| **Load Image (Copernicus)** | The same types, into a Copernicus network. Houdini 20.5 and newer | Images |
| **Load Asset (LOPs)** | Any product, through the `AYON Load Asset` HDA | `.usd`, `.usda`, `.usdc`, `.usdlc`, `.usdnc`, `.abc` |
| **Load Shot (LOPs)** | Any product, through the `AYON Load Shot` HDA | The same formats |
| **Reference USD** | `usd`, `usdCamera`, as a reference in Solaris | `.usd`, `.usda`, `.usdlc`, `.usdnc`, `.abc` |
| **Sublayer USD** | `usd`, `usdCamera`, as a sublayer in Solaris | The same formats |
| **Load USD to SOPs** | Any product, with `usdimport` | `.usd`, `.usda`, `.usdc`, `.usdlc`, `.usdnc` |
| **Load filepath to node** | Any product, as a managed file path on an `AYON Generic Loader` node | Any |
| **Show in usdview** | Any USD product | `.usd`, `.usda`, `.usdlc`, `.usdnc`, `.abc` |
| **Set frame range**, **Set frame range (with handles)** | Animation, camera, point cache, VDB cache or USD; sets the scene's frame range from the version | `.abc`, `.vdb`, USD |

A loaded camera gets the resolution and pixel aspect of the task the version was published from, or of its folder when the version has no task. Loaded paths can be collapsed to project root variables, see [Loader plugins](settings.md#loader-plugins).

### Scene Inventory

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded containers, to update or switch them. Houdini adds:

- **Select in scene**: selects the nodes of the container.
- **Set Camera Resolution**: shown for cameras loaded with **Load Camera (abc)**; applies the resolution and pixel aspect of the current task to the camera.
- **Show parameters**: shows the parameters of the container node.

When a scene with outdated containers is opened, a pop-up says so, with a button that opens the Scene Inventory.

### Loader HDAs

The Houdini addon ships digital assets that select an AYON product from within a node network. The choice of product, version and representation is stored in node parameters, so it can be driven by expressions and context options.

| HDA | Network | What it does |
|---|---|---|
| <img src={require('./assets/hda-generic-loader.webp').default} alt="The AYON Generic Loader node, named generic_loader, in the Objects network" style={{width: "150px", maxWidth: "none"}} /><br/>AYON Generic Loader (`ayon::generic_loader`) | Objects, SOPs and LOPs | Selects a product, version and representation and exposes the resulting file path in its **File** parameter. Any file parameter can reference it. |
| <img src={require('./assets/hda-lop-import.webp').default} alt="The AYON Load Asset node, named lop_import, in a LOP network" style={{width: "150px", maxWidth: "none"}} /><br/>AYON Load Asset (`ayon::lop_import`) | LOPs | References or payloads an AYON USD product, usually an asset, into the stage. It combines the generic loader with a *Reference* LOP and filters representations to `.usd .usda .usdc .usdlc .usdnc .abc`. |
| <img src={require('./assets/hda-load-shot.webp').default} alt="The AYON Load Shot node, named load_shot, in a LOP network" style={{width: "150px", maxWidth: "none"}} /><br/>AYON Load Shot (`ayon::load_shot`) | LOPs | Sublayers a USD file, usually a shot, into the stage. It combines the generic loader with a *Sublayer* LOP and the same representation filter. |
| <img src={require('./assets/hda-mute-layers.webp').default} alt="The AYON Mute Layers node, named mute_layers, in a LOP network" style={{width: "112px", maxWidth: "none"}} /><br/>AYON Mute Layers (`ayon::mute_layers`) | LOPs | Mutes USD layers by wildcard path patterns, for example all look layers. The Houdini addon ships it, but none of its plugins creates it. |

The generic loader has the parameters **Project**, **Folder Path**, **Folder Name**, **Product**, **Version**, **Representation**, optional representation and extension filters, **Clear Cache**, **File** and **Use AYON Entity URI**. When the entity URI option is on, the file parameter holds an AYON URI that the AYON USD resolver turns into a path at runtime. The nodes can show the product thumbnail in the network view, and **Nodes Referencing File** lists the nodes that use the file. Load Asset adds reload, primitive root, reference type and time offset and scale options; Load Shot adds mute layer and time offset and scale options.

The loaders **Load Asset (LOPs)** and **Load Shot (LOPs)** create these nodes in `/stage`, and **Load filepath to node** creates a generic loader in the AYON container network in `/obj`.

For a multi-shot workflow, Houdini's context options can hold the shot: an expression on the **Folder Path** of an AYON Load Shot node that reads a context option, such as `shot`, loads the USD of the shot that the option is set to. A USD ROP publishes its stage with the context options set on the ROP, so each ROP can publish one shot.

## Workfiles

Scenes are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...** in the AYON menu). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch). Houdini starts with the work directory as its current directory.

Houdini can start in **Manual** update mode, so that heavy scenes don't cook when they open, and switch back to it whenever a workfile is opened from the Workfiles tool. Profiles in the [Set Update Mode on launch](settings.md#set-update-mode-on-launch) settings choose the mode per task and folder. Publishing works in **Manual** mode too.

### License extension

The Workfiles tool saves with the extension of the Houdini license: `.hip` for a commercial license, `.hiplc` for Indie and `.hipnc` for Apprentice and Education. Workfiles of all three extensions can be opened. **Workfile Extension Matches License** stops a publish when the current workfile has another extension, for example a `.hip` file opened with an Apprentice license; its **Save Workfile** action saves the next version with the right extension.

### New and opened scenes

- **New scene**: the frame range and FPS of the task are applied and the Houdini variables are updated, then the [templated workfile build](#templated-workfile-build) runs when its profile says so.
- **Opened or saved scene**: the Houdini variables are updated, see [Scene setup](#scene-setup), and the FPS is checked against the task.
- **Saved into another folder or task**: when the Workfiles tool saves the scene into another context, a dialog offers to reset the FPS and the frame range, and to move the publish instances to the new folder and task.

### Templated workfile build

The [templated workfile builder](../../pipeline/template-builder.md) builds a scene from a template set in the [Templated Workfile Build](settings.md#templated-workfile-build) settings. Profiles select a template by task type, task name, folder type and folder path. A template can be applied when Houdini starts without a workfile, to every new empty scene, or from the **Template Builder** menu, and it can save the first workfile version.

The **Template Builder** submenu has **Build Workfile from template**, **Update Workfile from template**, **Open Template**, **Create Placeholder...** and **Update Placeholder**. The placeholder types are **Houdini Create**, **Houdini Load** and **Run Python Script**; the script fields of Run Python Script have Python syntax highlighting with core 1.10.8 or newer.

## Scene setup

- **Houdini variables**: on context change, the variables from the [General](settings.md#general) settings are updated, for example `$JOB` is set to the work folder of the task. Variables marked as directories are created when missing.
- **Frame range**: **Set Frame Range** applies the frame range and FPS of the task. A new scene gets them automatically. When an opened or saved scene has another FPS than the task, a dialog offers to update it.
- **Task handles**: **Collect Task Handles** applies the handles of the task to publish instances. It can be turned off, so that the handles are ignored.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md). When the [Color Management (ImageIO)](settings.md#color-management-imageio) settings are on, Houdini follows the studio's global color management through the OCIO files of the core addon. File rules map file patterns to colorspaces. The **Workfile** color settings set the active displays and views of Houdini through the environment variables `OCIO_ACTIVE_DISPLAYS` and `OCIO_ACTIVE_VIEWS` when Houdini launches, and can define the review colorspace. The render space of Houdini is always the `scene_linear` role.

## Troubleshooting

- **The AYON menu is missing**: a `houdini.env` file or a studio package replaced `HOUDINI_PATH`, see [AYON menu](#ayon-menu).
- **Workfile Extension Matches License fails**: the workfile was saved with another Houdini license, see [License extension](#license-extension).
- **Validate Frame Range fails on a short range**: the task handles make the start frame higher than the end frame. Repair it, which turns off **Use task handles** on the instance.
- **A render on the farm has no publish job**: it was submitted with Houdini's Deadline ROP, see [Farm rendering](#farm-rendering).
- **Only one of two render products is published**: both resolve to the same AOV name, see [Render products and AOV names](#render-products-and-aov-names).

## Related

- [Houdini addon](index.md)
- [Houdini addon settings](settings.md)
- [Publisher](../../pipeline/publisher.md)
- [Templated workfile builder](../../pipeline/template-builder.md)
- [Deadline addon](../deadline/index.md)
