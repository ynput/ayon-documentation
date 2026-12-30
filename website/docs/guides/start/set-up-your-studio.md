---
title: "Set up your studio"
sidebar_label: "Set up your studio"
description: "Go from an empty AYON server to a running studio: people, a first project, a review, the pipeline, and the first published model."
help_article: 0358916
---

# Set up your studio

You have a server, and it's empty. This walk takes you through everything a studio does with AYON once: people, a project, a review, and a model published from Blender.

You need to be an admin of the server. Plan about an hour, and use a small test project. Each step has a guide of its own when you want to know more.

## 1. Make it yours

Open **Studio Settings** from the menu in the top right corner, or press `S` twice. On the **Global** page, set the name of your studio, your logo and the message on the sign-in page.

Pressing a key twice works everywhere: `H` for Home, `P` for project settings, `B` for bundles, `U` for users, `M` for the Market.

## 2. Bring in your team

On the **Users** page, click **Add New User** for each person. For now, you only need to choose between two kinds:

- **Manager** for producers and leads. They see every project.
- **User** for artists. They only see the projects you give them.

[Add people](../admin/add-people.md) shows how to invite them, and how to add many at once.

## 3. Create a project

On **Home → Projects**, click **Create new project**. Enter a name and leave the rest as it is.

Open the project. On its **Overview** page, click **Create** and make a folder called `assets`, and in it an asset called `robot`. Then select the robot and add a **Modeling** task.

![The Create menu on the Overview page](../../reference/web-ui/assets/overview/create-menu.png)

A real project has hundreds of these, and you don't make them by hand. [Build the shots and assets](../production/build-the-shots-and-assets.md) shows the faster ways.

**Assign the task to yourself.** It now appears on your **Tasks** page.

## 4. Review something

You can already track and review work, without any pipeline.

Open the task and drop a movie or an image on the panel on the right. AYON turns it into version 1. Press `Spacebar` to play it, write a comment, and set the status to **Approved**.

For some studios, that's all they need. [Work without the pipeline](../production/work-without-the-pipeline.md) has more about it.

## 5. Turn on the pipeline

The pipeline is the part that lives inside Blender, Maya or Nuke. It comes as **addons**, and a set of addons is called a **bundle**. The one marked **Production** is what everyone uses.

**Check the bundle.** Press `B` twice. If you installed a pipeline release when you started, there's already a bundle. Make sure Blender is in it, and set it to **Production**. Without one, choose **Update Pipeline** in the menu first.

**Say where files go.** In the project settings, on the **Anatomy** page, set the `work` root to a folder on your storage that every workstation can reach.

**Say where Blender is.** In the studio settings, find the **Applications** addon, and check the path of your Blender version.

[Install and update addons](../admin/install-and-update-addons.md) and [Applications and tools](../admin/applications-and-tools.md) explain both properly.

## 6. Publish your first model

Install the launcher on your workstation: it's in your user menu, under **Download Launcher**. Start it, and sign in with your server's address.

Click the AYON icon in the tray, choose your project, the robot and the modeling task, and start Blender.

Then follow the Quick Start of [Working with Blender](../artists/dcc/blender/index.md). When you're done, go back to the web app. Your model is on the task, as version 1, next to the movie you uploaded.

That's the whole circle. A task leads to work, the work becomes a version, and the version gets reviewed.

## Where to go from here

- **Producers:** [Running a production](../production/index.md)
- **Artists:** [Working with AYON](../artists/index.md)
- **Admins:** [Running AYON](../admin/index.md)
