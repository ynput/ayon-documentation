---
title: AWS Deadline Cloud pipeline
sidebar_label: Pipeline
description: "How the AYON AWS Deadline Cloud addon works, not released yet: how a job goes from the Publisher to a new version, Conda packages, the render job product, publishing from the application with job data, job attachments and job steps, publishing on the worker, the command line and the known limitations."
addon: deadline_cloud
addon_repo: ayon-deadline-cloud
addon_version: 0.0.1
addon_flags: [unreleased]
verified: 2026-12-05
sources:
  - https://github.com/ynput/ayon-deadline-cloud/tree/develop
---

# AWS Deadline Cloud pipeline

<AddonInfo />

## How it works

```mermaid
flowchart TB
    A["Deadline Cloud Render Job instance<br/>in the Publisher"] --> B["Collect job data<br/>from the Deadline Cloud submitter"]
    B --> C["Add the publishing step<br/>submit the job bundle"]
    C --> D["Job attachments<br/>scene and input files uploaded to S3"]
    D --> E["Render steps<br/>render workers, Conda environment"]
    E --> F["publish to AYON step<br/>publishing worker with the AYON launcher"]
    F --> G["New version on the AYON server"]
```

1. **The artist creates the instance.** The fields of the instance in the Publisher come from the job template of the application's Deadline Cloud submitter, for example frame range, cameras or output path.
2. **The local publish collects the job.** The submitter supplies the job template, the parameter values, the queue parameters and the asset references (the files the scene needs and where it writes). AYON adds its context, the Conda packages and a publishing step, then submits the job bundle.
3. **Deadline Cloud copies the files.** The scene and its asset references are uploaded to Amazon S3 as job attachments; the workers do not read the studio storage.
4. **The render steps render** on render workers, in a Conda environment with the application (see [Conda packages](#conda-packages)).
5. **The publishing step publishes.** On a publishing worker, the rendered files come back from S3 and the AYON launcher publishes them into the project, like a publish on a studio workstation.

## Conda packages

Deadline Cloud workers get their software from Conda packages. The Conda queue environment creates a Conda environment for each job session from two job parameters:

- `CondaPackages`: space-separated package specifications, for example `maya=2025.* maya-openjd maya-mtoa`. When it is empty, no environment is created and the job runs in the worker's own environment.
- `CondaChannels`: the channels to install from, by default `deadline-cloud`.

The `deadline-cloud` channel is provided by AWS for service-managed fleets. It holds applications such as `maya`, `houdini`, `nuke` and `blender`, the `-openjd` adaptor packages that let Deadline Cloud run them, and renderers such as `maya-mtoa`, `maya-vray` and `maya-redshift`. A customer-managed fleet can use its own Conda channel, for example in S3, or software installed on its machines.

The addon sets `CondaPackages` in this order, later steps winning:

1. The value the submitter proposes.
2. The **Conda Packages** setting, when it is not empty. **Conda Channels** replaces `CondaChannels` the same way.
3. When `CondaPackages` is still empty, packages detected from the scene: the application at its running version (for example `maya=2025.*`), the adaptor package at the version of the installed submitter (`maya-openjd=<major.minor>.*`) and, in Maya, `maya-mtoa`, `maya-vray` or `maya-redshift` for the renderers the job uses.
4. The **Extra Conda Packages** field of the instance in the Publisher, appended.

These steps apply only when the job template has the `CondaPackages` and `CondaChannels` parameters, which the queue environment defines.

## Products

| Product base type | Creator | What is published |
|---|---|---|
| `deadline_cloud` | Deadline Cloud Render Job | A render job for Deadline Cloud, from Maya, Houdini, Nuke or Blender. The instance itself is not integrated as a product: its rendered images are published by the publishing step, see [Publishing on the worker](#publishing-on-the-worker). |

## Creating products

The creator builds its attributes from the `parameterDefinitions` of the job template of the submitter, so the fields in the Publisher depend on the submitter version and the scene. `STRING` and `PATH` parameters become text fields, check boxes for the `CHECK_BOX` control and multiple-choice lists for the `DROPDOWN_LIST` control; `INT` parameters become number fields. Other parameter types are not exposed.

- **Maya**: adds an empty dummy set to the instance so the default empty-instance check passes. Fills `ProjectPath` and `OutputFilePath` from the scene settings, or from the AYON work directory when they are empty.
- **Houdini**: creates a node of type `deadline_cloud` and gives its path to the submitter, which reads the job from that node. The `productType`, `productBaseType` and `id` parameters are locked.
- **Nuke** and **Blender**: use the standard AYON creator of the application. The job attributes come from the Deadline Cloud submitter of the application.

## Publishing from the application

How a publish runs is described in [Publishing](../../pipeline/publishing.md). For `deadline_cloud` instances, when the Publisher runs in the application (target `local`):

- **Collect**: **Collect AWS Deadline Cloud Instances** adds the `deadline_cloud` family to the instances and turns off their integration. **Collect AWS Deadline Cloud Job Data** gets the job template, parameter values, queue parameters and asset references from the submitter of the application, adds the AYON context parameters, applies the instance attributes and the Conda packages, and picks the farm and queue, see [Job data](#job-data).
- **Integrate**: **Add Publishing Step to the Job Template** adds the render role requirement to the existing steps and appends the publishing step, see [Job steps](#job-steps). **Submit Job to AWS Deadline Cloud** writes `template.yaml`, `parameter_values.yaml` and `asset_references.yaml` to a temporary job bundle and submits it, with the submitter name "AYON Deadline Cloud Addon" and the job attachments file system mode `COPIED`.

### Job data

The collector adds these hidden parameters to the job template when it does not already define them: `folderPath`, `taskName`, `projectName`, `userName`, `hostName`, `sourceFile`, `productBaseType`, `variant` and `OutputFilePath`. `OutputFilePath` is the single output directory of the asset references, or their common root path when there are several; the publish fails when they have no common root.

The values the artist sets in the Publisher are applied to parameters that the submitter leaves empty or does not define; a value the submitter already proposes is kept. The farm and queue come from the Deadline Cloud configuration of the workstation unless **Farm ID** and **Queue ID** are set.

### Files and job attachments

The asset references come from the submitter, which walks the scene for the files it reads and the folders it writes. At submission, the files that are not under a SHARED location of the storage profile are uploaded to the job attachments bucket of the queue in S3; files already there are skipped, and the paths are mapped for the workers. Output folders that are not under a SHARED location are synchronized back through S3 to the publishing worker. Files under SHARED locations stay where they are, see [Storage profiles](../../../guides/admin/addons/deadline-cloud.md#create-the-aws-deadline-cloud-storage-profiles).

Files that the submitter does not detect are not uploaded, and the render fails or misses them on the worker. Examples are LUT files referenced by an older OCIO config beside the `.ocio` file, or all frames of an Alembic sequence in an Arnold stand-in (only one frame is detected). A single-file OCIO config avoids the first.

### Job steps

The publishing step is named `publish to AYON`. It depends on every other step of the template and runs a `bash` script that calls `ayon addon deadline_cloud publish` with the AYON context taken from the job parameters and the path mapping file of the session. The render steps get the render roles and the publishing step the publish roles (see [Worker roles](../../../guides/admin/addons/deadline-cloud.md#set-the-roles-of-the-aws-deadline-cloud-workers)); the code treats every step of the template as a render step. The publishing step sets `DISABLE_CONDA_ENV` to `true` and passes `AYON_STUDIO_BUNDLE_NAME` and `AYON_BUNDLE_NAME` from the submitting session, so the worker publishes with the same bundle.

## Publishing on the worker

The addon adds the command `ayon addon deadline_cloud publish`. Its path argument is a folder or file with the render output.

| Option | Required | Meaning |
|---|---|---|
| `-p`, `--project-name` | Yes | AYON project. |
| `-f`, `--folder-path` | Yes | Folder path of the context. |
| `-t`, `--task-name` | No | Task of the context. |
| `-u`, `--user-name` | Yes | User the publish runs as, when the connection uses a service user. |
| `--host-name` | No | Host that submitted the job. It is accepted but not used further yet. |
| `--product-base-type` | Yes | Product base type passed to the created instances. |
| `--variant` | Yes | Product variant. |
| `-s`, `--source-file` | No | Source workfile. |
| `--path-mapping-file` | No | JSON file with `path_mapping_rules`. The output path is remapped by replacing the first matching `source_path` prefix with its `destination_path`. |

`OutputFilePath` is a `STRING` parameter, which Deadline Cloud does not remap (a `PATH` parameter would have to be relative to the job bundle), so AYON remaps it with the path mapping file that Deadline Cloud writes from the storage profiles.

The command starts a publish in the `shell` host with the `farm` target. The plugin **Create publishing instances from files** creates the instances from the output path:

- **Frame sequences**: one instance per sequence pattern. Sequences that differ only in file extension share an instance with one representation per extension. The variant is taken from the file name.
- **Other files**: one instance when their names share a prefix of at least two characters, with a representation per file. Otherwise one instance per file.

The instances use the family `render` and a product name built with the project settings and the product base type given on the command line. Each file gets a standard representation tagged `review` and a trait-based representation with a mime type and, for images, an image trait. Frame ranges come from the sequence indexes. The folder and the task are looked up on the AYON server and the publish fails if they do not exist. The other plugins of the publish pipeline, such as review and thumbnail extractors, then process the instances, and the integrator moves the files to their published location.

## Command line

The addon adds the command group `addon deadline_cloud` to the [launcher command line](../../pipeline/launcher-command-line.md#addon-commands).

| Command | What it does |
|---|---|
| `publish <path>` | Publishes the render output of a Deadline Cloud job on the worker. The publish step that the addon adds to the job runs it. Its options are listed in [Publishing on the worker](#publishing-on-the-worker). |

## Known limitations

- The submitters have to be installed separately, and the addon does not check that they are present.
- Only image output is supported; caches and other data are not.
- Publishing runs only on CMF workers with the AYON launcher, a connection to the AYON server and access to the studio file system. The addon does not bring published results back from S3 to the studio by itself.
- Credentials are those configured on the machine; AYON does not log in to Deadline Cloud.
- Single-frame sequences are not handled, and the frame range of a product comes from its folder or from the length of the representation, so representations with different lengths are not handled.
- Color management data and review tags of the render are not passed to the publishing step.
- Failures of the publishing step are only visible in the job logs in Deadline Cloud Monitor.
- Path remapping on the worker is a basic string replacement.
- In Nuke, instances cover all write nodes or one, not several.
- There is no validator for missing referenced files.

## Related

- [AWS Deadline Cloud addon](index.md)
- [AWS Deadline Cloud addon settings](settings.md)
- [Farm](../../pipeline/farm.md#aws-deadline-cloud)
