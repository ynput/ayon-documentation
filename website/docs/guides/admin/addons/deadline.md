---
title: "Setting up Deadline"
sidebar_label: "Deadline"
description: "How to set up AWS Thinkbox Deadline with AYON: prepare AYON and the farm, authentication, install the custom Deadline plug-ins, configure render and publish jobs per application, and fix common problems."
icon: deadline
help_article: 5372986
---

# Setting up Deadline

## Introduction

AYON supports integration with the [AWS Thinkbox Deadline](https://aws.amazon.com/thinkbox-deadline/) render farm manager through the AYON Deadline addon. The addon relies on the Deadline web service to submit jobs.

The integration consists of two parts:

- The Deadline custom plugins.
- A `GlobalJobPreLoad` Deadline Script (triggered for each Deadline job submitted via the Deadline addon).

The `GlobalJobPreLoad` script manages the population of submitted jobs with the correct environment variables, using settings from the AYON Deadline Plug-in.

Additionally, the addon streamlines Unreal Deadline submissions by utilizing the version control addon. See [Unreal Engine 5 Plug-in](#unreal-engine-5-plug-in).

## Preparation

You'll need to set up a few things in both AYON and Deadline itself.

1. **Deploy AYON Launcher**: Install the AYON launcher on all nodes of the Deadline farm. See [Artist workflow](../../../ayon/how-ayon-works/artist-workflow.md) for guidance.
2. **Set Up Deadline Web API Service**: Follow the instructions [here](https://docs.thinkboxsoftware.com/products/deadline/10.1/1_User%20Manual/manual/web-service.html) to set up the Deadline Web API service.
3. **Install Custom Plugin and Scripts**: Copy the contents of `ayon_deadline/repository` ([repository](https://github.com/ynput/ayon-deadline/tree/develop/client/ayon_deadline/repository)) shipped within addon to `path/to/your/deadline/repository`. Refer to [Deadline Custom Plug-ins](#deadline-custom-plug-ins) for more details.
4. **Create a New AYON Bundle**: Include the Deadline Addon version in your new AYON Bundle.
5. **Configure Deadline Addon Settings**: See [Addon Settings](#addon-settings) for configuration details.
6. **Select Deadline Server**: By default, it uses the `default` server defined in the studio settings. See [System Deadline Webservice Info](#system-deadline-webservice-info). However, you can choose which Deadline server should be used for your project at `ayon+settings://deadline/deadline_server?project=YOUR_PROJECT`.
7. **Get AYON_API_KEY**: Store this key as you'll need it for the Deadline [AYON Plug-in](#ayon-plug-in) configuration.

:::info

You could check [deadline guide](https://community.ynput.io/t/ayon-openpype-deadline-setup/468) on forums for more detailed steps and additional tips.

:::

:::note

#### **Optimizing Deadline Farm Render Nodes in AYON**

If you have dedicated farm machines, set the environment variable `AYON_SITE_ID` on them to a unified value. This optimizes performance and limits request overhead on the AYON server, especially when a large number of worker nodes start up simultaneously.

For further details, Check Site ID.

:::

## Authentication

Deadline supports username and passwords authentication to protect webservice from unwanted requests. (In Deadline `Tools>Configure Repository Options>Web Service Settings>Require Authentication`)

![Authentication](assets/deadline/deadline-01.webp)

For this, admins need to enable authentication in the addon settings. See [System Deadline Webservice Info](#system-deadline-webservice-info).

## Deadline Custom Plug-ins

The AYON Deadline addon requires a few custom plugins to be installed.

:::note

The Deadline custom plugins and the GlobalJobPreLoad script come with the AYON Deadline addon. In the Deadline addon, you'll find a repository overlay that you can copy into the Deadline repository to make it work.

To get the custom plugins, you can either download the addon `.zip` package from [ayon-deadline/releases - GitHub](https://github.com/ynput/ayon-deadline/releases) or find the downloaded one using the launcher on your machine. By default, the addon downloads to the path saved in the `AYON_ADDONS_DIR` environment variable. The files should be in the `deadline_x.x.x/client/ayon_deadline/repository` directory.

:::

**Custom Plugins:**

- [AYON Plug-in](#ayon-plug-in)
- [CelAction Plug-in](#celaction-plug-in)
- [Harmony AYON Plug-in](#harmony-ayon-plug-in)
- [Unreal Engine 5 Plug-in](#unreal-engine-5-plug-in)
- [Husk Standalone Plug-in](#husk-standalone-plug-in) *This one is not shipped with deadline addon. please refer to Husk Standalone section below for more info.*

### AYON Plug-in

![AYON Plug-in](assets/deadline/deadline-02.webp)

The `AYON` Deadline Plug-in must be configured to point to a valid AYON executable location. The executable need to be installed to destinations accessible by DL process. Check permissions (must be executable and accessible by Deadline process)

- Enable `Tools > Super User Mode` in Deadline Monitor
- Go to `Tools > Configure Plugins...`, find `AYON` in the list on the left side, find location of AYON executable. It is recommended to use the `ayon_console` executable as it provides a bit more logging.
- In case of multi OS farms, provide multiple locations, each Deadline Worker goes through the list and tries to find the first accessible location for itself.
- provide your Ayon server address and API key for service account generated in step 6 of [Preparation](#preparation)
- provide additional servers if needed, they should follow this format: `{server url}@{token}`, e.g., `http://11.2.3.47@myapikey1`.

:::note

AYON Server URLs can point to a local server, such as `http://127.0.0.1:5000`, or an online server, like our [Ynput Cloud](https://ynput.cloud/) instances, which have links such as `https://mystudio.ayon.app/`.

Additional AYON servers could include a secondary production server used in your studio or a development server to keep development work isolated from production. For more info check [Add AYON Server to Farm Job](#add-ayon-server-to-farm-job).

:::

### CelAction Plug-in

> It's required for [CelAction](../../../addons/celaction/index.md) submissions via deadline addon.

![CelAction Plug-in](assets/deadline/deadline-03.webp)

### Harmony AYON Plug-in

> It's required for [Harmony](../../../addons/harmony/index.md) submissions via deadline addon.

![Harmony AYON Plug-in](assets/deadline/deadline-04.webp)

### Unreal Engine 5 Plug-in

> It's required for [Unreal](../../../addons/unreal/index.md) submissions via deadline addon.

![Unreal Engine 5 Plug-in](assets/deadline/deadline-05.webp)

It extends the official Unreal5 Plugin to support Unreal Perforce submissions. It implements `PreLoad` scripts that syncs your project to change list id within the exported `changelist` before rendering. For more info check [Working with Perforce](../../artists/addons/perforce.md).

:::info

Unreal submissions via deadline addon requires `perforce` addon and configured (P4 credentials etc.). See [Perforce settings](../../../addons/perforce/settings.md).

:::

### Husk Standalone Plug-in

> It's required for [Houdini](../../../addons/houdini/index.md) `usdrender` submissions via deadline addon.

:::info

*Get it from* [*Husk Standalone Deadline Submitter - Github*](https://github.com/BigRoy/HuskStandaloneSubmitter) *by downloading it as* `.zip`.

![Husk Standalone Plug-in](assets/deadline/deadline-06.webp)

It's a repository overlay, so you can copy its content directly to your Deadline repository.

If you have followed steps in [How to Submit a DCC Patch Version to Deadline](#how-to-submit-a-dcc-patch-version-to-deadline), then you'd be able to use `husk.exe` instead of the full path.

![Husk Standalone Plug-in](assets/deadline/deadline-07.webp)

:::

## Addon Settings

### System Deadline Webservice Info

> **Setting Location**: `ayon+settings://deadline/deadline_urls`

![Webservice url](assets/deadline/deadline-08.webp)

1. **Server Name**: The designated name for a deadline server.
2. **URL**: The designated IP or hostname for the deadline server, including the port (e.g., a locally running DL: `http://127.0.0.1:8081`).
3. **Require Authentication**: The DL webservice may require a username and password. See [Authentication](#authentication).
4. **Don't verify SSL**: Enable this if your DL webservice uses SSL (e.g., on `https://`). Self-signed certificates might trigger an error, so disable certificate verification here.
5. **Default Username**: If `Require Authentication` is enabled, this field allows you to set a single username for all artists publishing to Deadline.
6. **Default Password**: The password for the default username.
7. **+**: Add more Deadline servers.

:::info

If each artist machine needs separate credentials, the admin must provide them in `Site Settings` on the `Studio Settings` page.

![System Deadline Webservice Info](assets/deadline/deadline-09.webp)

:::

### Render Job Settings

> **Setting Location**: `ayon+settings://deadline/publish/CollectJobInfo`

![Render Job Settings](assets/deadline/deadline-10.webp)

A universal Deadline job info collector used across different DCCs/Hosts. When enabled, it will select the matching profile for your DCC. *It doesn't affect the AYON publish jobs or additional jobs submitted by publish plugins like export job in Houdini.*

- **Profiles**: Provides a filter for matching DCCs and specifies the job info to add.

#### Profiles

- **Host name**: Pipeline integration name provided by an AYON addon.
- **Task Types**: Select from a list of task types to determine which ones the filter profile will affect. Leave blank to apply the profile to all tasks.
- **Task names**: List of task names to determine which ones the filter profile will affect.
- **Frames per Task**: Number of frames per task (also known as `Chunk Size`).
- **Priority**: Job’s priority (default is 50).
- **Group**: Group to submit to.
- **Limit Groups**: Specifies the limit groups this job belongs to (default is blank).
- **Primary Pool**: Pool the job is submitted to (default is none).
- **Secondary Pool**: Secondary pool the job can spread to if machines are available. If not specified, the job won't use a secondary pool.
- **Machine Limit**: Maximum number of machines this job can be rendered on simultaneously (default is 0, meaning unlimited).
- **Machine List**: Specifies which Workers are on the job’s list (default list is an allow list).
- **Machine List is a Deny**: Enable to use the `Machine list` as a deny list.
- **Number of concurrent tasks**: Maximum number of tasks a Worker can render at a time (default is 1).
- **Department**: Department the job belongs to. Used to group jobs in the DL monitor; doesn't affect rendering.
- **Delay Job**: Start time delay applied to the submission date.
- **Use Published Scene**: Use workfile from `publish` folder, in 99% of cases should be enabled.
- **Use Asset dependencies**
- **Workfile Dependency**: Wait for presense of workfile before rendering, in 99% of cases should be enabled
- **Multiprocess**
- **Additional JobInfo data**: Dictionary (JSON parsable) to add to `JobInfo` of submission.
- **Additional PluginInfo data**: Dictionary (JSON parsable) to add to `PluginInfo` of submission.
- **Exposed Overrides**: Expose the specified parameters to users in the Publisher UI as shown [here](../../artists/addons/deadline.md).
- **+**: Add a profile.

![Profiles](assets/deadline/deadline-11.webp)

### Publish Job Settings

> Setting Location: `ayon+settings://deadline/publish/ProcessSubmittedJobOnFarm`

![Publish Job Settings](assets/deadline/deadline-12.webp)

It submits a dependent AYON Job to publish the rendered images.

- **Department**: Department the AYON publish job belongs to.
- **Pool**: Pool the job is submitted to.
- **Group**: Group to submit to.
- **Priority**: Job’s priority (default is 50).
- **Skip integration of representation with ext:** list of extensions that shouldn't be published.
- **List of family names to transfer to generated instances (AOVs for example):** Ensure the AOV instances have these families if present.
- **Reviewable products filter:** Add review for specific aov names.

  ![Publish Job Settings](assets/deadline/deadline-13.webp)
  1. **AOV Filter**

     1. **host_name**: Pipeline integration name supplied by an AYON addon.
     2. **AOV Regex**: AOV regex patterns for AOV filters.
     3. **+**: Add more AOV regexes
  2. **+**: Add more filters

### Fusion Submit to deadline

> **Setting Location**: `ayon+settings://deadline/publish/FusionSubmitDeadline`

![Fusion Submit to deadline](assets/deadline/deadline-14.webp)

- **Deadline Plugin**: Choose the default deadline plugin for Fusion submissions: `Fusion` or `FusionCmd`.

### Houdini Submit render to deadline

> Setting Location: `ayon+settings://deadline/publish/HoudiniSubmitDeadline`

![Houdini Submit render to deadline](assets/deadline/deadline-15.webp)

It provides additional settings specifically for the `export job`.  
For more info, see [Houdini Split Export and Render Jobs](../../artists/addons/deadline.md#houdini-split-export-and-render-jobs).

- **Export Priority**: Export Job’s priority (default is 50).
- **Export Frames Per Task**: Export Job's chunk size. (also known as `Number of frames per task` ).
- **Export Group**: Group to submit the export job to.
- **Export Limit Groups**: Specifies the limit groups the export job belongs to (default is blank).
- **Export Machine Limit**: Maximum number of machines the export job can be rendered on simultaneously (default is 0, meaning unlimited).

### Houdini Cache Publish Job Settings

> Setting Location: `ayon+settings://deadline/publish/ProcessSubmittedCacheJobOnFarm`

![Houdini Cache Publish Job Settings](assets/deadline/deadline-16.webp)

It submits a dependent AYON Job to publish the exported cache.

- **Department**: Department the AYON publish job belongs to.
- **Pool**: Pool the job is submitted to.
- **Group**: Group to submit to.
- **Priority**: Job’s priority (default is 50).

### Maya

> **Setting Location**: `ayon+settings://deadline/publish/MayaSubmitDeadline`

:::info

This publish plugin can also submit Tile jobs. Tile jobs use the same job info that matches the Maya profile but also allow you to explicitly override some settings, like `priority`.

:::

![Maya](assets/deadline/deadline-17.webp)

- **Use Scene with Imported Reference**
- **Tile Priority**: Tile job’s priority (default is 50).
- **Tile Assembler Plugin**: Choose the default deadline plugin for Tile submissions: Currently, only `Draft Tile Assembler` is available.
- **Scene patches**

  ![Maya](assets/deadline/deadline-18.webp)
  1. **Patch name**
  2. **Patch regex**
  3. **Patch line**
  4. **+**: Add more scene patches.
- **Disable Strict Error Check profiles**

### Nuke

> **Setting Location**: `ayon+settings://deadline/publish/NukeSubmitDeadline`

![Nuke](assets/deadline/deadline-19.webp)

- **Use GPU**: Use the GPU For Rendering.
- **Node based Limit Groups**: Set limit groups based on node types in the workfile. For example, if there is a node of type X, LimitX should be added, etc.

  ![Nuke](assets/deadline/deadline-20.webp)
  1. **Node name**
  2. **Limit Groups list**
  3. **+**: Add more items to the Limit group list
  4. **+**: Add another **Limit Groups** list for a different node name.

### Add AYON server to farm job

> **Setting Location**: `ayon+settings://deadline/publish/CollectAYONServerToFarmJob`

:::note

This feature is handy for submissions from a separate AYON dev server.

:::

![Add AYON server to farm job](assets/deadline/deadline-21.webp)

When enabled, submit your current `AYON_SERVER_URL` with the job to enforce using your current server. Based on this value Deadline can connect to different AYON (`production` or `development` installation for example). This requires modifying the Deadline AYON plugin configuration to add additional AYON servers. See Deadline AYON Plug-in.

### Validate Expected Files

> **Setting Location**: `ayon+settings://deadline/publish/ValidateExpectedFiles`

![Validate Expected Files](assets/deadline/deadline-22.webp)

1. **Enable**: Turn on the main toggle of the plugin. Disable it to have the system ignore it.
2. **Active**: Disable this to deactivate the plugin. The system will recognize the plugin, but it won't function.
3. **Allow user change frame range**
4. **Trigger on families**: List of `families` to determine which ones the validator will affect.
5. **Trigger for plugins**: List of `targets` to determine which ones the validator will affect.

## Troubleshooting

### Publishing jobs fail directly in DCCs

- Double check that all previously described steps were finished
- Check that `deadlinewebservice` is running on DL server
- Check that user's machine has access to deadline server on configured port

### Jobs are failing on DL side

Each publishing from AYON consists of 2 jobs, first one is rendering, second one is the publishing job (triggered after successful finish of the rendering job).

![Jobs in DL](assets/deadline/deadline-23.webp)

- **Jobs are failing with** `AYON executable was not found` **error**

  Check if AYON is installed on the Worker handling this job and ensure `AYON` Deadline Plug-in is properly configured

- **Render jobs are failing with** `Got invalid credentials. Invalid API key for...` **error**

  If you are sure that you provided correct AYON API key in Deadline `Configure Plugin`, check if you have enabled Deadline Secrets Management.

  You will need to grant access to secrets to user or machine.

  You will need to run this command on Deadline Server machine:

  `deadlinecommand secrets GrantKeyAccessToServer {SECRETS_USER} defaultKey {NODE_ID}`

  See more details [Deadline Secrets Management - GrantKeyAccessToServer](https://docs.thinkboxsoftware.com/products/deadline/10.1/1_User%20Manual/manual/secrets-management/deadline-secrets-management.html#deadline-secrets-management-command-grantkeyaccesstoserver)

- **Publishing job is failing with** `ffmpeg not installed` **error**

  AYON executable has to have access to `ffmpeg` executable, check AYON `ayon+settings://ayon_third_party`

  ![FFmpeg setting](assets/deadline/deadline-24.webp)
- **Both jobs finished successfully, but there is no review on Ftrack**

  Make sure that you correctly set published family to be send to Ftrack.

  ![Ftrack Family](assets/deadline/deadline-25.webp)

  Example: I want send to Ftrack review of rendered images from Harmony :

  ```
   - `Host names`: "harmony"
   - `Families`: "render"
   - `Add Ftrack Family` to "Enabled"
  ```

  Make sure that you actually configured to create review for published product in `ayon+settings://deadline/publish/ProcessSubmittedJobOnFarm`

  Example: I want to create review for all reviewable products in Harmony :

  ```
  - Add "harmony" as a new key an ".*" as a value.
  ```

- **Rendering jobs are stuck in 'Queued' state or failing**

  Make sure that your Deadline is not limiting specific jobs to be run only on specific machines. (Eg. only some machines have installed particular application.)

  Check job info [profiles](#profiles).

  ![Deadline group](assets/deadline/deadline-26.webp)

  Example: I have separated machines with "Harmony" installed into "harmony" group on Deadline. I want rendering jobs published from Harmony to run only on those machines.

## FAQ

### How to Submit a DCC Patch Version to Deadline

AYON's custom Deadline `GlobalJobPreLoad` script simplifies running specific application patch versions by injecting application-specific environment variables before a render job starts.

This allows Deadline app plugins to locate an executable by name rather than relying on a hardcoded absolute path. For Deadline to locate the executable by name, its installation directory must be present in the worker machine's `PATH` environment variable.

#### Step-by-Step Configuration

1. **Update the Deadline Plugin Configuration:** In the Deadline Repository, update your application plugin (e.g., the Houdini plugin) so that the executable path points to the executable name rather than a static full file path:

   ![Step-by-Step Configuration](assets/deadline/deadline-27.webp)![Step-by-Step Configuration](assets/deadline/deadline-28.webp)
2. **Configure AYON Environment Variables:** To ensure Deadline finds the executable, append the installation directory to `PATH` . This is set up in two steps inside the Application addon settings:

   - **A. Global Application Environment**:

     Add `HOUDINI_EXEC_DIR` and prepend it to `PATH` in the global Houdini environment settings:

     ```
     {
         "HOUDINI_EXEC_DIR": {
             "windows": "C:\\Program Files/Side Effects Software/Houdini {HOUDINI_VERSION}/bin",
             "darwin": "/Applications/Houdini/Houdini{HOUDINI_VERSION}/Frameworks/Houdini.framework/Versions/Current/Resources/bin",
             "linux": "/opt/hfs{HOUDINI_VERSION}/bin"
         },
         "PATH": [
             "{HOUDINI_EXEC_DIR}",
             "{PATH}"
         ]
     }
     ```

     ![Step-by-Step Configuration](assets/deadline/deadline-29.webp)
   - **B. Version Variant Environment**:

     Define the `{HOUDINI_VERSION}` template variable under the specific Houdini version variant settings (e.g., `21.0.596`):

     ```
     { 
         "HOUDINI_VERSION": "21.0.596" 
     }
     ```

     ![Step-by-Step Configuration](assets/deadline/deadline-30.webp)

## Learn more

- [Deadline addon](../../../addons/deadline/index.md): what the addon adds and how it is set up.
- [Settings](../../../addons/deadline/settings.md): every setting of the addon.
