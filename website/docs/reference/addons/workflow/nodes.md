---
title: Workflow addon nodes
sidebar_label: Nodes
description: "Reference of the built-in nodes of the AYON Workflow addon: context, flow control, event trigger, application and publish nodes, with their inputs, outputs and what each does."
addon: workflow
addon_repo: ayon-workflow
addon_version: 0.4.7
addon_flags: [licensed, studio-only]
addon_private: true
verified: 2027-01-01
sources:
  - https://github.com/ynput/ayon-workflow/tree/0.4.7
---

# Workflow addon nodes

<AddonInfo />

The built-in nodes of the [Workflow addon](index.md). They come from the `ayon-workflow-nodes` repository (package version 0.2.0, requiring Workflow addon 0.4.7 or newer), which the addon includes as a submodule. Other addons and custom plugin paths can register further nodes. The table columns list the input and output names as shown on the node.

The nodes marked "Workstation" are only available when the workflow runs in a full AYON environment: the editor, the command line and the event processor started from a workstation. They are not available in the event processor that runs as an AYON service.

## Utility nodes

| Node | Inputs | Outputs | What it does |
|---|---|---|---|
| <img src={require('./assets/nodes/NoOp.webp').default} alt="The NoOp node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "235px", maxWidth: "none"}} /><br/>`NoOp` | `input_data` | `output_data` | Returns the input unchanged. |
| <img src={require('./assets/nodes/Append.webp').default} alt="The Append node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`Append` | `inputs` (accepts several connections) | `appended_data` | Combines the inputs into one list. Lists among the inputs are flattened into it. |
| <img src={require('./assets/nodes/Context.webp').default} alt="The Context node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "253px", maxWidth: "none"}} /><br/>`Context` | `project_name`, `folder_id`, `folder_path`, `task_name`, `task_type`, `ensure_exists` | `context` | Builds an AYON context: a project, or a folder when a folder id or path is given, or a task when a task name is also given. The project, folder and task must exist, and the task type must match when given. `ensure_exists` (default on) can be turned off only for a project: with a folder or a task, the node then fails as not implemented. |
| <img src={require('./assets/nodes/TaskContext.webp').default} alt="The TaskContext node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "253px", maxWidth: "none"}} /><br/>`TaskContext` | `project_name`, `task_id`, `task_path`, `ensure_exists` | `task_context` | Builds a task context from a task id or a task path (`folder/path/task`). One of the two is required. `ensure_exists` has to stay on; without it the node fails. |
| <img src={require('./assets/nodes/GetParentContext.webp').default} alt="The GetParentContext node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "235px", maxWidth: "none"}} /><br/>`GetParentContext` | `context` | `parent_context` | Returns the parent of a context: the folder of a task, the parent folder of a folder, or the project. |
| <img src={require('./assets/nodes/Video.webp').default} alt="The Video node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "241px", maxWidth: "none"}} /><br/>`Video` | `path`, `frame_range` | `video` | Defines a video file path, existing or not. |
| <img src={require('./assets/nodes/ImageSequence.webp').default} alt="The ImageSequence node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`ImageSequence` | `directory`, `head`, `tail`, `frame_range`, `padding` | `image_sequence` | Defines an image sequence, existing or not. `head` and `tail` are the text before and after the frame number, such as `img.` and `.jpg`. The padding defaults to 4. A temporary directory is used when no directory is given. |
| <img src={require('./assets/nodes/MergeSequence.webp').default} alt="The MergeSequence node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`MergeSequence` | `image_sequences` (accepts several connections) | `merged_sequence` | Merges image sequences with the same pattern into one that covers the lowest first frame to the highest last frame. Fails when the patterns differ. |
| `GetVersionTask` | `version_item`, `ensure_exists` | `task_context` | Returns the task a version was published from. With `ensure_exists` (default on) it fails for a version without a task; otherwise it returns nothing. |
| <img src={require('./assets/nodes/SetEntityWatchers.webp').default} alt="The SetEntityWatchers node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "225px", maxWidth: "none"}} /><br/>`SetEntityWatchers` | `input_entity`, `watchers`, `edit_mode` | `edited_entity` | Changes the watchers of an entity and returns the entity. `edit_mode` is `add` (default), `remove`, `replace` or `toggle`. |
| `SetStatus` | `input_entity`, `status` | `edited_entity` | Sets the status of a folder, task, product or version and returns the entity. The status must be one of the project statuses for that entity type; the name is not case sensitive. When the workflow fails later, the previous status is restored. |
| <img src={require('./assets/nodes/UITest.webp').default} alt="The UITest node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "229px", maxWidth: "none"}} /><br/>`UITest` | Sample inputs of every widget type | None | Shows every input widget of the editor. It does nothing and exists for editor development. Workstation only. |

## Flow control nodes

| Node | Inputs | Outputs | What it does |
|---|---|---|---|
| <img src={require('./assets/nodes/If.webp').default} alt="The If node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "196px", maxWidth: "none"}} /><br/>`If` | `input_data`, `condition` | `on_True`, `on_False` | Branches the workflow. The input is passed to `on_True` or `on_False`, and the nodes connected to the other output are skipped. A node can't depend on both outputs. The condition defaults to the truth value of the input. A text condition is evaluated as a Python expression on `input_data`, so only use it in trusted workflows. |

## Trigger nodes

A workflow that starts with a trigger node can be run by the event processor. Trigger nodes read the event they were started by.

| Node | Starts when | Inputs | Outputs |
|---|---|---|---|
| <img src={require('./assets/nodes/OnSchedule.webp').default} alt="The OnSchedule node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "194px", maxWidth: "none"}} /><br/>`OnSchedule` | A cron expression is due. The expression is validated strictly. | `cron_expression` | None |
| <img src={require('./assets/nodes/OnVersionCreated.webp').default} alt="The OnVersionCreated node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "232px", maxWidth: "none"}} /><br/>`OnVersionCreated` | Event `entity.version.created` | `event_id` | `event_context` (folder of the version), `event_version_item` (the version) |
| <img src={require('./assets/nodes/OnTaskAssigneesChanged.webp').default} alt="The OnTaskAssigneesChanged node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "232px", maxWidth: "none"}} /><br/>`OnTaskAssigneesChanged` | Event `entity.task.assignees_changed` | `event_id` | `event_context` (the task), `event_assignees` (the new assignee list) |
| <img src={require('./assets/nodes/OnActionFromFolder.webp').default} alt="The OnActionFromFolder node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "232px", maxWidth: "none"}} /><br/>`OnActionFromFolder` | A simple action on folders | `project_name`, `entity_id` | `event_context` (the folder) |
| <img src={require('./assets/nodes/OnActionFromVersion.webp').default} alt="The OnActionFromVersion node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "232px", maxWidth: "none"}} /><br/>`OnActionFromVersion` | A simple action on versions | `project_name`, `entity_id` | `event_context` (the folder of the version), `event_version` (the version) |

## Application nodes

These nodes start an installed application in the background through the AYON Applications addon. When the context is a task, the application starts with the task environment. With a folder or project context the environment can be incomplete, and `restrict_to_task` makes the node fail instead. The application variant defaults to the latest available one. Workstation only.

| Node | Inputs | Outputs | What it does |
|---|---|---|---|
| <img src={require('./assets/nodes/BlenderRender.webp').default} alt="The BlenderRender node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`BlenderRender` | `context`, `blender_script_path` (a `.blend` file), `input_resource_path`, `output_media`, `python_script_path`, `frame_range`, `blender_application_variant`, `log_file`, `restrict_to_task` | `rendered_media` | Renders a Blender scene as an image sequence in background mode. Without `python_script_path` it uses a built-in script that renders the animation and can import a `.vdb` or `.abc` input resource; the script needs a frame range, from `frame_range` or from the output media. Fails when an expected frame is missing. |
| <img src={require('./assets/nodes/BlenderWorkfile.webp').default} alt="The BlenderWorkfile node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`BlenderWorkfile` | `context`, `blender_script_path` (a `.blend` file), `input_resource_path`, `output_workfile`, `python_script_path`, `blender_application_variant`, `log_file`, `restrict_to_task` | `blend_workfile` | Edits a Blender scene with a Python script and returns the path of the output workfile. |
| <img src={require('./assets/nodes/NukeRender.webp').default} alt="The NukeRender node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`NukeRender` | `context`, `nuke_script_path` (a `.nk` file), `input_media`, `output_media`, `python_script_path`, `frame_range`, `read_node_name`, `write_node_name`, `nuke_application_variant`, `log_file`, `restrict_to_task` | `rendered_media` | Renders a Nuke script with a given input and output media. Without `python_script_path` it uses a built-in script that points the single Read node and the single Write node (or the named ones) to the media. Fails when the expected output is missing. |

The output of the application is written to the log of the workflow run, and to the log file when `log_file` is set. When a frame range is set, the log file name of the Blender and Nuke render nodes gets a chunk suffix, so chunked renders write separate logs.

## Publish nodes

Workstation only.

| Node | Inputs | Outputs | What it does |
|---|---|---|---|
| <img src={require('./assets/nodes/Representation.webp').default} alt="The Representation node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`Representation` | `input_media` (accepts several connections), `name`, `frame_range`, `data`, `custom_tags`, `tags` | `output_representation` | Prepares a representation for publishing. A list of inputs gives one representation per entry with the same name, range, data and tags. |
| <img src={require('./assets/nodes/Publish.webp').default} alt="The Publish node in the workflow editor, with its inputs on the left and its outputs on the right" style={{width: "259px", maxWidth: "none"}} /><br/>`Publish` | `input_paths` (accepts several connections), `context`, `product_type`, `product_base_type`, `username`, `variant`, `comment`, `host_name`, `context_data`, `instance_data` | `published_version` | Publishes the inputs as a new version of a product in the context, through the AYON publish plugins. The context is a folder or a task. The product name is built from the product settings. Defaults: variant `Main`, host name `workflow`. The base product type defaults to the product type. |

The `Publish` node relies on the publish plugin `Collect From Provided Files`, which the addon adds for the host `workflow`.

## Related

- [Workflow overview](index.md)
- [Demo workflows](index.md#demo-workflows)
- [Workflow settings](settings.md)
