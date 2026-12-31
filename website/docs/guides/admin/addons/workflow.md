---
title: "Your first workflows"
sidebar_label: "Workflow Editor"
description: "How to build a first workflow in the AYON Workflow Editor, render and publish a Blender file with it, and send it to the farm."
icon: workflow
help_article: 8963758
guide_for: workflow
---

# Your first workflows

A workflow is a chain of steps that you connect with lines instead of writing code: *render this file, wait for the frames, publish them*.

**In short**

1. [Prepare the addon](#before-you-start): your applications, and a folder for the farm.
2. [Build three workflows](#three-examples), from Hello World to a render on the farm.
3. [Start them by themselves](#start-workflows-by-themselves), on an event or at a fixed time.

## Before you start

The addon needs a subscription that includes it. Then add it to your production bundle, see [Install and update addons](../install-and-update-addons.md).

- **To render with Blender or Nuke**, set them up in the [Applications addon](../applications-and-tools.md).
- **To use the farm**, you need the addon of your farm manager, for example [Deadline](deadline.md). In the settings of the Workflow addon, set the **Dispatch directory** to a folder that the render nodes can reach.

## Three examples

Let's build three, each a bit bigger than the last. If you'd rather start from the finished ones, open them with **File → Open**: [Hello World](./assets/workflow/hello_world.json), [render a file](./assets/workflow/render_a_blender_file.json) with its [Blender scene](./assets/workflow/example_render.blend), and [render it on the farm](./assets/workflow/render_a_blender_file_on_farm.json).

### 1. Hello World

Start AYON on your computer, click its icon in the tray, and choose **Workflow Editor**. It opens in your browser.

Press **Tab** and look for `NoOp`, a node that does nothing. Select it, and on the right, set its input to a text: `Hello World!`

Click **Execute**, and open the **Output** panel. There's your text.

![The first workflow](assets/workflow/workflow-06.webp)

Give it a name at the top, and save it with **File → Save**. It's a small JSON file, so you can send it to someone.

### 2. Render and publish a Blender file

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

### 3. Send it to the farm

Take the same workflow. Now you only decide which steps belong in one job.

1. Click **Dispatch Graph → New...**, give it a name, and choose **DeadlineThinkbox**.
2. Select the context, the sequence and the render, and press **Ctrl+G**. That's the first job.
3. Select **Publish** and press **Ctrl+G** again. That's the second.
4. Name both, so you recognize them in Deadline. For the render, you can set how many frames go in one chunk.

![The workflow with two groups](assets/workflow/workflow-10.webp)

Click **Submit**. You're asked for a folder. Choose one that the **render nodes can reach**, because they read the workflow from there.

## Start workflows by themselves

A workflow can also start on an event, such as a new version, or at a fixed time. For that, register it from the editor, and run **one** event processor:

- **As a service on the server**, for small steps. It can't render or publish.
- **On a workstation with AYON**, for everything, including the farm.

[WorkflowEventProcessor](../../../reference/addons/workflow/index.md#workfloweventprocessor) says how to start each of them. To let people start a workflow from the web app, add it under **Simple actions** in the settings.

## Good to know

- Closing the browser tab doesn't stop the editor. Click **Stop**.
- **L** tidies up your graph, **F** shows all of it.
- Hold **C** and drag over a line to cut it.

## Learn more

- [Workflow addon](../../../reference/addons/workflow/index.md): all the nodes, and how it is set up.
