---
title: "First workflows in the Workflow Editor"
sidebar_label: "Workflow"
description: "How to build your first workflows in the AYON Workflow Editor: a Hello World graph, then rendering a Blender file locally and on the farm, with a reference of the editor's interface, shortcuts and nodes."
icon: workflow
help_article: 8963758
---

# First workflows in the Workflow Editor

## Overview

Workflows are visual graphs for tasks and automations without writing code.

![Overview](assets/workflow/workflow-01.webp)

This guide walks you through your first workflow graph and includes a reference for the graph editor.

## Quick Start

We will introduce three workflow graphs as quick start examples:

- [Hello World](#hello-world)
- [Render a blender file](#render-a-blender-file)
- [Render a blender file on farm](#render-a-blender-file-on-farm)

### Hello World!

> Download Example

[File: hello_world.json](./assets/workflow/hello_world.json)

- First start AYON desktop app and the Workflow Editor, go to the system tray, find the running AYON icon, open the menu via right-clicking, and select Workflow Editor.

![Hello World!](assets/workflow/workflow-02.webp)

:::note

Note: AYON desktop app must be installed and running before you can use the Workflow addon on your machine.

:::

The **Workflow editor** appears as a new tab in your web browser of your choice.

![Hello World!](assets/workflow/workflow-03.webp)

- Press `TAB` to bring the **Create** menu offering you all available nodes while in the main central work area of the editor…

![Hello World!](assets/workflow/workflow-04.webp)

- Create your first Node by choosing `NoOp` node using search function.

  ![Hello World!](assets/workflow/workflow-05.webp)
- Inspect your newly created `NoOp` node in the Inspector on the right side and set the `input_data` to `str` and type `Hello World!`
- Execute the graph locally by the pressing the blue `Execute` button in the upper right and turn on the `Output` pane which should be located at the bottom of the screen.

  ![Hello World!](assets/workflow/workflow-06.webp)

- Lastly set a name for your workflow via clicking the title above.

  ![Hello World!](assets/workflow/workflow-07.webp)
- Navigate to `File > Save…` and save your workflow as a JSON file.

  ![Hello World!](assets/workflow/workflow-08.webp)

:::note

Congrats! You have just successfully created your very first AYON workflow!

:::

### Render a Blender File

![Render a Blender File](assets/workflow/workflow-09.webp)
> Download Example:
>
> [File: render_a_blender_file.json](./assets/workflow/render_a_blender_file.json)
>
> [File: example_render.blend](./assets/workflow/example_render.blend)

While you can go directly to the tab menu in the graph editor and create a blender render node, it won’t work outside of the box as it requires some preparation.

Steps:

1. Add nodes: Add “blender render”, “context”, “image sequence”, and “publish” nodes
2. Make connections:

   - Connect the output of the context to the “blender render” and “publish” nodes, this tells the workflow engine that the context used to open the blender file is the same we are publishing to.
   - Connect the output of “image sequence” to the “output_media” in the “blender render” this tells the engine what render files to expect and their frame range.
   - connect the output of the “blender render” to the “input_paths” of the “publish” node which tells the engine to publish the input media.
3. Set parameters:

   - “Context” Node: Set project_name, folder_path, task_name, and task_type.
   - “Image Sequence”: Set directory of the render file, head and tail of render file, frame_range, and padding. same as configured in the blender file.
   - “Blender Render”: Set “blender_script_bath”, “frame_range” to render and “blender_application_variant“ from application addon configuration.
   - “Publish”: set the “product_type”, “variant”, and “username”.
4. Press: “Execute”

### Render a Blender File on Farm

![Render a Blender File on Farm](assets/workflow/workflow-10.webp)
> Download Example:
>
> [File: render_a_blender_file_on_farm.json](./assets/workflow/render_a_blender_file_on_farm.json)

We can start from the previous example [Render a blender file](#render-a-blender-file) and make it run on farm.

In order to make run on farm, we’ll need to create a dispatch plan by creating groups for nodes. each group represents a job on the render farm. For this example, we’ll create two groups: Render and Publish.

Steps:

1. Create dispatch: Click `Dispatch Graph` in the upper right and select `New…`

   ![Render a Blender File on Farm](assets/workflow/workflow-11.webp)

   Then, you’ll be prompted to pick a name for your dispatch graph and dispatch type. For this example, we will set dispatch type to `DeadlineThinkbox`.

   ![Render a Blender File on Farm](assets/workflow/workflow-12.webp)

   :::info

   Once added, you’ll notice the dispatch button turned into the dispatch name you chose.

   ![Render a Blender File on Farm](assets/workflow/workflow-13.webp)

   :::

2. Create groups: let’s create two groups:

   - Group 1: select “Context”, “Image Sequence”, “Blender Render” and press “Ctrl+G” then select Deadline Thinkbox.
   - Group 2: select “Publish” and press “Ctrl+G” then select Deadline Thinkbox.
3. Set parameters: For each group,

   - Set label for easy identification in the graph
   - Set the jobname for easy identification in deadline monitor.
   - For render job, you can set Chunking if you want the render to be rendered in chunks.
4. Press: “Submit” and it’ll proceed you to pick the location for saving the dispatch data.

   :::caution

   Pick a location that is accessible on the farm machine as **dispatch data must be accessible on the farm machine running the job.**

   :::

5. Go to Deadline monitor and check for the submitted jobs.

   You can safely delete the dispatch data once job is done unless you plan on restarting the job on the farm.

## Workflow Editor Reference

### Workflow Editor Interface

![Workflow Editor Interface](assets/workflow/workflow-14.webp)

After we got our hands dirty, let’s explore the UI of the workflow editor:

1. **Workflow Editor Header**: This is where you will find the menus, workflow name, workflow status (e.g., *Running* or *Complete*), and the **Dispatch** menu. It also includes the execution buttons (**Execute**, **Submit**, and **Reset**), along with toggle buttons to show or hide the **Palette**, **Inspector**, and **Output Log** panels. Additionally, there is a **Stop** button to terminate the editor backend.

   :::caution

   Simply closing the browser tab will not stop the editor's backend process; you must click the Stop button to shut it down completely.

   :::

2. Node editor Panel: It’s where you create nodes and dispatch groups.
3. Palette Panel: It’s where you find nodes and drag them to the editor.

   You can show/hide this panel via the “Palette” button on the top right.
4. Inspector Panel: It’s where you can modify the parameter for the selected node in the graph.

   You can show/hide this panel via the “Inspector” button on the top right.
5. Output Panel: It’s where you can check the log of the graph or a specific node in the graph.

   You can show/hide this panel via the “Output” button on the top right.

### Workflow Editor Shortcuts

- TAB: for quick-create, or pick a plug-in from the palette and click or drag it onto the graph.
- Hold `C` and drag across connections to cut them.
- Use `Ctrl/⌘+C` and `Ctrl/⌘+V` to copy and paste workflow JSON selections.
- Press `Delete` or `Backspace` to remove selected nodes or links.
- **L**: Layout graph
- **F**: Frame all nodes
- **Ctrl+G**: Create group from selection
- **Del/Backspace**: Delete selection
- **Alt+0** to **Alt+9**: Switch between recent files

### Workflow Nodes

For a list of the available workflow nodes, see [Workflow nodes](../../../addons/workflow/nodes.md)

## Learn more

- [Workflow addon](../../../addons/workflow/index.md): what the addon adds and how it is set up.
- [Settings](../../../addons/workflow/settings.md): every setting of the addon.
