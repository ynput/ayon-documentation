---
title: Maya pipeline
sidebar_label: Pipeline
description: "How AYON works in Autodesk Maya: the AYON menu and the studio scripts menu, the products Maya creates and how they are created, what a publish does and the validators, the loaders and Scene Inventory actions, workfiles and workfile building, scene setup, color management and troubleshooting."
addon: maya
addon_repo: ayon-maya
addon_version: 0.6.17
addon_flags: []
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-maya/tree/0.6.17
---

# Maya pipeline

<AddonInfo />

How AYON works in Maya: the menus the [Maya addon](index.md) adds, the products Maya creates, publishes and loads, workfiles and workfile building, and how a scene follows the project. The renderers have their own page, [Maya rendering and renderers](rendering.md), and so do the third-party plugins Yeti, XGen, Ornatrix and Multiverse, [Maya third-party plugins](third-party-plugins.md). The shared tools are described on their own pages; only the Maya-specific behavior is here.

## Menus

### AYON menu

<Columns widths="60 40">
<Column>

The [AYON menu](../../pipeline/ayon-menu.md) in the Maya main window has the context line, the AYON tools (with **Version Up Workfile** when its core setting is on), **Build Workfile (Legacy)**, see [Workfile build](#workfile-build), the **Build Workfile (Templates)** submenu, **Experimental tools...**, and the **Set workfile attributes** submenu with the workfile actions **Colorspace**, **Frame Range**, **Render Settings** and **Resolution**, which apply the values of the task or of the project settings to the scene. Maya adds:

- **Look assigner...**: opens the [Look Assigner](../../pipeline/look-assigner.md), which assigns published looks to loaded geometry.

No menu is created in batch mode. The menu label can be changed with the `AYON_MENU_LABEL` environment variable.

</Column>
<Column>

![The AYON menu in Maya, before the Flow menu: the context /shots/sh010, Animation, then Work Files..., Create..., Publish..., Load..., Manage..., Look assigner..., Build Workfile (Legacy), the Build Workfile (Templates) submenu, Experimental tools... and the Set workfile attributes submenu](assets/ayon-menu.webp)

</Column>
</Columns>

### Studio scripts menu

A second menu, built from the [Scripts menu](settings.md#scripts-menu) settings, adds the studio's own tools. It is created after Maya has finished starting, and is skipped when the definition is empty or not valid JSON.

## Products

The creators of the [Publisher](../../pipeline/publisher.md) make these products. Each instance is an object set in the scene. The creators marked off by default are the ones for the Multiverse and Ornatrix plugins, which a studio switches on in the [Creators](settings.md#creators) settings when it uses them.

| Product base type | Creator | What is published |
|---|---|---|
| `animation` | **Animation** | Animation output of character rigs. Hidden creator: the instance is made when a rig is loaded, see [Rigs and animation](#rigs-and-animation). |
| `ass` | **Arnold Scene Source** | An Arnold scene source (`.ass`). |
| `assProxy` | **Arnold Scene Source Proxy** | An Arnold scene source with proxy geometry for the viewport. |
| `camera` | **Camera** | A single baked camera. |
| `camerarig` | **Camera Rig** | A complex hierarchy that contains a camera. |
| `layout` | **Layout** | A grouped package of loaded content. |
| `layout` | **Multi-shot Layout** | One layout per shot, with the Camera Sequencer set up, see [Layout and set dress](#layout-and-set-dress). |
| `look` | **Look** | Shader connections that define the look of shapes. |
| `matchmove` | **Matchmove** | A setup of cameras, for example for tracking. |
| `mayaScene` | **Maya Scene** | A raw Maya scene export. |
| `usd` | **Maya USD** | A USD export of selected Maya scene objects. |
| `model` | **Maya USD: Model** | A USD export of a model. |
| `usd` | **Maya USD Export Layer** | A USD export of the layer of a `mayaUsdProxyShape`. |
| `model` | **Model** | Static polygonal geometry. |
| `mvLook` | **Multiverse Look** | A Multiverse look (off by default). |
| `usd` | **Multiverse USD Asset** | A Multiverse USD asset (off by default). |
| `mvUsdComposition` | **Multiverse USD Composition** | A Multiverse USD composition (off by default). |
| `mvUsdOverride` | **Multiverse USD Override** | A Multiverse USD override (off by default). |
| `oxcache` | **Ornatrix Cache** | Procedural plugin nodes of Ornatrix (off by default). |
| `oxrig` | **Ornatrix Rig** | Ornatrix nodes with their rig data (off by default). |
| `pointcache` | **Pointcache** | An Alembic point cache of animated data. |
| `proxyAbc` | **Proxy Alembic** | An Alembic of bounding box geometry for animated data. |
| `redshiftproxy` | **Redshift Proxy** | A Redshift proxy. |
| `renderlayer` | **Render** | One instance for each render layer of the scene's Render Setup, see [Render creator](rendering.md#creating-render-instances). |
| `rendersetup` | **Render Setup Preset** | The Render Setup template as JSON data. |
| `review` | **Review** | A playblast to review. |
| `rig` | **Rig** | A rig with controls to drive motion. |
| `setdress` | **Set Dress** | A grouped package of loaded content. |
| `skeletalMesh` | **Unreal - Skeletal Mesh** | A skeletal mesh for Unreal Engine. |
| `staticMesh` | **Unreal - Static Mesh** | Static meshes with collisions for Unreal Engine. |
| `yeticacheUE` | **Unreal - Yeti Cache** | Yeti caches for Unreal Engine. |
| `vrayproxy` | **VRay Proxy** | A V-Ray proxy of animated data. |
| `vrayscene` | **VRay Scene** | A V-Ray scene, per render layer. |
| `workfile` | Created automatically | The scene itself. |
| `xgen` | **Xgen** | XGen data. |
| `yeticache` | **Yeti Cache** | Yeti caches for one or more Yeti nodes. |
| `yetiRig` | **Yeti Rig** | A Yeti rig (Yeti, XGen or other procedural plugin nodes). |

A legacy convertor finds products created by earlier versions of the addon and converts them. The workfile creator can be made mandatory, so that artists can't turn it off.

## Creating products

Products are created on the [create tab](../../pipeline/publisher.md#create-tab) of the Publisher (**Create...** in the AYON menu). With **Use selection**, the instance's object set holds the selected nodes. The instance attributes are shown in the Publisher.

### Models

A model is published from geometry with frozen transforms, under one top group, named by the studio's conventions (by default with suffixes such as `_GEO` and `_GRP`, see **Suffix Naming Conventions** in [Validators](#validators)). The **Model** creator has these attributes:

- **Write face sets**: writes face sets with the geometry; every shader assignment becomes a per-face assignment.
- **Include Parent Hierarchy**: includes the parents of the set members. Off by default.
- **Include Shaders**: includes the shaders in the geometry export.
- **Custom Attributes** and **Custom Attributes Prefix**: used by the Maya USD output only.

### Rigs and animation

The **Rig** creator makes the instance with four object sets:

- `<product>_controls_SET`: the rig controls.
- `<product>_out_SET`: the output geometry.
- `<product>_skeletonMesh_SET`: the static FBX skeleton and mesh, usually the skinned geometry of `out_SET`.
- `<product>_skeletonAnim_SET`: the skeleton that drives the animation product as FBX.

The two skeleton sets are for the FBX workflow. Keep the bones, the controls and the geometry in separate groups; the rig validators check that.

Loading a rig creates its **Animation** instance, which can be locked on load, see the [Loader plugins](settings.md#loader-plugins) settings. Animation instances aren't meant to be created by hand: when one is deleted, **Recreate rig animation instance** in the Scene Inventory brings it back. The output is baked animated geometry, Alembic by default; other formats follow the [Extractors](settings.md#extractors) settings, some of them switchable in the Publisher. A USD from this export isn't part of the [USD contribution workflow](../../pipeline/openusd.md#the-contribution-workflow).

### Point caches

The **Pointcache** creator adds a child set `<instance>_proxy_SET`: the meshes in it are published as the viewport representation, stored as resources of the product, for loaders that support proxies. The **Animation** and **Pointcache** instances have these attributes, with the frame range, handles and step of the instance:

- **Submit to Farm**: exports and publishes the cache on the farm.
- **Refresh viewport during export**: off is faster, but some setups, such as the Bullet plugin, need it.
- **Include Parent Hierarchy** and **Include User Defined Attributes**: include the parents of the set members, and the custom Maya attributes of the nodes as Alembic attributes.

The Alembic options of the extractor that the Publisher shows are set in **Extract Alembic** of the [Extractors](settings.md#extractors) settings.

:::caution Write Normals locks the normals
**Write Normals**, on by default, writes user-defined normals, the opposite of Maya's `noNormals` export option. Maya's `AbcImport` locks user-defined normals, so a referenced cache has locked normals, even when the source scene didn't. A cluster deformer then doesn't change the normals, while a skin cluster deforms them, since it has **Deform User Normals** on. With **Write Normals** off, the normals stay unlocked.
:::

### Layout and set dress

Loaded assets placed in a scene are published with **Layout** or **Set Dress**, as a grouped package that loads back as one scene.

- **Layout**: the JSON layout stores one static transform per loaded asset, sampled at the start frame of the folder, so a publish doesn't depend on the position of the playhead. **Sample at Playhead** samples at the current frame instead, and **Include Children Transforms** adds the transforms of the objects. The Maya scene published with the layout keeps its animation keys either way. The JSON layout also loads in Unreal, see [Layouts from Maya](../unreal/pipeline.md#loading).
- **Multi-shot Layout**: creates a layout instance for each folder directly under the **Shot Parent Folder**, of any folder type, and sets up shots in the Camera Sequencer with the clip in and clip out of the folders. **Associated Task Name** (`layout` by default) is the task of the instances; an instance whose shot has no such task is marked invalid.
- **Set Dress**: **Exact Set Members Only** and **Include shader**.

### Review

The **Review** creator publishes a playblast of the selected camera. Its attributes set the review width and height, **Keep Images**, **Isolate render members of instance**, **Show Image Plane**, **Transparency**, camera pan and zoom and **Display Lights**. A product instance (its object set) placed inside the review set gets the review attached instead of a separate review product; only one product can be attached.

:::tip Isolating the geometry of a review
**Isolate render members of instance** isolates the direct members of the review set, the camera and the nodes added next to it. Object sets inside the review set are not expanded, because that is how a review is attached to a product. To isolate geometry, for example one model of several in a scene, add the geometry itself to the review set; a review per model needs a review set per model.
:::

### Other creators

- **Maya USD**: the defaults of **Include User Defined Attributes**, **Custom Attributes** and **Custom Attributes Prefix** come from the [Maya USD creator](settings.md#creators) settings.
- **Render Setup Preset**: the instance has no attributes; when it is in the scene, the Render Setup is published as JSON.

## Publishing

How a publish runs is described in [Publishing](../../pipeline/publishing.md); this section covers what Maya adds. The settings of each plugin are in [Publish plugins](settings.md#publish-plugins).

### What a publish does

- **Collect**: the scene, the instance members and their attributes, the frame ranges, the render layers, review data and the workfile.
- **Validate**: the checks in [Validators](#validators). Core's [shared validators](../core/pipeline.md#shared-validators), such as **Validate Version**, run as well.
- **Extract**: each product is written. Most extractors have an **Enabled**, **Optional** and **Active** switch, with defaults in the [Extractors](settings.md#extractors) settings:
  - `animation`: Alembic (`.abc`); optionally FBX, USD, GPU cache or glTF (`.glb`).
  - `ass`, `assProxy`: Arnold scene source (`.ass`, or `.ass.gz` when compressed) with JSON data.
  - `camera`, `matchmove`: Alembic and a Maya scene; optionally FBX, with a setting for each.
  - `layout`: JSON layout data, and a Maya scene when the layout is added to the raw scene extractor (the default).
  - `look`: a Maya scene and JSON look data, with textures converted to `.tx` or `.rstexbin` when enabled in the creator.
  - `model`: a Maya scene (`.ma` or `.mb`, from the extension mapping) and Alembic; optionally OBJ, USD, FBX or GPU cache.
  - `mayaScene`, `setdress`, `camerarig`: a raw Maya scene.
  - `oxcache`, `oxrig`: Ornatrix Alembic with cache settings; the rig also a Maya scene and rig settings.
  - `pointcache`: Alembic; optionally USD or GPU cache. `proxyAbc`: Alembic of bounding box geometry.
  - `redshiftproxy`: a Redshift proxy (`.rs`). `vrayproxy`: a V-Ray mesh (`.vrmesh`) and Alembic. `vrayscene`: a V-Ray scene (`.vrscene`).
  - `renderlayer`: the rendered images, rendered on the local machine, from existing frames, or on a render farm, see [Local render and farm](rendering.md#local-render-and-farm).
  - `rendersetup`: a Render Setup template (`.json`).
  - `review`: a playblast, in the format set by the codec preset, and a thumbnail.
  - `rig`: a Maya scene; optionally an FBX skeleton mesh.
  - `skeletalMesh`: FBX and Alembic. `staticMesh`: FBX. `yeticacheUE`: Alembic for Unreal Engine.
  - `usd` (Maya USD): USD (`.usd`); the layer instance exports the layer of a `mayaUsdProxyShape`. Multiverse products: USD.
  - `workfile`: a thumbnail of the active view; with XGen, the workfile XGen data.
  - `xgen`: `.xgen` data and a Maya scene.
  - `yeticache`: a Yeti cache sequence (`.fur`) and `.fursettings`. `yetiRig`: a Maya scene, Yeti rig settings and a one-frame Yeti cache.

  The GPU cache representation covers the frame range of the instance including handles; a `model` exports the current frame.

### Validators

Whether a validator runs, can be skipped or is selected by default is set in the [Validators](settings.md#validators) settings. Many validators have a **Select invalid** action, and some a **Repair** action, in the Publisher. The render validators are on [Maya rendering and renderers](rendering.md#validators), and the validators of the third-party plugins on [Maya third-party plugins](third-party-plugins.md).

**General and scene**:

- **Instance has members** fails when the object set of an instance is empty.
- **Product Name** fails when the product name has characters that aren't valid.
- **Instance in same Context** fails when the folder path or task of an instance differ from the current context.
- **Maya Units** fails when the scene units or frame rate differ from the settings and the task.
- **Maya Workspace Set** fails when the scene isn't inside the Maya workspace that is set.
- **Unknown Nodes in Scene** (model, rig, Maya scene, look, render, Yeti rig) fails when the scene has unknown nodes. The repair action removes them.
- **Validate Frame Range** (animation, point cache, camera, proxy Alembic, render, review, Yeti cache, Ornatrix cache) fails when the frame range of an instance isn't valid.
- **Validate Attributes** fails when an attribute set in the settings (as JSON, by family: `node_name.attribute_name` and its value) has another value. The repair action sets it.
- **Loaded Plugin** fails when a plugin that isn't allowed is loaded.
- **Plug-in Path Attributes** (workfile) fails when a file path attribute of a plugin node points to a file that doesn't exist.
- **Instance Nodes Have ID**, **Node Ids in Database**, **Node Ids Related (ID)**, **Non Duplicate Instance Members (ID)** and **Deformed shape ids** (model, look, rig, point cache, animation, Yeti rig) fail when a node has no `cbId` identifier, when it doesn't relate to a folder in the database or to the instance, or when it isn't unique. Referenced nodes can't get an identifier in the scene that references them: import the reference instead. Duplicated nodes keep the identifier of the original; the repair action of **Non Duplicate Instance Members (ID)** gives them new ones.

The node identifier validators, and the other validators that check `cbId` values (such as **Rig Out Set Node Ids**, **Animation Out Set Related Node Ids** and **Look Id Reference Edits**), run only when [Use cbId workflow](settings.md#general) is **On**. With **Generate ids, but do not validate them**, the identifiers are still written on scene save; with **Off**, they are neither written nor validated, and workflows that rely on them, such as look assignment and Yeti, may not work.

**Model**:

- **Model Content** fails when the instance doesn't follow the content rules of the `model` product base type, optionally with one top group.
- **Mesh Empty** fails when a mesh has no vertices; **Mesh Vertices Have Edges** when a vertex isn't connected to an edge; **Mesh Edge Length Non Zero** when an edge has zero length.
- **Mesh Has UVs** fails when a mesh has no UVs; **Mesh Has Overlapping UVs** when its UVs overlap; **Mesh has map1 UV Set** when the default UV set is missing or isn't named `map1`. **Mesh Single UV Set** (also point cache) warns when a mesh has more than one UV set.
- **Mesh ngons**, **Mesh Lamina Faces** and **Mesh Non-Manifold Edges/Vertices** fail when a mesh has ngons, lamina faces, or non-manifold edges or vertices.
- **Mesh Normals Unlocked** fails when normals are locked.
- **Mesh ColorSets** fails when a mesh has color sets. The repair action removes them.
- **Mesh Shader Connections** fails when the shading engine connections of a mesh aren't valid; **Mesh Arnold Attributes** when a mesh doesn't have the default Arnold attributes.
- **Mesh No Negative Scale** fails when a mesh has a negative scale.
- **Transform Zero (Freeze)** and **Shape Zero (Freeze)** fail when a transform isn't frozen, or a shape has tweak values.
- **Unique transform name** fails when transform names aren't unique; **Suffix Naming Conventions** when the suffix of a transform doesn't match the type of its shapes, from a configurable table; **Shape Default Naming** when a shape name doesn't follow Maya's default format.
- **Shape Default Render Stats** fails when the render stats of a shape differ from the defaults.
- **No Namespaces**, **No Empty/Null Transforms**, **Unknown Nodes** (model and rig), **No Animation** and **No Ghosting** (model and rig) fail when the instance has nodes with a namespace, null transforms, unknown nodes, keyframes or ghosting.

**Rig and animation**:

- **Rig Contents** fails when the rig lacks the pipeline-critical content.
- **Rig Out Set Has Members** fails when `out_SET` is empty, unless `skeletonAnim_SET` has members, since every animation published from such a rig would be empty.
- **Rig Controllers** fails when an unlocked transform attribute of a control isn't at its default (translate and rotate zero, scale one), so that the rig resets to its default pose, when an unlocked keyable attribute has incoming connections, or when visibility isn't locked. The repair action locks visibility, resets the values and breaks the connections. **Rig Controllers (Arnold Attributes)** fails when a control curve has keyable Arnold attributes.
- **Joints Hidden** fails when a joint is visible. The repair action hides them.
- **Rig Out Set Node Ids** and **Rig Output Ids** fail when deformed shapes or rig outputs don't have identifiers related to the original shapes.
- **Single Assembly** fails when the content isn't grouped in a single hierarchy; **Cycle Errors** when the nodes produce cycle errors.
- **Skeleton Rig Contents**, **Controllers**, **Out Set Node Ids**, **Output Ids** and **Top Group Hierarchy** run the same checks for the skeleton sets of an FBX rig. **Animated Rig Content** fails when `skeletonAnim_SET` is empty; **Skincluster Deformer Relationships** (FBX) when the skin clusters of meshes don't have valid member relationships.
- **Animation Content** fails when the instance doesn't follow the content rules of the `animation` product base type; **Animation Out Set Related Node Ids** (animation, point cache, proxy Alembic) when deformed shapes don't have identifiers related to the original shapes; **Animation Product base Type Publish** when no product base type is exported.
- **Alembic Visible Only** and **Excluded parents visible** (point cache, animation) fail when no node is visible in the frame range, or when excluded parents are hidden. **Alembic Options Defaults** fails when the Alembic attributes of the instance aren't the defaults.
- **Validate clashing sibling names** fails when siblings share a name once namespaces are stripped; **Step size** (camera, point cache, animation) when the step size is out of range; **No V-Ray Proxies (VRayMesh)** when a point cache has VRayMesh objects.

**Camera, look, review and set dress**:

- **Camera Contents** fails when a camera instance doesn't have the expected content, optionally including shapes; **Camera Attributes** when the camera has keys or values on attributes that aren't allowed; **No Default Cameras** when a default (startup) camera is in the instance.
- **Look Data Contents** fails when the content of a look instance isn't valid; **Textures Have No Files** when look resources have no valid files.
- **Look Default Shader Connections** fails when the default shaders of the scene lost their default connections; **Look No Default Shaders** when a node is connected to a default shader; **Look Id Reference Edits** when nodes of the look have reference edits to `cbId`.
- **Look Sets** fails when set relationships are left uncollected; **Look Shading Engine Naming** when a shading engine isn't named after its surface material; **Look Single Shader Per Shape** when a mesh or NURBS surface doesn't have exactly one shader; **Validate Shaders Name** when a shader name doesn't match a regular expression, which can use the current folder name.
- **Validate Review** fails when the review instance isn't valid.
- **SetDress Root** fails when the top root node of a set dress isn't published.

**Unreal and glTF**:

- **Unreal Static Mesh Name** fails when a mesh or collision object doesn't follow the naming with the prefixes of the creator; **Mesh is Triangulated** when a static mesh has faces that aren't triangles; **Unreal Up-Axis check** (static mesh) when the up axis of the scene isn't Z. The repair action sets it.
- **Skeletal Mesh Top Node** fails when the geometry or the joints have more than one root; **Skeletal Mesh Triangulated** when the geometry isn't triangulated. The repair action triangulates it.
- **maya2glTF plugin** and **GLSL Shader for GLTF** (products exported as glTF) fail when the `maya2glTF` plugin isn't loaded, or when a mesh doesn't use a GLSL shader. Their repair actions load the plugin and create the shader.

## Loading

Products are loaded with the [Loader](../../pipeline/loader.md) (**Load...** in the AYON menu). The loaders create containers that the Scene Inventory tracks, unless noted. The [Loader plugins](settings.md#loader-plugins) settings turn single loaders on or off.

| Loader | Products | Formats |
|---|---|---|
| **Reference** | Model, point cache, proxy Alembic, animation, Maya scene, set dress, layout, camera, rig, camera rig, static mesh, skeletal mesh, Multiverse look, matchmove | `.ma`, `.mb`, `.abc`, `.fbx` |
| **Reference Maya USD** | USD | `.usd`, `.usda`, `.usdc` |
| **Import** | Model, point cache, proxy Alembic, animation, Maya scene, set dress, layout, camera, rig, camera rig, static mesh, workfile; not tracked in the Scene Inventory | `.ma`, `.mb`, `.obj` |
| **Reference look** | Look | `.ma` |
| **Load as template** | Workfile, Maya scene | `.ma`, `.mb` |
| **Load Gpu Cache** | Model, animation, proxy Alembic, point cache | `.abc` |
| **Load Layout** | Layout | `.json` |
| **Load audio** | Audio | `.wav` |
| **Load file node** | Any product | `.exr`, `.tif`, `.png`, `.jpg`, `.jpeg` |
| **Load imagePlane** | Image, plate, render, on the selected camera; for an orthographic camera, placed in the scene facing it | `.mov`, `.exr`, `.png`, `.jpg`, `.jpeg` |
| **Run matchmove script** | Matchmove | `.py`, `.mel` |
| **Load USD to Maya Proxy** | Model, USD, point cache, animation | `.usd`, `.usda`, `.usdc`, `.usdz`, `.abc` |
| **Load RenderSetup template** | Render Setup preset; replaces all current render settings | `.json` |
| **Set frame range**, **Set frame range (with handles)** | Animation, camera, proxy Alembic, point cache; set the scene's frame range without loading anything | `.abc` |

The loaders for renderers and plugins (Arnold, V-Ray, Redshift, VDB, Yeti, XGen, Ornatrix, Multiverse) are on the [rendering](rendering.md) and [third-party plugins](third-party-plugins.md) pages.

Loaded content is colored in the Outliner by product base type. The colors, the namespace and the group name of the reference loader are in the [Loader plugins](settings.md#loader-plugins) settings. When the loader updates a container, it can also update the namespace to match the folder and task type of the new version, and a camera shown in a viewport stays in that viewport. Loading a camera rig can create a camera publish instance, and loading a rig can lock its animation instance. A loaded set dress or layout brings in all the assets it holds.

### Scene Inventory actions

The [Scene Inventory](../../pipeline/scene-inventory.md) (**Manage...** in the AYON menu) lists the loaded containers. Maya adds:

- **Connect Geometry**: with one `animation` or `pointcache` container and one or more other containers selected, connects the matching geometry, found by `cbId`, with a live blend shape.
- **Connect Ornatrix Rig**, **Connect Xgen**, **Connect Yeti Rig**: connect the hair or fur rig with an animation or point cache.
- **Import Model Render Sets**: imports the render sets of a model.
- **Import Reference**: imports the selected reference into the file.
- **Load Reference** and **Unload Reference**: load an unloaded reference of the selected containers, or unload a loaded one, without Maya's Reference Editor. Each is shown only for containers in the matching state.
- **Lock versions** and **Unlock versions**: lock or unlock the version of the selected containers.
- **Recreate rig animation instance**: recreates the animation publish instance of a loaded rig.
- **Select in scene**: selects the nodes of the selected containers in the scene.
- **Highlight by scene selection**: selects the containers in the inventory from the scene selection.

## Workfiles

Scenes (`.ma`, `.mb`) are opened and saved with the [Workfiles tool](../../pipeline/workfiles.md) (**Work Files...** in the AYON menu). Whether the last workfile opens at launch is a core setting, see [Open last workfile on launch](../core/settings.md#workfiles-open-last-workfile-on-launch). With **Open Workfile Post Initialization** in the [General](settings.md#general) settings, or with explicit plugin loading on, a launch hook delays the opening until Maya has initialized.

### Workspace and node identifiers

- **Workspace**: when a workfile is opened or saved, or the context changes, the Maya workspace is set to the work directory of the context, and Maya's scene file dialog starts in its `scenes` folder. At launch of `maya` and `mayapy`, a launch hook copies the `workspace.mel` from the [General](settings.md#general) settings into the work directory; it sets the file rules of the workspace.
- **Node identifiers**: on scene save, nodes get a `cbId` identifier of the current context, unless the [cbId workflow](settings.md#general) is **Off**. The identifiers link looks to geometry.

### Open without references

A [workfile action](../../pipeline/workfiles.md#workfile-actions) in the context menu and the quick actions of the Workfiles tool opens the selected `.ma` or `.mb` workfile of the work area with all references unloaded, for heavy scenes or scenes that fail to open because of a broken reference. The references can be loaded afterwards with **Load Reference** in the Scene Inventory or in the Reference Editor. It needs Core 1.10.7 or newer, and is switched in the [Workfile actions](settings.md#workfile-actions) settings.

### Workfile build

**Legacy build** (**Build Workfile (Legacy)**): profiles for task types and task names list, for the current context and for linked folders, which products to load, filtered by product name, product base type and representation name, with the loader to use. See [Workfile build settings](settings.md#workfile-build-settings).

**Templated build**: the [templated workfile builder](../../pipeline/template-builder.md) applies a workfile template chosen by profile, filtered by task types, task names, folder types and folder paths in the [Templated workfile build settings](settings.md#templated-workfile-build-settings). A profile can apply when Maya launches, to every new scene, or on demand from the menu, can keep its placeholders and can save the first workfile version. The **Build Workfile (Templates)** submenu has **Build from Template**, **Update from Template**, **Open Template**, **Create Placeholder** and **Update Placeholder**. Maya has these placeholder types:

- **Maya load**: loads products into the scene.
- **Assign Look**: assigns a look product, by name, to the members of the placeholder set and to what the placeholders in that set load.
- **Run Python Script**: runs Python scripts during the build: before the placeholders are filled, at the order of the placeholder, after each iteration and after the build.
- **Set Context Settings**: sets the frame rate, resolution, frame range, colorspace and units of the scene from the task and the settings, each one switchable.

## Scene setup

Each is set in its own group of the [settings](settings.md):

- **Scene units**: the linear and angular units of the scene, checked by **Maya Units**, see [Scene units](settings.md#scene-units).
- **Include handles**: includes or excludes the frame handles in the default playback range and, separately, in the render range, per task type, see [Include handles](settings.md#include-handles).
- **Dirmap**: maps path prefixes of other platforms when scenes are opened, see [Dirmap](settings.md#dirmap).
- **Explicit plugin loading**: loads only the listed Maya plugins at startup; a launch hook adds `-noAutoloadPlugins` to the launch, see [Explicit plugin loading](settings.md#explicit-plugin-loading).
- **Frame range, resolution and render settings**: applied with **Set workfile attributes** in the AYON menu.

## Color management

How AYON chooses the OCIO config and the colorspaces is described in [Color management on launch](../../pipeline/color-management-on-launch.md). When the [Color management](settings.md#color-management) settings are on, Maya uses the project's OCIO configuration, with file rules and the workfile rendering space, display and view. Without an OCIO configuration for the project, it uses the built-in one chosen in **Maya OCIO config**. **Colorspace** in **Set workfile attributes** applies them to the scene.

## Troubleshooting

- **Non Duplicate Instance Members (ID) fails on a rig**: parts of the rig were duplicated with their `cbId`. Use the repair action, see [Validators](#validators).
- **An animation instance is missing after loading a rig**: it was deleted. Use **Recreate rig animation instance** in the Scene Inventory, see [Rigs and animation](#rigs-and-animation).
- **A referenced Alembic has locked normals**: it was published with **Write Normals**, see [Point caches](#point-caches).
- **Look assignment or Yeti doesn't find the geometry**: the scene was saved with the [cbId workflow](settings.md#general) **Off**, so the nodes have no identifiers.
- **A heavy scene doesn't open, or fails on a broken reference**: open it without references, see [Open without references](#open-without-references).

## Related

- [Maya addon](index.md)
- [Maya rendering and renderers](rendering.md)
- [Maya third-party plugins](third-party-plugins.md)
- [Maya addon settings](settings.md)
- [Product types](../../pipeline/product-types.md)
