---
title: "Flame editorial walkthrough"
sidebar_label: "Editorial walkthrough"
description: "Flame editorial walkthrough in AYON, for artists: What This Walkthrough Covers, AYON Flame Editorial Walkthrough, Admin Notes, Frequently Asked Questions (FAQ)."
icon: flame
help_article: 4734449
---

# Flame editorial walkthrough

## What This Walkthrough Covers

From a master edit with retimes and effects, ingest multiple clips (plate, review, audio) into respective shots in your AYON project

- Publishing multiple plates, review, and audio resources from a Sequence timeline following your studio's presets.
- Creating new Shot folders dynamically within the AYON project hierarchy.
- Review & Verification: Loading published media back into Flame for validation.

## AYON Flame Editorial Walkthrough

### Launch Flame from AYON

![Launch Flame from AYON](assets/editorial-walkthrough-01.webp)

1. Open the **AYON Launcher**.
2. Navigate to your project, select your folder, and choose your **Edit** task.
3. In the applications panel, select and launch **Flame**.

### Explore the AYON Integration in Flame

![Explore the AYON Integration in Flame](assets/editorial-walkthrough-02.webp)

![Explore the AYON Integration in Flame](assets/editorial-walkthrough-03.webp)

The AYON menu is available in several locations within Flame. Available tools adapt dynamically based on where you open the menu:

- **Main Flame Menu:** Located in the bottom-right corner. Offers the **Loader** tool, allowing you to bring published products into Flame when you aren't starting from a selected timeline clip or Batch item.
- **Timeline Context:** Right-click selected timeline clips to access the **Create Publishable Clip** tool.
- **Media Panel Context:** Right-click **Reel Clips** to access media-specific tools.
- **Batch Context:** Open AYON dedicated toolset for Batchgroup.

### Prepare Sequence & Create Publishable Clips

![Prepare Sequence & Create Publishable Clips](assets/editorial-walkthrough-04.webp)

In this example, we are using a sequence with two tracks: a primary plate track and a second track containing supporting media.

1. **Cut & Rename:** Slice your main track into individual shot segments.
2. **Assign Shot Names:** Rename the timeline clips to match your target shot names (e.g., `0010`, `0020`, `0030`). These names will be used as the **Shot Names** in your AYON project hierarchy.
3. **Open Creator:** Select all target clips → Right-click → **AYON → Create...** → Select **Create Publishable Clip**.
4. **Configure Options:**

   - **Start Frame:** Define the start frame for all published clips (e.g., `1001`).
   - **Handles (Start/End):** Set required handle lengths (e.g., `8` frames).
   - **Enable Handles:** Includes adjacent head/tail frames extending beyond clip cut points.
   - **Vertical Sync:** Enable this if you want to include supportive tracks above the main edit. It uses the frame ranges of the primary track as anchor points and aligns all vertical timeline tracks across that range.
5. **Create Instances:** Click **Create**. AYON generates publish items (known as **publish instances**) and populates them in the Publisher.

:::note

**Spotting AYON Publish Items in Flame**

Inspect your clip comments in Flame. You will see AYON-generated metadata tags, which the Publisher uses to identify valid publish instances.

![Prepare Sequence & Create Publishable Clips](assets/editorial-walkthrough-05.webp)

:::

### Add Custom Overrides (Optional)

![Add Custom Overrides (Optional)](assets/editorial-walkthrough-06.webp)

To override specific publish attributes for a clip (such as forcing custom resolution dimensions):

1. Right-click a clip.
2. Add a formatted comment, for example:

   ```
   width=1920;height=1080;
   ```
3. AYON will parse these key-value pairs during publish collection.

:::caution

*Check with your pipeline administrator to confirm which attributes are permitted for comment overrides in your studio's presets as it’s configurable in the addon settings as mentioned in* [*Admin Notes*](#admin-notes)*.*

:::

### Publish

![Publish](assets/editorial-walkthrough-07.webp)

1. Right-click marked timeline clips and select **AYON → Publish...**.
2. Review the generated Shot and product instances inside the Publisher UI.
3. Verify that all expected instances are enabled.
4. Click **Publish**.

Depending on your studio's project configuration, publishing will generate:

- **Shot Folders** (created automatically on the server)
- **Plate Products**
- **Audio Products**
- **Review Products**
- **Workfile Products**

:::note

AYON validates instances, extracts resources according to your Flame export presets, and registers resulting products and versions on the AYON server.

:::

### Verify the Output (Proofing)

You can verify published output through both the AYON web interface and Flame:

#### Via AYON Web Server

![Via AYON Web Server](assets/editorial-walkthrough-08.webp)

1. Open the **AYON Web UI**.
2. Navigate to the **Overview** tab to confirm new shot folders and tasks have been created in the project tree.
3. Navigate to the **Products** tab to verify generated plates and reviewables.

#### Inside Flame

![Inside Flame](assets/editorial-walkthrough-09.webp)

1. Go to **AYON → Load...**.
2. Locate and select your newly published shots.
3. Flame will import the published files directly into a dedicated **AYON Reels** folder for quick verification.

## Admin Notes

The Flame artist workflow works out-of-the-box with default AYON Server configurations. However, you can customize key behaviors in the **Flame Addon Settings**:

- **Application Paths (**`ayon+settings://applications/applications/flame`**):** Enable/disable Flame versions and configure executable paths.
- **Color Management & Project Policy (**`ayon+settings://flame/imageio/project`**):** Enable ImageIO and define project color policies.
- **Profile Mapping (**`ayon+settings://flame/imageio/profilesMapping/inputs`**):** Map input profiles to target project color spaces.
- **Comment Attribute Overrides (**`ayon+settings://flame/publish/CollectShot/xml_preset_attrs_from_comments`**):** Enable XML preset parsing from clip comments.
- **Add Tasks (**`ayon+settings://flame/publish/CollectShot/add_tasks`**):** Automatically attach default tasks when generating shots during editorial publishing.
- **Resource Extraction (**`ayon+settings://flame/publish/ExtractProductResources`**):** Define plate export presets.

:::info

**Wiretap & Storage Configuration:**

AYON requires specific environment variables configured under `ayon+settings://applications/applications/flame`. The default setup assumes a local Wiretap server and default storage volume. If using custom setups, update `FLAME_WIRETAP_HOSTNAME` and `FLAME_WIRETAP_VOLUME` accordingly.

:::

## Frequently Asked Questions (FAQ)

### What is a "Publish Instance"?

A **Publish Instance** is a publishable item created inside your scene using the Creator tool. Each instance defines a single product (such as a plate, camera, or EXR sequence) queued for validation and publication to AYON.

### Do Flame clip names always become AYON Shot names?

Not necessarily. Clip names can drive shot naming, but final names depend on your configured **Use Shot Name**, clip-renaming rules, and hierarchy template settings. Always review generated instance names in the Creator before publishing.

### Will publishing always create new tasks and shot folders?

No. Tasks are created only if configured under **Add Tasks** in Flame addon settings. Furthermore, editorial publishing skips creating shots or tasks that already exist on the AYON server.

### Where does loaded media appear in Flame?

AYON loads media into Flame's Media Panel as Reel or Batch clips using OpenClip conversion. The exact destination group and reel names depend on your studio's loader settings.

## Learn more

- [Flame addon](../../../../addons/compositing-editorial-applications/flame/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../addons/compositing-editorial-applications/flame/pipeline.md): the menus, products, loaders and publish checks.
