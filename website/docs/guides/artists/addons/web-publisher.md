---
title: "Publishing with the Web Publisher"
sidebar_label: "Web Publisher"
description: "How to publish files to AYON from the web browser with the Web Publisher, for example as a remote artist: create a batch, follow its progress and history, plus the addon settings and service notes for admins."
icon: web-publisher
help_article: 4834329
---

# Publishing with the Web Publisher

:::note

The Web Publisher addon needs a subscription that includes it.

:::

## Overview

The **Web Publisher** is an addon that simplifies the process of publishing assets, primarily designed for **remote artists** to share their work with supervisors for review.

It streamlines workflows and eliminates the need for tedious installation of pipeline tools and manual processes.

Key features include:

- **Remote Publishing:** Remote artists, who may not have access to studio storage or the AYON [Launcher](../../../pipeline/tray-and-launcher-window.md), can publish directly from the **AYON server**. The addon then handles downloading the files and executing the publish process.
- **Full Scene Submission:** The Web Publisher also allows for the submission of full scenes, which are transferred to the studio and processed there. This allows the remote work to leverage the **full studio render farm and processing power**.

:::caution

note about cloud. as Webpublisher needs access to storage in studio. It does integrate version with representations having pipeline files -> they won't be stored on server they are stored in studio.

:::

## Preparation

To begin,

1. Install the addon and ensure it's included in your production bundle.
2. Adjust the [Web Publisher Addon Settings](#web-publisher-addon-settings) according to your project or studio preferences.
3. Run the Web Publisher service. For more information on running services, refer to the [Services](../../../ayon/how-ayon-works/services.md).

   :::caution

   **Crucial Note:** The Web Publisher service must have direct access to your studio storage. Therefore, you need to use an **on-premises** [AYON Service Host](../../../ayon/deployment/ash.md) (ASH) **worker** (local to your studio network) to run the service.

   :::

   **Service Configuration:**

   ![Preparation](assets/web-publisher/web-publisher-01.webp)

   :::note

   Within the Service's advanced settings, you must configure the `storages` setting to grant the service access to your studio's file system.

   The format for the `storages` setting depends on the Operating System (OS) where your ASH worker is running:

   - **Windows Machine:** The `storages` setting can look like `//c/projects:/mnt/share/projects` (assuming you are using WSL or a similar mapping).
   - **Linux Machine:** The `storages` setting can look like `/mnt/share/projects:/mnt/share/projects` (ensuring the path is mounted correctly on the ASH worker).

   :::

## Using the Web Publisher

![Using the Web Publisher](assets/web-publisher/web-publisher-02.webp)

To use the Web Publisher, navigate to the dedicated tab within your project:

1. **Navigate to Your Project:** Go to your project by clicking the **Projects** button at the top-right of the AYON Web UI, or by pressing the shortcut key `1` to display the project list.
2. **Access the Web Publisher:** Click on the **Web Publisher** tab within your project view.

The Web Publisher interface is divided into two main panels:

- **Left Panel (**[**Batch Creation**](#batch-creation)**):** You can create a new publish batch here. This process is similar to the workflow described in [Tray Publisher](tray-publisher.md), where you select the target task, set the variant name, and add your files.
- **Right Panel (**History and Progress**):** Here, you can check the progress of your current publish submissions and view the full publishing history.

### Batch Creation

![Batch Creation](assets/web-publisher/web-publisher-03.webp)

Creating a new publish in the Web Publisher is similar to [Tray Publisher](tray-publisher.md):

1. Select the **destination task** for your publish.
2. Set the **variant name** and **version** as needed.
3. Select the **workfile(s)** to upload.
4. Select the **render(s)** to upload.
5. Click **Start publishing**.

### Batch Creation Options

The options presented in the **Create New Batch** interface follow the configuration set in [**Collect Published Files**](#collect-published-files)**.** This is where you can find the mapping setting for configuring options based on **Task Type**.

For example, when selecting a folder with the task type *Compositing*, the available options will follow the `value` setting defined in the mapping for that specific task type.

![Batch Creation Options](assets/web-publisher/web-publisher-04.webp)

| Batch Creation Options | [Collect Published Files](#collect-published-files) Product Type Mapping |
| --- | --- |
| ![The Create New Batch dialog with the task and the variant](assets/web-publisher/batch-task-variant.webp) | ![The settings of the task type Compositing with its default variant](assets/web-publisher/mapping-task-variant.webp) |
| ![The workfile upload box, for a single .aep file](assets/web-publisher/batch-workfile.webp) | ![The settings of the workfile upload box: the aep extension and the workfile product type](assets/web-publisher/mapping-workfile.webp) |
| ![The render upload box, for a sequence of images](assets/web-publisher/batch-render.webp) | ![The settings of the render upload box: Require sequence on, the image extensions, and the render product type](assets/web-publisher/mapping-render.webp) |

:::note

By default, the Web Publisher allows uploading a single file. Enabling the **Allow Any** toggle under [**Collect Published Files**](#collect-published-files) allows you to upload multiple files.

![Batch Creation Options](assets/web-publisher/web-publisher-05.webp)

:::

### Publishing History And Progress

The right side panel of the Web Publisher tab contains the full publishing history, where you can view details and take further actions on past submissions.

![Publishing History And Progress](assets/web-publisher/web-publisher-06.webp)

## Web Publisher Addon Settings

### General Settings

![General Settings](assets/web-publisher/web-publisher-07.webp)

- **Upload Directory:** Defines the directory within the Web Publisher service Docker container where logs and uploaded files related to the publishing process will be temporarily stored.
- **Retention time (days):** Specifies how long uploaded files should be kept in storage for potential re-processing.
- **Maintenance Mode:** Limits regular users from accessing the upload functionality and the Web Publisher's features entirely.
- **Maintenance Message:** The message that will be shown to regular users while the service is in maintenance mode.

### OCIO Config

> Setting Location: `ayon+settings://webpublisher/imageio`

![OCIO Config](assets/web-publisher/web-publisher-08.webp)

- OCIO config: When enable…

  - Config path:
- File Rules

  - Rules

    ![OCIO Config](assets/web-publisher/web-publisher-09.webp)

### Timeout profiles

> Setting Location: `ayon+settings://webpublisher/timeout_profiles`

![Timeout profiles](assets/web-publisher/web-publisher-10.webp)

This section allows you to specify process timeouts per application (host) and task type. Each entry includes:

- **Host names:** The specific application hosts (e.g., `maya`, `nuke`) this timeout profile applies to.
- **Task types:** The specific task types (e.g., `Compositing`, `Modeling`) this timeout profile applies to.
- **Timeout (sec):** The maximum processing time allowed, specified in seconds.

### Publish plugins

#### Collect Published files

> Setting Location: `ayon+settings://webpublisher/publish/CollectPublishedFiles`

![Collect Published files](assets/web-publisher/web-publisher-11.webp)

These profiles control the user interface (UI) displayed in the **Create New Batch** panel when a task is selected.

- **Sync next publish version:** When enabled, the maximum available version number for the products being published is found and used consistently for all products within that same publish batch.
- **Task type to product type mapping:** This setting allows you to add custom UI mappings via the `+` button. Each mapping includes:

  - **Task Type:** This is the specific task type that triggers this UI configuration when a new batch is created.
  - **Default Variant:** The default variant name set when creating a new batch. If this field is left blank, it will fall back to `Main`.
  - **Value:** You can add multiple values via the `+` button. Each value includes a set of options that will be visible when a new batch is created and the associated Task Type is selected.

    ![Collect Published files](assets/web-publisher/web-publisher-12.webp)

#### Collect TVPaint instances

> Setting Location: `ayon+settings://webpublisher/publish/CollectTVPaintInstances`

![Collect TVPaint instances](assets/web-publisher/web-publisher-13.webp)

- **Layer name regex:** This is the regex pattern used to extract render layer and render pass names from the TVPaint layer name.

:::caution

**Requirement:** The regex must contain the named groups layer and pass, which are essential for the creation of RenderPass instances.

:::

Example:

When applying the default Regex pattern `(?P<layer>L[0-9]{3}\w+)(?P<pass>.+)` **to the** layer name: `L001_Person_Hand`

The pattern results in:

- **Extracted layer:** `L001_Person`
- **Extracted pass:** `Hand`

## Web Publisher Admin Notes

### Web Publisher CLI

:::caution

This section, intended for TDs, outlines how to access the addon from the command-line interface (CLI) using the AYON executable. For additional information, refer to [Launcher](../../../pipeline/tray-and-launcher-window.md) - Admin Notes.

:::

The Web Publisher Addon provides the following CLI commands:

**Windows**

```bash
cd <ayon-launcher-installation-location>
./ayon_console.exe addon webpublisher <command> [OPTIONS]
```

**Linux & MacOS**

```bash
cd <ayon-launcher-installation-location>
ayon addon webpublisher <command> [OPTIONS]
```

#### listen

Triggers listener of webpublisher.

**Windows**

```bash
cd <ayon-launcher-installation-location>
./ayon_console.exe addon webpublisher listen --topics <topic(s)>
```

**Linux & MacOS**

```bash
cd <ayon-launcher-installation-location>
ayon addon webpublisher listen --topics <topic(s)> --upload_dir <>
```

| Option | Description |
| --- | --- |
| `-to, --topics <TEXT>` | comma separated topics to subscribe to |
| `-u, --upload_dir <TEXT>` | Upload directory |

#### publish

:::caution

Internal Command shouldn’t be used.

:::

| Option | Description |
| --- | --- |
| `-t, --targets <TEXT>` | Targets |
| `-p, --project <TEXT>` | Project |
| `-u, --user <TEXT>` | AYON user name |

#### publishfromapp

:::caution

Internal Command shouldn’t be used.

:::

| Option | Description |
| --- | --- |
| `-t, --targets <TEXT>` | Targets |
| `-p, --project <TEXT>` | Project |
| `-u, --user <TEXT>` | AYON user name |
| `-h, --host <TEXT>` | Host |

### Debugging Web Publisher

To debug issues with the Web Publisher, follow these steps:

1. **Check the Event Viewer:** Look for the `webpublisher.process` event in AYON's Event Viewer.
2. Access Process Logs: The detailed logs for the publishing process are stored within the Web Publisher service's Docker container, located at:

   ```
   <webpublisher_upload_dir>/<webpublisher_process_id>.log
   ```

   where `webpublisher_process_id` is the ID of the corresponding `webpublisher.process` event.
3. **Access the Docker Container:** To retrieve these logs, you need to access the container via your command line:

   ```
   docker exec -it aysvc_webpublisher bash
   ```

### Web Publisher Service Notes

Every time the Web Publisher service is restarted, any previously downloaded data is **purged**. The service then begins a fresh installation of the launcher inside its Docker container, placing it in the `/etc/ayon_launcher` folder.

All other necessary data, such as dependency packages and downloaded addons, are stored in the `/root/.local/share/AYON` directory.

## Learn more

- [Web Publisher addon](../../../addons/web-publisher/index.md): what the addon adds and how it is set up.
