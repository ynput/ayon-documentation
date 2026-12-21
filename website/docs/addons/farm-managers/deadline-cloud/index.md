---
title: AWS Deadline Cloud addon
icon: deadline-cloud
sidebar_label: Overview
description: "The AYON integration for AWS Deadline Cloud, not released yet: its requirements, how to set up the farm, storage profiles, workers and workstations, how it submits Maya, Houdini, Nuke and Blender renders through the Deadline Cloud submitters, Conda packages, the publishing step on a worker, its command line and its settings."
addon: deadline_cloud
addon_repo: ayon-deadline-cloud
addon_version: 0.0.1
addon_surfaces: [pipeline, settings]
addon_flags: [unreleased]
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-deadline-cloud/tree/develop
  - https://github.com/ynput/ayon-deadline-cloud/blob/develop/README.md
  - https://docs.aws.amazon.com/deadline-cloud/latest/developerguide/provide-applications.html
  - https://docs.aws.amazon.com/deadline-cloud/latest/userguide/create-queue-environment.html
---

# AWS Deadline Cloud addon

<AddonInfo />

The AWS Deadline Cloud addon connects AYON to AWS Deadline Cloud, the managed render service of Amazon Web Services. It adds a **Deadline Cloud Render Job** creator to Maya, Houdini, Nuke and Blender. Publishing that instance builds a job with the Deadline Cloud submitter of the application and submits it to a Deadline Cloud farm and queue. The job renders the scene, then runs AYON on a worker that publishes the rendered files as a version, with reviews and thumbnails. How this fits the farm flow of AYON is described in [Farm](../../../pipeline/farm.md#aws-deadline-cloud).

:::note Unreleased
The addon is not released yet. This page describes the state of the default branch (`develop`), version `0.0.1`.
:::

:::tip Deadline Cloud is not Deadline
AWS Deadline Cloud and Thinkbox Deadline are different products. This addon doesn't use Thinkbox Deadline; for that, see the [Deadline addon](../deadline/index.md).
:::

## Requirements

- The Deadline Cloud submitter of each application, importable there; the addon reuses it to build the job and doesn't install it, see [Workstations](#workstations).
- A farm and a queue in AWS Deadline Cloud, a fleet for rendering and a customer-managed fleet for publishing, see [Fleets and workers](#fleets-and-workers).
- Deadline Cloud credentials on each workstation that submits; AYON doesn't manage them.
- A publishing worker with the AYON launcher available as `ayon`, a connection to the AYON server and access to the project roots.

## Features

- **Render jobs from Maya, Houdini, Nuke and Blender**: a **Deadline Cloud Render Job** creator in the [Maya](../../3d-applications/maya/index.md), [Houdini](../../3d-applications/houdini/index.md), [Nuke](../../compositing-editorial-applications/nuke/index.md) and [Blender](../../3d-applications/blender/index.md) addons, with fields from the Deadline Cloud submitter, see [Creating products](pipeline.md#creating-products).
- **Publishing on a worker**: a publishing step that publishes the rendered files to AYON with reviews and thumbnails, see [Publishing on the worker](pipeline.md#publishing-on-the-worker).
- **Conda packages**: the application, its adaptor and renderers picked for the workers, see [Conda packages](pipeline.md#conda-packages).
- **Worker roles**: render and publishing steps kept on separate workers, see [Worker roles](#worker-roles).

## Setting up

1. Install the addon and add it to the production bundle, see [Adding an addon to production](../../../ayon/how-ayon-works/bundles.md#adding-an-addon-to-production), and set the farm, queue and roles in its [settings](settings.md).
2. Create a farm and a queue in AWS Deadline Cloud, see [Farm and queue](#farm-and-queue).
3. Create the storage profiles of the workstations and the fleets, see [Storage profiles](#storage-profiles).
4. Set up the fleets and a customer-managed publishing worker, see [Fleets and workers](#fleets-and-workers), and give the workers their roles, see [Worker roles](#worker-roles).
5. Change the Conda queue environment to skip the publishing step, see [Queue environment](#queue-environment).
6. Install the submitters and the Deadline Cloud credentials on the workstations, see [Workstations](#workstations).

Without a publishing worker the render still runs, but nothing is published. The output can be downloaded with Deadline Cloud Monitor or the Deadline Cloud CLI ([Download finished output](https://docs.aws.amazon.com/deadline-cloud/latest/userguide/download-finished-output.html)) and published with the [Tray Publisher](../../essentials/traypublisher/index.md).

### Farm and queue

Create a farm and a queue in AWS Deadline Cloud. Enter their IDs in the **Farm ID** and **Queue ID** settings, or leave the settings empty and set the default farm and queue in the Deadline Cloud configuration of each workstation (for example in the settings of the submitter).

### Storage profiles

Storage profiles tell Deadline Cloud where the project roots are on the workstations and on the workers. Create one for each operating system of the workstations (the submitter selects it) and one for each customer-managed fleet, with a file system location for each root of the project anatomy. Locations with the same name in two profiles are the same storage, and Deadline Cloud maps paths between them.

The type of a location decides how its files reach the workers:

| Type | Use it when | Files under it |
|---|---|---|
| SHARED | The storage is mounted on the workstations and on every worker that runs the job, as with customer-managed workers in the studio network. | Are not uploaded. The workers read the inputs and write the output in place, with the paths mapped. |
| LOCAL | The workers cannot reach the storage, as with service-managed render workers. | Go through S3 as job attachments: inputs are uploaded at submission, the output is uploaded by the render workers and downloaded by the publishing worker. |

Files outside every location of the profile go through S3 as well.

For roots such as `P:\projects` on Windows and `/mnt/projects` on Linux:

| Setup | Workstation profiles | Fleet profile |
|---|---|---|
| Customer-managed workers on the studio storage | `projectsDrive`, SHARED, `P:\projects` (Windows) and `/mnt/projects` (Linux) | `projectsDrive`, SHARED, `/mnt/projects` |
| Service-managed render workers | `projectsDrive`, LOCAL, `P:\projects` (Windows) and `/mnt/projects` (Linux) | None for the service-managed fleet |

The publishing step uses the path mapping of the session to find the render output on the publishing worker, and the roots of the project anatomy to integrate it.

### Fleets and workers

| Fleet | Used for | Notes |
|---|---|---|
| Service-managed fleet (SMF) | Render steps | Cloud workers managed by AWS. The applications come as Conda packages, so nothing has to be installed. |
| Customer-managed fleet (CMF) | Publishing step, and rendering if wanted | Machines that the studio manages, on premises or in the cloud, running the Deadline Cloud worker agent. |

The publishing step needs a CMF worker, because it runs the AYON launcher and writes into the project roots. Set that machine up like a render node of the studio:

- Install the [Deadline Cloud worker agent](https://docs.aws.amazon.com/deadline-cloud/latest/developerguide/worker-host.html) and connect it to the fleet.
- Install the AYON launcher and put it on the `PATH` of the user that runs the jobs, so `ayon` starts it. The step runs a `bash` script.
- Set `AYON_SERVER_URL` and `AYON_API_KEY` (normally the key of a service user) in its environment.
- Give it access to all project roots, as on an artist workstation.

### Worker roles

The addon keeps render work and publishing apart with the worker capability `attr.role`. It adds a host requirement with the **render Host Requirement Roles** (default `render`) to every render step, and one with the **Publish Host Requirement Roles** (default `publish`) to the publishing step. Set the capability on the workers:

- for a whole fleet, in the AWS console: **Deadline Cloud > farm > Fleets > fleet > Worker capabilities > Custom worker capabilities**, add `attr.role`;
- for one machine, in the configuration of its worker agent, usually `/etc/amazon/deadline/worker.toml`.

Without the roles, publishing can land on SMF workers that have no AYON, and rendering on publishing workers that have no render packages.

### Queue environment

The default Conda queue environment creates a Conda environment for every job session. The publishing worker does not need one, and on a CMF it may not be able to create it. The publishing step sets `DISABLE_CONDA_ENV=true`, so change the queue environment to stop there. In the AWS console, open the farm, the queue and its **Queue environments** tab, and add near the top of the Conda environment script:

```bash
if [ -v DISABLE_CONDA_ENV ]; then
    echo "Disabling Conda."
    exit 0
fi
```

The default script is the [Conda queue environment sample](https://github.com/aws-deadline/deadline-cloud-samples/blob/mainline/queue_environments/conda_queue_env_inline.yaml) of AWS.

### Workstations

Each workstation that submits needs:

- **The Deadline Cloud submitter** of the application, installed as described in the [AWS documentation](https://docs.aws.amazon.com/deadline-cloud/latest/userguide/submitter.html). The addon calls the unified submitter interface (`BaseSubmitter`) of the `deadline` library, so it needs `deadline-cloud` 0.60.2 or newer and at least these submitter versions: Maya 0.15.18, Houdini 0.7.12, Nuke 0.18.19 and Blender 0.6.7. Use the standard AWS submitters; the Ynput forks of the submitters were made before AWS added that interface and are older than these versions. A tool group in the [Applications settings](../../essentials/applications/settings.md) (`ayon+settings://applications/tool_groups`) can add the submitter to the application's environment, for example for Nuke:

  ```json
  {
    "NUKE_PATH": [
      "{NUKE_PATH}",
      "C:\\software\\deadline-cloud-for-nuke\\src"
    ],
    "PYTHONPATH": [
      "{PYTHONPATH}",
      "C:\\software\\deadline-cloud\\src"
    ],
    "DEADLINE_ENABLE_DEVELOPER_OPTIONS": "true"
  }
  ```

- **Deadline Cloud credentials.** Set them up with one of the methods in [Managing users in Deadline Cloud](https://docs.aws.amazon.com/deadline-cloud/latest/userguide/managing-users.html), for example an AWS profile with an access key in `~/.aws/credentials` and its region in `~/.aws/config`:

  ```ini
  # ~/.aws/credentials
  [YourFarmName]
  aws_access_key_id = <access key id>
  aws_secret_access_key = <secret access key>

  # ~/.aws/config
  [profile YourFarmName]
  region = eu-central-1
  ```

## Pipeline

How a job goes from the Publisher to a new version, with the Conda packages, job attachments, the publishing step on the worker, the command line and the known limitations, is described on [AWS Deadline Cloud pipeline](pipeline.md).

## Settings

<SettingLocation uri="ayon+settings://deadline_cloud" scope="studio project" />

The settings override the farm and queue of the workstations' Deadline Cloud configuration, set the Conda packages and channels, the host requirement roles that separate render and publishing workers, and extra job parameters. All are studio settings with project overrides, and there are no site settings. See the [settings page](settings.md).

## Related

- [AWS Deadline Cloud pipeline](pipeline.md)
- [Farm](../../../pipeline/farm.md): the farm flow and the other farm managers
- [Deadline addon](../deadline/index.md) for Thinkbox Deadline
- [AWS Deadline Cloud user guide](https://docs.aws.amazon.com/deadline-cloud/latest/userguide/)
