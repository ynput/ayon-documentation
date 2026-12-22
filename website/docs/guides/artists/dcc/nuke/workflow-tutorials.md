---
title: "Nuke workflow tutorials"
sidebar_label: "Workflow tutorials"
description: "Nuke workflow tutorials in AYON, for artists: Launcher Default Mode, Workfile Naming, Nuke Color Management with AYON, How to Use Templated Workfile Builder."
icon: nuke
help_article: 4097838
---

# Nuke workflow tutorials

## Launcher Default Mode

AYON [Launcher](../../../../pipeline/tray-and-launcher-window.md) supports two mode:

1. open the last version
2. create a file on startup

Setting Locaiton:

- ***Studio Settings* → Studio settings → [select Core] → Tools → Workfiles → Open last workfile on launch**

  - `ayon+settings://core/tools/Workfiles/last_workfile_on_startup`
- ***Projects Settings* → [select project] → [select Core] → Tools → Workfiles → Open last workfile on launch**

  - `ayon+settings://core/tools/Workfiles/last_workfile_on_startup?project={project_name}`

## Workfile Naming

When users open [Workfiles](../../../../pipeline/workfiles.md) tool, they will find the tool set a default workfile name.

This default workfile name can be confiugre in [Anatomy](../../../../ayon/web-ui/project/anatomy.md):

- ***Projects Settings* → [select project] → Anatomy Tab → Templates → Work → default**
- Update the default anatomy preset so that when creating a new project, it gets the expected template

  - ***Studio Settings* → Anatomy presets Tab → Templates → Work → default**

## Nuke Color Management with AYON

**Nuke Color Settings in** [**Color Management (imageio)**](../../../../addons/compositing-editorial-applications/nuke/settings.md) **addon setting:**

- ***Studio Settings* → Studio settings → [select Nuke] → Color Management (imageio)**
- ***Projects Settings* → [select project] → [select Nuke] → Color Management (imageio)**

<Embed src="https://www.youtube-nocookie.com/embed/NKjQHkuwkSM" title="Video: Nuke Color Management with AYON" height="420px" />

## How to Use Templated Workfile Builder

The `Templated Workfile Builder` initializes Nuke with a Node Graph from a pre-made workfile template. This tool is useful if you want your artists to start working on a task using a template.

To make this work:

1. Create a workfile template.
2. Add that template to your Nuke settings.

### Create Workfile Template

When building a workfile, you'll usually start from an empty scene. You can do this by launching Nuke with the `skip opening last file` option enabled in the launcher.

### What is a Placeholder

A placeholder is a key component in workfile templates, used to define products to publish or to load published products. A placeholder node is replaced when the `Templated Workfile Builder` tool builds a workfile.

There are two main types of placeholders:

- **Create**: This is replaced by a publish instance. It works the same way as if a user opened the publisher tool and created a product.
- **Load**: This is used for loading products.

**Create**

![What is a Placeholder](assets/workflow-tutorials-01.webp)

**Load**

![What is a Placeholder](assets/workflow-tutorials-02.webp)

### Create a Place Holder

Here's a step by step guide to create place Holders.

From AYON menu, select `Template Builder > Create Place Holder`.

![Create a Place Holder](assets/workflow-tutorials-03.webp)

The `Placeholder Manager` window will appear to configure the placeholder.

![Create a Place Holder](assets/workflow-tutorials-04.webp)

A red node called `PLACEHOLDER` will be created. It will be replaced when building the workfile template.

![Create a Place Holder](assets/workflow-tutorials-05.webp)

You can connect the placeholder node in a node graph, and the replacement will be done in place.

![Create a Place Holder](assets/workflow-tutorials-06.webp)

:::info

Any published instance that replaces the placeholder must have unique input and output nodes, unless it's imported as a single node.

:::

![Create a Place Holder](assets/workflow-tutorials-07.webp)

### Update Place Holder

From the AYON menu, select `Template Builder > Update Place Holder`.

This opens the Placeholder Manager window, allowing you to modify the information in the extra attributes of the selected placeholder.

![Update Place Holder](assets/workflow-tutorials-08.webp)

### Build Current Workfile

From the AYON menu, select `Build Workfile`.

This action builds the current workfile, replacing all placeholders with the corresponding Nuke nodes.

![Build Current Workfile](assets/workflow-tutorials-09.webp)

### Build Workfile from template

From the AYON menu, select `Template Builder > Build Workfile from Template`.

This tool imports the template and replaces existing placeholders with the corresponding published objects, which may also contain placeholders. If no published items match the given description, the placeholder will remain in the node graph.

![Build Workfile from template](assets/workflow-tutorials-10.webp)

:::note

**Example Output**

- Replace the `PLACEHOLDER` node in the template with the published instance that matches the information provided in the extra attributes of the placeholder.

:::

:::info

If the instance replacing Placeholder **A** contains another placeholder **B** that points to multiple published elements, all nodes imported with **A**, except **B**, will be duplicated for each element replacing **B**.

:::

![Build Workfile from template](assets/workflow-tutorials-11.webp)

### Open Template

From the AYON menu, select `Template Builder > Open Template`.

Use this to open the workfile template that matches the current AYON context.

![Open Template](assets/workflow-tutorials-12.webp)

### Add a Template to Settings

Once you have a template workfile, you can add it to your settings. This is typically done by adding a profile in the [Templated Workfile Builder](../../../../addons/compositing-editorial-applications/nuke/settings.md) setting.

![Add a Template to Settings](assets/workflow-tutorials-13.webp)

## Learn more

- [Nuke addon](../../../../addons/compositing-editorial-applications/nuke/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../addons/compositing-editorial-applications/nuke/pipeline.md): the menus, products, loaders and publish checks.
