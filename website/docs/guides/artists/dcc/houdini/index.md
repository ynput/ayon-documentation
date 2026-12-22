---
title: "Working with Houdini"
sidebar_label: "Houdini"
description: "Working with Houdini in AYON, for artists: Ayon Publishing Process, Create and publish products, Deadline submission and publishing, Load published products, Manage Loaded products, FAQ."
icon: houdini
help_article: 2777507
---

# Working with Houdini

:::note

AYON supports Houdini version `19.5` and above.

:::

## Ayon Menu

When launching Houdini via AYON [Launcher](../../../../pipeline/tray-and-launcher-window.md), You’d be able to see `AYON` menu.

AYON Menu shows the current AYON context `folder_path, task_name` and [AYON Tools](#ayon-tools).

![Ayon Menu](assets/houdini-01.webp)

## AYON Tools

- **AYON Global Tools**

  - [Publisher](../../../../pipeline/publisher.md)
  - [Loader](../../../../pipeline/loader.md)
  - Manage ([Scene Inventory](../../../../pipeline/scene-inventory.md))
  - [Workfiles](../../../../pipeline/workfiles.md)
- Workfile Actions

  - **Set Frame Range**: Set global start and end frames for your Houdini session as well as FPS.
  - **Update Houdini Vars**: Update Houdini variables as in studio settings.
  - Template Builder
- **Pipeline Tools**

  - [Experimental tools](../../../../pipeline/experimental-tools.md)

## Ayon Publishing Process

:::info

Ayon tries to not be opinionated on your workflow, it only ensures that your work meets your studio's technical specifications using studio project settings customizations to customize it for particular studio or project's needs.

:::

The current publishing process is

1. Create a publish instance using `Create` menu or tab menu
2. Click publish!

| Tab Menu | Create Menu |
| --- | --- |
| tab_menu | menu_create_creator_ui |

| Publisher UI | AYON Publish Button |
| --- | --- |
| publisher_ui_publish_button | publisher_ui_publish_button |

:::info

The **AYON Publish** button is a self-publish button that performs publishing in a native Houdini way. Currently, it only tells the publisher what to include in the publishing, it also includes the connected Ayon ROPs because it calculates the dependency graph.

> The order of ROPs is not considered because the Publisher UI follows alphabetical order by default.

:::

## Create and publish products

### Alembic Camera

Publish baked camera in Alembic format.

Steps:

- Select your camera
- Go **AYON -> Create**, select **Camera (abc)**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Create Camera (abc)` *from the tab menu.*

  ![tab_menu_alembic_camera](assets/houdini-02.webp)

  :::

- Ayon will create Alembic ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your camera will be published to `.abc` file.

<video controls width="100%" src={require('./assets/video.mp4').default}></video>

### Arnold Scene Source

Publish Arnold .ass Archive.

Steps:

- Go **AYON -> Create**, select **Arnold ASS**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Arnold ASS` *from the tab menu.*

  ![tab_menu_arnold_ass](assets/houdini-03.webp)

  :::

- Ayon will create Arnold ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your scene source will be published to `.ass` file.

### Arnold ROP

Publish Arnold Render.

Steps:

- Go **AYON -> Create**, select **Arnold ROP**, set **Variant** name, set user attributes and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Arnold ROP` *from the tab menu.*

  ![tab_menu_arnold_rop](assets/houdini-04.webp)

  :::

- Ayon will create Arnold ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the selected format.

![publisher_ui_arnold_rop](assets/houdini-05.webp)

### Composite (Image Sequence)

Publish image sequence from Houdini `cop` networks.

Steps:

- Select your cop node
- Go **AYON -> Create**, select **Composite (Image Sequence)**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Composite (Image Sequence)` *from the tab menu.*

  ![tab_menu_composite_image_sequences](assets/houdini-06.webp)

  :::

- Ayon will create Composite ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your cop will be published to `exr` file.

<video controls width="100%" src={require('./assets/video-2.mp4').default}></video>

### Houdini Digital Asset

Publish Houdini Digital Asset for an easy interchange of data between Houdini instances or even other DCCs with Houdini Engine. HDAs can be used to publish most of Houdini nodes.

Steps:

- Go **AYON -> Create**, select **Houdini digital asset (hda)**, set **Variant** name and click `Create 》`.
- Ayon will create a HDA definition in **/obj** and move your selection inside it.
- After that, you can **AYON -> Publish** and after some validations your HDA will be published to `.hda` file.

<video controls width="100%" src={require('./assets/video-3.mp4').default}></video>

:::note

**Tips:**

- You can create HDAs in various Houdini contexts, such as SOPs, OBJs, LOPs, etc.
- When creating an HDA from a subnetwork, the connected inputs are preserved.
- If the subnetwork has spare parameters, they will be converted to type properties parameters when creating the HDA.
- Any spare parameters added after creating the HDA will remain in place after publishing.

:::

:::caution

**Keep in Mind:**

1. Any HDA created by Ayon, you are not supposed to change its definition otherwise it will break.
2. Having consistent data inside the HDA is tje artist responsibility as we don’t validate the contents.
3. Although publishing HDAs with spare parameters is allowed, loading them into your scene and updating them via [Scene Inventory](../../../../pipeline/scene-inventory.md) may lead to unexpected results, where the parameters appear in a different location than expected. This behavior is due to how Houdini handles the process.

:::

### Karma ROP

Publish Karma render from Houdini.

Steps:

- Select your candidate objects
- Go **AYON -> Create**, select **Karma ROP**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Karma ROP` *from the tab menu*

  ![tab_menu_karma_rop](assets/houdini-07.webp)

  :::

- Ayon will create Karma ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the selected format.

<video controls width="100%" src={require('./assets/video-4.mp4').default}></video>

### Mantra ROP

Publish Mantra render from Houdini.

Steps:

- Select your candidate objects
- Go **AYON -> Create**, select **Mantra ROP**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Mantra ROP` *from the tab menu.*

  ![tab_menu_mantra_rop](assets/houdini-08.webp)

  :::

- Ayon will create Mantra ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the selected format.

<video controls width="100%" src={require('./assets/video-5.mp4').default}></video>

### PointCache (Abc)

Publish Alembic point caches from Houdini.

Steps:

- Select your sop node or obj node
- Go **AYON -> Create**, select **PointCache (Abc)**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create PointCache (Abc)` *from the tab menu.*

  ![tab_menu_pointcache_alembic](assets/houdini-09.webp)

  :::

- Ayon will create Alembic ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the `.abc` file.

:::info

**Node Selection**  

When selecting an ObjNode, Ayon will try to get its sop output node with the minimum `Output Index` otherwise it will get the sop node with display flag.

:::

:::caution

About `path` attribute  

Adding a `path` attribute to alembic point caches is a mandatory which achieves better compatibility with other DCCs. How you handle `path` attribute is up to you. Ayon does not enforce specific values, it only checks for `path` presence and suggests a default `path` value if it is missing.

:::

<video controls width="100%" src={require('./assets/video-6.mp4').default}></video>

### PointCache (Bgeo)

Publish Bgeo point caches from Houdini.

Steps:

- Select your sop node
- Go **AYON -> Create**, select **PointCache (Bgeo)**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create PointCache (Bgeo)` *from the tab menu.*

  ![tab_menu_pointcache_bgeo](assets/houdini-10.webp)

  :::

- Ayon will create Geometry ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the selected bgeo format.

![publish_pointcache_bgeo](assets/houdini-11.webp)

### Redshift Proxy

Publish Bgeo point caches from Houdini.

Steps:

- Select your sop node
- Go **AYON -> Create**, select **Redshift Proxy**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Redshift Proxy` *from the tab menu.*

  ![tab_menu_redshift_proxy_rop](assets/houdini-12.webp)

  :::

- Ayon will create Redshift Proxy ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the `.rs` file.

### Redshift ROP

Publish Redshift render from Houdini.

Steps:

- Select your candidate objects
- Go **AYON -> Create**, select **Redshift ROP**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Redshift ROP` *from the tab menu.*

  ![tab_menu_redshift_rop](assets/houdini-13.webp)

  :::

- Ayon will create Redshift ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the selected format.

### Review

Publish Reviews from Houdini.

Steps:

- Select your candidate objects
- Go **AYON -> Create**, select **Review**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Review` *from the tab menu.*

  ![tab_menu_review_rop](assets/houdini-14.webp)

  :::

- Ayon will create OpenGl ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the selected format.

:::info

**Notes**:  

**ColorManagement:** Specifying a value for `OCIO Colorspace` parameter is a mandatory if OCIO is enabled. Ayon doesn't enforce specific values, it only validates the value is an existent colorspace otherwise it suggests using default colorspace.

**Convert to video and add burnins:** Ayon will do them automatically on publishing if they are enabled in studio settings.

:::

<video controls width="100%" src={require('./assets/video-7.mp4').default}></video>

### Static Mesh (FBX)

Publish Static Meshes from Houdini.

Steps:

- Select your sop node or obj node or obj subnetwork.
- Go **AYON -> Create**, select **Static Mesh**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create Static Mesh (FBX)` *from the tab menu.*

  ![tab_menu_filmbox_fbx](assets/houdini-15.webp)

  :::

- Ayon will create Flimbox FBX ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your mesh will be published to a `.fbx` file.

<video controls width="100%" src={require('./assets/video-8.mp4').default}></video>

:::info

**Node Name and product name**

| By default, the name will be something like this `staticMeshMain` | staticmesh-name-default |
| --- | --- |
| If your admin used unreal static mesh namings, you'll find names be something like this `S_assetNameMain` | staticmesh-name-unreal |

:::

### USD

Publish Solaris Stage as USD file.

:::note

AYON Creator supports creating various USD products:

▪ `USD`

▪ `USD Assembly`

▪ `USD Groom`  
▪ `USD Look`  
▪ `USD Model`

Essentially, they function like `USD`, but their publish attributes (`Target Product` and `Department layer`) are preconfigured based on admin settings. Their product type is also correctly set to match the product.

:::

:::info

Please refer to Houdini USD contribution workflow guide for more information about setting up your scene.

:::

**Steps:**

- Select your **lop** node
- Go **AYON -> Create**, select your the **USD** product you want to publish, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select the creator from the tab menu.*

  ![USD](assets/houdini-16.webp)

  :::

- Ayon will create USD ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your Solaris Stage will be published to a `.usd` file.

### USD Render

Publish USD Render.

**Steps:**

- Select your **lop** node
- Go **AYON -> Create**, select **USD render (experimental)**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create USD Render` *from the tab menu.*

  ![USD Render](assets/houdini-17.webp)

  :::

- Ayon will create USD ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to a `.usd` file.

### VDB Cache

Publish VDB caches from Houdini.

**Steps**:

- Select your sop node or obj node
- Go **AYON -> Create**, select **VDB Cache**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create VDB Cache` *from the tab menu.*

  ![tab_menu_vdb_geometry_rop](assets/houdini-18.webp)

  :::

- Ayon will create Geometry ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your vdb cache will be published to a `.vdb` file.

:::info

**Node Selection**  

When selecting an ObjNode, Ayon will try to get its sop output node with the minimum `Output Index` otherwise it will get the sop node with display flag.

:::

:::caution

**VDB and Volumes**  

VDB publishing uses Houdini Geometry Rop Node which doesn't export volumes. Therefore, you should always convert any volumes to VDB.

:::

<video controls width="100%" src={require('./assets/video-9.mp4').default}></video>

### VRay ROP

Publish VRay render from Houdini.

**Steps:**

- Select your camera
- Go **AYON -> Create**, select **VRay ROP**, toggle **Use selection**, set **Variant** name and click `Create 》`.

  :::note

  *Alternatively, you can just select* `Create VRay ROP` *from the tab menu.*

  ![tab_menu_vray_rop](assets/houdini-19.webp)

  :::

- Ayon will create VRay ROP in **/out** with path and frame range already set.
- After that, you can **AYON -> Publish** and after some validations your render will be published to the selected format.

![publisher_ui_vray_rop](assets/houdini-20.webp)

## Deadline submission and publishing

:::caution

Using the Deadline ROP node to submit Houdini scenes to Deadline is effective. **However, it won't submit AYON publish jobs.**

If you prefer using Deadline ROP, consider alternative options for manual publishing, such as the Standalone Tray Publisher.

:::

Currently, The `Publisher Tool` is used to submit and publish your cache or render from deadline.

On instance creation, *and also you can change it in* `Publish` *tab,* you can specify render target.

![Deadline submission and publishing](assets/houdini-21.webp)

### Available Render Targets

- **Local Machine rendering:** Renders the ROP node and performs the publish locally.

  :::info

  The user must wait for both rendering and publishing to complete before the process finishes.

  :::

- **Use existing frames (local):** Skips the ROP node rendering and proceeds directly to publishing.

  :::caution

  This target expects the rendered frames to already exist on disk.

  :::

- **Farm Rendering:** Submits the rendering process to Deadline along with a dependent publish job.

  ![Houdini Render Publish No Split](assets/houdini-22.webp)
- **Farm Rendering - Split export & render jobs:** Splits the process into two separate Deadline jobs: one for exporting the scene cache (e.g., `.ifd` or `.ass`) and another for the final render. A publish job is submitted to follow completion.

  ![Houdini Render Publish Split](assets/houdini-23.webp)
- **Local Export & Farm Rendering:** Exports the cache locally during the publish process, then submits the render and publish jobs to the farm.

### Deadline Job Info

![Deadline Job Info](assets/houdini-24.webp)

1. You can specify various exposed Deadline job info in the publisher. These are made available by admins in the Deadline addon settings.
2. Additional job info for the export job, they are only available when `Farm Rendering - Split export & render jobs` is selected.

## Load published products

Loading is done by `load...` to load products from the current project or library projects.

:::caution

`library…` is deprecated.  
currently, it does the same thing as `load…` .

:::

![Load published products](assets/houdini-25.webp)

Loaded stuff is by default wrapped in subnetwork node called `AYON_CONTAINER` , *formerly* `AVALON_CONTAINERS`. Artist can move nodes inside `AYON_CONTAINER` out without losing management ability. For more info, Go to [Loader](../../../../pipeline/loader.md) .

<video controls width="100%" src={require('./assets/video-10.mp4').default}></video>

:::info

**Loading HDA**  

When you load hda, it will install its type in your hip file and add published version as its definition file. When you switch version via Scene Manager, it will add its definition and set it as preferred.

:::

:::info

**Push to library project**  

You can use the `loader` to push a product to a library project.

![push_to_library_project](assets/houdini-26.webp)

:::

## Manage Loaded products

Use Inventory menu button to manage loaded products.

Key features:

1. Set Version
2. Switch Asset
3. Inventory Actions

For more info, Go to [Scene Inventory](../../../../pipeline/scene-inventory.md)

![Inventory_manage_products](assets/houdini-27.webp)

## FAQ

### How does Ayon name ROP nodes ? and is it safe to rename them ?

Nodes are named after their `product` names by default. It's safe to change the node name but it's not safe to change the `product` name (found in `Extra` attributes) without referring to your pipeline admin.

![How does Ayon name ROP nodes ? and is it safe to rename them ?](assets/houdini-28.webp)

:::note

The default product naming profile consists of product type and variant name For example if you are creating a `camera` publish and set the variant to name `Main` Then Ayon will create a rop node with the name `cameraMain`.

![faq_product_name](assets/houdini-29.webp)

*Admins can configure product naming profiles.*

:::

### Does Ayon work with vanilla Houdini ROPs and Deadline nodes ?

This feature is in progress.   
More info, See [Houdini pipeline](../../../../addons/3d-applications/houdini/pipeline.md).

## Learn more

- [Houdini addon](../../../../addons/3d-applications/houdini/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../addons/3d-applications/houdini/pipeline.md): the menus, products, loaders and publish checks.
