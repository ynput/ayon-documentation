---
title: Review a delivery in Batch Ingest
description: "Prepare a delivery in Tray Publisher, match shots to an edit, check CSV columns and add products in batches."
---

# Review a delivery in Batch Ingest

:::note Availability
This guide previews the Batch Ingest workflow in development. For the released workflow, see the [BatchIngest addon](../addons/pipeline-features/batch-ingest/index.md).
:::

In **Tray Publisher**, choose **Batch Ingest** and select the preset for your delivery. The preset tells AYON which files belong together. For example, a plate sequence and its review movie can be two representations of the same shot product.

## Bring in the delivery

- **Media only.** Drop folders or individual files into **Media source folders or files** and open the creator. Expand a product to see which files it will publish. Dropping another batch of media onto the table replaces the current rows, so add the products you want to keep first.
- **Media with a cut.** Drop an EDL, Final Cut XML, AAF or OTIO timeline alongside the media. You can also drop just the timeline onto the open table to match the current rows. Batch Ingest looks for matching clip, reel or media names. Hover over the match count to see what it missed.
- **CSV delivery.** Choose a preset with **CSV input** enabled. Drop the CSV or TSV and, if needed, the folders containing its media. Those folders are searched for files named by the rows. Extra media in them stays out of the batch.

If the CSV is missing a required header or file path column, the mapping dialog opens. To map an optional header, click **Map CSV columns** in the toolbar. Use **Fills** to assign each column. In the example below, set **Filename** to **File path**, then map any other required columns. Check the first-row values before clicking **Read the CSV again**. Select **Remember for CSV files with these columns (this computer)** to reuse the mapping with this preset.

![Column mapping shows a sample plate filename and a disabled Read the CSV again button until File path is mapped.](assets/batch-ingest/map-columns.webp)

## Check the shots and representations

Read the product row first to check its destination folder, task and version. Expand it and read the same columns again for the representation's file, frames and review toggle. Hover over a shortened file path to see it in full. **Name** stays visible when you scroll sideways. Right-click a column heading to choose the columns you need for this preset.

![Two selected product rows with their file rows expanded. The Attributes panel shows a mixed frame end and an empty required lens field.](assets/batch-ingest/product-table.webp)

Select products at the same level to edit them together in **Attributes**. A field showing **Multiple values** differs across the selection. Typing one value applies it to every selected row. A red icon on an enabled row gives the reason it cannot be added when you hover over it.

- **Timing.** For an EDL, choose the **EDL frame rate** that the editor used. Check the **Clip** column against the cut. Its range is the record position, including the last frame. When the same media appears more than once, double-click the cell to choose a use, or right-click and choose **Split per timeline clip**. Check the destination shot for each resulting row. Each publishes the whole source file.
- **Color.** Select the representation and open **Attributes**. Leave **Mode** on **From preset** to use the configured color, or pick **Colorspace** or **Display and view**. In the example below the selected movie uses the sRGB display and Un-tone-mapped view.
- **Versions.** Check **Status** before adding. To request the next version, clear the explicit version. If the preset allows updating an existing version from CSV, **Add the representations** keeps its other representations. **Replace the version** removes representations omitted from the delivery. Check the complete file list before using replacement.

![Representation color controls showing Display and view mode, the sRGB display and the Un-tone-mapped view.](assets/batch-ingest/color-panel.webp)

## Add one batch, then publish

1. Enable the products and representations you want. Click **Add to Publisher**. Check the confirmation for folders, tasks or folder attributes that will change on publish.
2. The added products disappear from Batch Ingest. Switch to Tray Publisher to inspect their instances while the ingest window stays open. Return to Batch Ingest for the next batch.
3. If the delivery or preset changes while you work, use the refresh button at the start of the toolbar. It rereads the sources and settings. Check the resulting destinations and any **Edits not kept** message before continuing.
4. Choose **Add and Close** for the last batch. In Tray Publisher, validate the instances and click **Publish**. If the preset assigns version lists, the matching published versions appear together in the list for that source.
