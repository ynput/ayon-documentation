---
title: "Your first workflows"
sidebar_label: "Workflow Editor"
description: "How to build workflows in the AYON Workflow Editor: a first Hello World, rendering and publishing a Blender file, sending it to the farm, and starting a workflow from the web app."
icon: workflow
help_article: 8963758
guide_for: workflow
---

# Your first workflows

A workflow is a chain of steps that you connect with lines instead of writing code: *render this file, wait for the frames, publish them*. You build it once, and run it as often as you need.

On this page you build three workflows, each a bit bigger than the last:

1. [Hello World](#1-hello-world), to get to know the editor.
2. [Render and publish a Blender file](#2-render-and-publish-a-blender-file).
3. [Send it to the farm](#3-send-it-to-the-farm).

If you'd rather start from the finished ones, open them with **File → Open**: [Hello World](./assets/workflow/hello_world.json), [render a file](./assets/workflow/render_a_blender_file.json) with its [Blender scene](./assets/workflow/example_render.blend), and [render it on the farm](./assets/workflow/render_a_blender_file_on_farm.json).

If **Workflow editor** isn't in the menu of your AYON icon, ask your admin to [set it up](../../admin/addons/workflow.md).

## 1. Hello World

Start AYON on your computer, click its icon in the tray, and choose **Workflow editor**. It opens in your browser.

Press **Tab** and look for `NoOp`, a node that does nothing. Select it, and on the right, set its input to a text: `Hello World!`

Click **Execute**, and open the **Output** panel. There's your text.

![The first workflow](assets/workflow/workflow-06.webp)

Give it a name at the top, and save it with **File → Save**. It's a small JSON file, so you can send it to someone.

## 2. Render and publish a Blender file

This needs four nodes:

| Node | What it knows |
|---|---|
| **Context** | The project, the shot and the task |
| **Image sequence** | Where the frames will be, and what they're called |
| **Blender render** | The file, the frames and the Blender version |
| **Publish** | What the result is, for example `render` with the variant `Main` |

![The render workflow](assets/workflow/workflow-09.webp)

Connect them:

- **Context** to **Blender render** and to **Publish**. Both have to know where they are.
- **Image sequence** to the output of the render, so AYON knows which files to wait for. It has to match what's set in the Blender file.
- **Blender render** to the input of **Publish**.

Click **Execute**. After a while, there's a new version in your project.

## 3. Send it to the farm

Take the same workflow. Now you only decide which steps belong in one job.

1. Click **Dispatch Graph → New...**, give it a name, and choose **DeadlineThinkbox**.
2. Select the context, the sequence and the render, press **Ctrl+G** and choose **DeadlineThinkbox**. That's the first job.
3. Select **Publish** and do the same. That's the second.
4. Name both, so you recognize them in Deadline. For the render, you can set how many frames go in one chunk.

![The workflow with two groups](assets/workflow/workflow-10.webp)

Click **Submit**. You're asked for a folder. Choose one that the **render nodes can reach**, because they read the workflow from there.

## Run it again

Save a workflow with **File → Save**, and open it again for the next shot. Workflows that everyone uses can also be started from the web app, or start by themselves, for example with every new version. Your admin [sets that up](../../admin/addons/workflow.md#start-workflows-from-the-ayon-web-app).

## Good to know

- Closing the browser tab doesn't stop the editor. Click **Stop**.
- **L** tidies up your graph, **F** shows all of it.
- Hold **C** and drag over a line to cut it.

## Learn more

- [Workflow addon](../../../reference/addons/workflow/index.md): all the nodes.
