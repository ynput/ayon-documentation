---
title: "Setting up Deadline"
sidebar_label: "Deadline"
description: "How to set up Deadline with AYON: the web service, the plugins on the farm, the connection, defaults for artists, and fixing failing jobs."
icon: deadline
help_article: 5372986
guide_for: deadline
---

# Setting up Deadline

A render from AYON takes a trip: from the artist's computer to Deadline, to a render node, and back to AYON. You prepare each of these stops once.

You need the Deadline addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

## 1. Prepare the farm

**Install AYON on every render node.** After the render, a node publishes the frames, and it needs the launcher for that.

**Start the Deadline web service.** AYON sends its jobs through it. Try to open its address from an artist's workstation, for example `http://deadline:8081`. If you can't, AYON can't either.

**Copy the plugins.** The Deadline addon has a folder called `repository`. Copy its content into your Deadline repository. You find it on any workstation with AYON, in the addons folder.

:::caution

This doesn't happen by itself when you update the addon. Look in the release notes if the plugins have changed, and copy them again.

:::

## 2. Tell Deadline about AYON

Create a [service user](../service-users-and-secrets.md) for the farm, and copy its key.

In the Deadline Monitor, turn on **Super User Mode**, open **Configure Plugins** and choose **AYON**.

![The AYON plugin in Deadline](assets/deadline/deadline-02.webp)

- **The executable:** where the launcher is on the nodes. Use `ayon_console`, as its logs tell you more. Add a line for each system.
- **Your server:** its address and the key.

## 3. Tell AYON about Deadline

In the addon's settings, enter the address of the web service under **Deadline URLs**. If it asks for a password, turn on **Require authentication** and enter it here, or let each artist enter their own in the [site settings](../../../reference/addons/deadline/settings.md#site-settings).

Do you have more than one Deadline? Add each with its own name, and choose the one a project uses under **Selected Deadline server name** in the project's settings.

## 4. Test it

Publish something small from one application with **Farm Rendering**. You should see two jobs, and a few minutes later a new version. Only then go on to the next application.

## Choose good defaults

Artists shouldn't have to think about pools. Under **Collect job info**, add a profile for each application with the priority, the group, the pool and the frames per task.

Under **Exposed overrides**, choose what they may change. Priority and frames are usually enough.

Do only some machines have Houdini? Make a group for them in Deadline, and set it in the Houdini profile.

## Applications that need more

- **Unreal, Harmony and CelAction** have their own plugin in the folder you've copied. Configure their executables in Deadline, too.
- **USD renders from Houdini** need the *Husk Standalone* plugin. It's [a separate download](https://github.com/BigRoy/HuskStandaloneSubmitter).

## Many render nodes

Every node that starts registers with AYON. With hundreds of them, set `AYON_SITE_ID` to the **same value** on all, so they count as one, and start faster.

## When jobs fail

| What you see | What to check |
|---|---|
| The publish fails before anything is in Deadline | Can this workstation reach the web service? |
| *AYON executable was not found* | Is AYON on that node, and is its path in the plugin? |
| *Invalid API key* | The key in the plugin. If you use Deadline's secrets management, the node also needs access to it. |
| The render is fine, but there's no version | Open the log of the **publish** job. |
| Jobs stay queued | Does any machine belong to that group and pool? |
| *ffmpeg not installed* | The settings of the 3rd party binaries addon. |

## Learn more

- [Deadline settings](../../../reference/addons/deadline/settings.md): every option, for each application.
- [Rendering on the farm](../../artists/addons/deadline.md): what artists see.
