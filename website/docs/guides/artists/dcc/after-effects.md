---
title: "Working with After Effects"
sidebar_label: "After Effects"
description: "Working with After Effects in AYON, for artists: AE Extension Installation, Implemented functionality, Launch AE, Publish, Load, Manage, Support help."
icon: after-effects
help_article: 9429657
---

# Working with After Effects

## AE Extension Installation

:::note

Once your admin has activated `After Effects` in the production bundle, you need to run the AYON launcher at least once. This allows the launcher to download the addon to the correct location on your computer. After that, you can continue with the installation instructions for the After Effects extension.

:::

### Automated Installation

This could be handled by `auto_install` set up by your TD / Admin already. Please check with them, or if you are feeling adventurous just try to open the application via AYON directly.

If you see there AYON Menu or you find AYON option in `Windows > Extensions`, you are in luck and extension is installed. No need to install it manually and you can skip next section.

### Manual Installation

#### Windows

1. Use your favorite app to install extensions. We recommend using [Anastasiy's Extension Manager](https://install.anastasiy.com/).
2. Locate and install the `extension.zxp` file. You can find it in the `AppData` folder, typically at `c:\Users\YOUR_USER\AppData\Local\Ynput\AYON\addons\aftereffects_X.X.X\ayon_aftereffects\api\extension.zxp`.

:::note

**Windows:**  
You can quickly navigate to the local app data using the environment variable shortcut: `%LOCALAPPDATA%`. For example, using `%LOCALAPPDATA%\Ynput\AYON\addons` as path to see your installed addons.

:::

#### Linux

1. Use your favorite app to install extensions.
2. Locate and install the `extension.zxp` file. You can find it in the user data folder, typically at `~/.local/share/Ynput/AYON/addons/aftereffects_X.X.X/ayon_aftereffects/api/extension.zxp`.

#### MacOS

1. Use your favorite app to install extensions. We recommend using [Anastasiy's Extension Manager](https://install.anastasiy.com/).
2. Locate and install the `extension.zxp` file. You can find it in the `Application Support` folder, typically at `~/Library/Application Support/Ynput/AYON/addons/aftereffects_X.X.X/ayon_aftereffects/api/extension.zxp`.

## Implemented functionality

AfterEffects implementation currently allows you to import and add various media to composition (image plates, renders, audio files, video files etc.) and send prepared composition for rendering to Deadline or render locally.

## Launch AE

:::caution

AYON only works with one instance of After Effects open at a time.   
Having multiple instances running at the same time may lead to unexpected behavior.

:::

When you launch AfterEffects via AYON [Launcher](../../../pipeline/tray-and-launcher-window.md) you will be met with the Workfiles app. If don't have any previous workfiles, you can just close this window.

![Launch AE](assets/after-effects/after-effects-01.webp)

Workfiles tools takes care of saving your .AEP files in the correct location and under a correct name. You should use it instead of standard file saving dialog.

:::note

On newer MacOS you need to:

- go to `Applications/Adobe AfterEffects XXXX`
- right clicking on the `Adobe AfterEffects XXXX.app`
- then `Get Info`, check `Open using Rosetta`

:::

## AYON Tools

Once the AE extenstion is properly installed. You can show AYON tools extension panel by going to `Windows > Extensions > AYON`

![AYON Tools](assets/after-effects/after-effects-02.webp)

- **AYON Global Tools**

  - [Workfiles](../../../pipeline/workfiles.md)
  - [Publisher](../../../pipeline/publisher.md)
  - [Loader](../../../pipeline/loader.md)
  - [Scene Inventory](../../../pipeline/scene-inventory.md)
- **AYON AE Specific Tools**

  - **Set Resolution:** Set width and height to composition according to AYON folder path attributes.
  - **Set Frame Range:** Set start and end frame in workarea according to AYON folder path attributes. Handles are incorporated (not inclusive). It is expected that composition(s) is selected first before pushing this button!
  - **Apply All Settings:** Triggered **Set Resolution** and **Set Frame Range** at same time.
  - Create placeholder: create a placeholder for preparing a workfile template.
  - Update placeholder: Update existing placeholder.
  - Build Workfile from template: Build workfile from the template specified in the addon settings.
- **Pipeline Tools**

  - [Experimental tools](../../../pipeline/experimental-tools.md)

## Publish

When you are ready to share some work, you will need to publish it. This is done by opening the `Publisher` through the `Publish...` button.

There is always instance for workfile created automatically (see 'workfileCompositing' item in `Products to publish` column.) This allows to publish (and therefore backup) workfile which is used to produce another publishable elements (as `image` and `review` items).

Main publishable item in AfterEffects will be of `render` product type. Result of this item (instance) is picture sequence that could be a final delivery product or loaded and used in another DCCs.

First select existing composition and then press `Create >>>` in middle column of `Publisher`.

After this process you should have something like this:

![Highlights](assets/after-effects/after-effects-03.webp)

Name of publishable instance (eg. product name) could be configured with a template in `ayon+settings://core/tools/creator/product_name_profiles`. (This must be configured by admin who has access to AYON Settings.)

Trash icon under the list of instances allows to delete any selected `render` instance.

Workfile instance will be automatically recreated though. If you do not want to publish it, use pill toggle on the instance item.

If you would like to modify publishable instance, click on `Publish` tab at the top. This would allow you to change name of publishable instances, disable them from publishing, change their task etc.

Publisher allows publishing into different context, just click on any instance, update `Variant`, `Asset` or `Task` in the form in the middle and don't forget to click on the 'Confirm' button.

### RenderQueue

AE's Render Queue is required for publishing locally or on a farm. Artist needs to configure expected result format (extension, resolution) in the Render Queue in an Output module. Currently its expected to have only single render item per composition in the Render Queue.

AE might throw some warning windows during publishing locally, so please pay attention to them in a case publishing seems to be stuck in a `Extract Local Render`.

### Repair Validation Issues

If you would like to run validation rules set by your Studio, click on funnel icon at the bottom right. This will run through all enabled instances, you could see more information after clicking on `Details` tab.

If there is some issue in validator phase, you will receive something like this:

![Validation error](assets/after-effects/after-effects-04.webp)

All validators will give some description about what the issue is. You can inspect this by clicking on items in the left column.

If there is an option of automatic repair, there will be `Repair` button on the right. In other case you need to fix the issue manually. (By deleting and recreating instance, changing workfile setting etc.)

### Render instance options

There are currently 2 options of `render` item:

- Render of farm - allows offload rendering and publishing to Deadline - requires Deadline module being enabled
- Validate Scene Settings - enables validation plugin which controls setting in DB (or asset control system like Ftrak) and scene itself

![Configuration of render instance](assets/after-effects/after-effects-05.webp)

### Buttons on the bottom right are for

- `Refresh publishing` - set publishing process to starting position - useful if previous publish failed, or you changed configuration of a publish
- `Stop/pause publishing` - if you would like to pause publishing process at any time
- `Validate` - if you would like to run only collecting and validating phases (nothing will be published yet)
- `Publish` - standard way how to kick off full publishing process

## Load

When you want to load existing published work, you can use the `Loader` tool. You can reach it in the extension's panel.

![Loader](assets/after-effects/after-effects-06.webp)

The supported product types for loading into AfterEffects are:

- `image`
- `plate`
- `render`
- `prerender`
- `review`
- `audio`
- `background` `(set of images sorted in predefined order)`

To load an item, right-click on the product you want and choose a representation you want to load:

![Loader](assets/after-effects/after-effects-07.webp)

## Manage

Now that we have some content loaded, you can manage which version is loaded. This is done through the `Scene Manager`. You can reach it through the extension's `Manage` button.

:::note

Loaded images have to stay as smart layers in order to be updated. If you rasterize the layer, you can no longer update it to a different version using AYON tools.

:::

![Loader](assets/after-effects/after-effects-08.webp)

You can switch to a previous version of the image or update to the latest.

![Loader](assets/after-effects/after-effects-09.webp)![Loader](assets/after-effects/after-effects-10.webp)

## Support help

If you would like to ask for help admin or support, you could use any of the three options on the `Note` button on bottom left:

- `Go to details` - switches into a more detailed list of published instances and plugins.
- `Copy report` - stash full publishing log to a clipboard
- `Export report` - save log into a file for sending it via mail or any communication tool

If you are able to fix the workfile yourself, use the first button on the right to set the UI to initial state before publish. (Click the `Publish` button to start again.)

## Legacy instances

The publishing process is backward compatible: if you have a workfile with instances created in the previous publishing approach, they will be translated automatically and could be used right away.

If you hit on unexpected behaviour with old instances, contact support first, then you could try to delete and recreate instances from scratch. Nuclear option is to purge workfile metadata in `Window > Metadata > Basic > Label`. This is only for most determined daredevils though!

## Workfile Builder

Prepare workfile template with placeholders for loaded items and publishable items. This allow to build template with layers for guides, any text layers and layer for image content which get dynamically populated when template is used an populated by an artist.

### Placeholders

Load or Create placeholders could be used to provide dynamic content or preparation steps for publish.

#### Load Placeholder

This one provide way how to load particular representation for particular product for particular asset for particular task. Eg. Whenever artist start `animation` task they want to load `png` representation of `imageMain` product of current context's asset.

![Load placeholder](assets/after-effects/after-effects-11.webp)

#### Create Placeholder

This allows to create new composition and when populated it will be enhanced with metadata for publish instance which will be created.

![Create placeholder](assets/after-effects/after-effects-12.webp)

#### Example

This is how it looks when `Load placeholder` was used to create `LOADERPLACEHOLDER` item which is added as a layer into `CREATEPLACEHOLDER` composition created by `Create placeholder`.

Load placeholder was configured to load `image` product type, product with name `imageMain` and `png` representation.

![Prepared template](assets/after-effects/after-effects-13.webp)

Any additional layers could be added into composition, when `Build Workfile from template` will be used by an artist, load placeholders will be replace by loaded item(s).

Same prepared template could be used for any asset, in each case correct asset according to context will be used automatically.

![Prepared template](assets/after-effects/after-effects-14.webp)

## Learn more

- [After Effects addon](../../../addons/compositing-editorial-applications/after-effects/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../addons/compositing-editorial-applications/after-effects/pipeline.md): the menus, products, loaders and publish checks.
