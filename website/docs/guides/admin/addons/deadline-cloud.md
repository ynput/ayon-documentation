---
title: "Set up AWS Deadline Cloud"
sidebar_label: "AWS Deadline Cloud"
description: "How to set up AWS Deadline Cloud for AYON: the farm and queue, storage profiles, fleets and the publishing worker, worker roles, the queue environment and the workstations."
icon: deadline-cloud
guide_for: deadline-cloud
---

# Set up AWS Deadline Cloud

To render on AWS Deadline Cloud from AYON:

1. [Create the AWS Deadline Cloud farm and queue](#create-the-aws-deadline-cloud-farm-and-queue), and set their IDs in AYON.
2. [Create the AWS Deadline Cloud storage profiles](#create-the-aws-deadline-cloud-storage-profiles), so that paths are mapped between the workstations and the workers.
3. [Set up the AWS Deadline Cloud fleets](#set-up-the-aws-deadline-cloud-fleets): one to render, and a worker of the studio to publish.
4. [Set the roles of the AWS Deadline Cloud workers](#set-the-roles-of-the-aws-deadline-cloud-workers), so that each step runs on the right fleet.
5. [Change the queue environment of AWS Deadline Cloud](#change-the-queue-environment-of-aws-deadline-cloud), so that the publishing step skips Conda.
6. [Prepare the workstations for AWS Deadline Cloud](#prepare-the-workstations-for-aws-deadline-cloud): the submitters and the credentials.

Without a publishing worker the render still runs, but nothing is published. The result can then be downloaded with the Deadline Cloud Monitor or [its command line](https://docs.aws.amazon.com/deadline-cloud/latest/userguide/download-finished-output.html), and published with the [Tray Publisher](../../artists/addons/tray-publisher/index.md).

:::note Not released yet

The addon is still in development. This guide describes the state of its `develop` branch.

:::

AWS Deadline Cloud is not Thinkbox Deadline, which has [its own guide](deadline.md).

## Create the AWS Deadline Cloud farm and queue

Create a farm and a queue in AWS Deadline Cloud. Enter their IDs in the **Farm ID** and **Queue ID** settings, or leave the settings empty and set the default farm and queue in the Deadline Cloud configuration of each workstation (for example in the settings of the submitter).

## Create the AWS Deadline Cloud storage profiles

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

## Set up the AWS Deadline Cloud fleets

| Fleet | Used for | Notes |
|---|---|---|
| Service-managed fleet (SMF) | Render steps | Cloud workers managed by AWS. The applications come as Conda packages, so nothing has to be installed. |
| Customer-managed fleet (CMF) | Publishing step, and rendering if wanted | Machines that the studio manages, on premises or in the cloud, running the Deadline Cloud worker agent. |

The publishing step needs a CMF worker, because it runs the AYON launcher and writes into the project roots. Set that machine up like a render node of the studio:

- Install the [Deadline Cloud worker agent](https://docs.aws.amazon.com/deadline-cloud/latest/developerguide/worker-host.html) and connect it to the fleet.
- Install the AYON launcher and put it on the `PATH` of the user that runs the jobs, so `ayon` starts it. The step runs a `bash` script.
- Set `AYON_SERVER_URL` and `AYON_API_KEY` (normally the key of a service user) in its environment.
- Give it access to all project roots, as on an artist workstation.

## Set the roles of the AWS Deadline Cloud workers

The addon keeps render work and publishing apart with the worker capability `attr.role`. It adds a host requirement with the **render Host Requirement Roles** (default `render`) to every render step, and one with the **Publish Host Requirement Roles** (default `publish`) to the publishing step. Set the capability on the workers:

- for a whole fleet, in the AWS console: **Deadline Cloud > farm > Fleets > fleet > Worker capabilities > Custom worker capabilities**, add `attr.role`;
- for one machine, in the configuration of its worker agent, usually `/etc/amazon/deadline/worker.toml`.

Without the roles, publishing can land on SMF workers that have no AYON, and rendering on publishing workers that have no render packages.

## Change the queue environment of AWS Deadline Cloud

The default Conda queue environment creates a Conda environment for every job session. The publishing worker does not need one, and on a CMF it may not be able to create it. The publishing step sets `DISABLE_CONDA_ENV=true`, so change the queue environment to stop there. In the AWS console, open the farm, the queue and its **Queue environments** tab, and add near the top of the Conda environment script:

```bash
if [ -v DISABLE_CONDA_ENV ]; then
    echo "Disabling Conda."
    exit 0
fi
```

The default script is the [Conda queue environment sample](https://github.com/aws-deadline/deadline-cloud-samples/blob/mainline/queue_environments/conda_queue_env_inline.yaml) of AWS.

## Prepare the workstations for AWS Deadline Cloud

Each workstation that submits needs:

- **The Deadline Cloud submitter** of the application, installed as described in the [AWS documentation](https://docs.aws.amazon.com/deadline-cloud/latest/userguide/submitter.html). The addon calls the unified submitter interface (`BaseSubmitter`) of the `deadline` library, so it needs `deadline-cloud` 0.60.2 or newer and at least these submitter versions: Maya 0.15.18, Houdini 0.7.12, Nuke 0.18.19 and Blender 0.6.7. Use the standard AWS submitters; the Ynput forks of the submitters were made before AWS added that interface and are older than these versions. A tool group in the [Applications settings](../../../reference/addons/applications/settings.md) (`ayon+settings://applications/tool_groups`) can add the submitter to the application's environment, for example for Nuke:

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

## Learn more

- [AWS Deadline Cloud addon](../../../reference/addons/deadline-cloud/index.md) and its [settings](../../../reference/addons/deadline-cloud/settings.md)
- [Conda packages](../../../reference/addons/deadline-cloud/pipeline.md#conda-packages): the applications on the render workers.
