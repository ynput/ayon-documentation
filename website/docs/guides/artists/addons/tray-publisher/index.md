---
title: "Publishing without an application"
sidebar_label: "Tray Publisher"
description: "How to publish files with the AYON Tray Publisher: plates, references, textures and other files that don't come from a scene."
icon: ayon
help_article: 5385780
guide_for: traypublisher
---

# Publishing without an application

Plates arrive on a drive, a freelancer sends a model, you find the perfect reference. None of it comes from a scene, but it still belongs in the project. That's what the Tray Publisher is for.

## Quick Start

Click the AYON icon in the tray and open **Publisher**. Choose your project.

On the left, choose the shot or asset the file belongs to, and a task. Then choose what kind of thing it is: a **Plate**, an **Image**, a **Model**. Give it a variant, such as `Main`.

**Drop your file** in the middle. If it's an image sequence, select all its frames and drop them together. AYON makes one entry of them.

Click **Create**, then **Publish**. The file is copied into the project with the right name, and everyone can load it. It's now a **product**, and if you publish a newer file with the same name, it becomes the next version.

![Publishing a file](../assets/tray-publisher/tray-publisher-02.webp)

:::tip Does AYON need a specific way of doing things?

No, and that's also the risk. The Tray Publisher **doesn't look inside your files**. It can't tell you that the model has no UVs or that the plate has the wrong frame rate, so check them before you publish.

:::

## Walkthroughs

<Cards>
<Card icon="draft" title="Publish files" href="/docs/guides/artists/addons/tray-publisher/publish-files">Pick the right type, add a preview, and handle textures, UDIMs and LUTs.</Card>
<Card icon="content_cut" title="Shots from an edit" href="/docs/guides/artists/addons/tray-publisher/shots-from-an-edit">Turn an EDL and a movie into shots with their plates.</Card>
<Card icon="table_view" title="Many files from a spreadsheet" href="/docs/guides/artists/addons/tray-publisher/many-files-from-a-spreadsheet">Publish a whole delivery with a CSV that says where everything goes.</Card>
<Card icon="inventory_2" title="A folder of files" href="/docs/guides/artists/addons/batch-ingest">Let AYON sort a vendor delivery by its file names.</Card>
</Cards>

## Learn more

- [Tray Publisher addon](../../../../reference/addons/traypublisher/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/traypublisher/pipeline.md): every creator and publish check.
