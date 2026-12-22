---
title: Publish a model from Maya
description: "How to publish a model from Maya with AYON: prepare the geometry, create a Model product in the Publisher, publish it, and fix the validation errors that models often get."
icon: maya
---

# Publish a model from Maya

This guide publishes geometry from a Maya scene as a new version of a model, which others can then load.

**Before starting:** open Maya from AYON on the task to work on, such as modeling, and save the scene with **Workfiles** in the AYON menu.

![The AYON menu in Maya](../../../../addons/3d-applications/maya/assets/ayon-menu.webp)

## 1. Prepare the geometry

1. Put all geometry of the model under one top group, for example `model_GRP`.
2. Name the meshes with the suffix of the studio, by default `_GEO`, for example `sphere_GEO`.
3. Freeze the transformations of the geometry.

## 2. Create the model product

1. Select the top group in the Outliner.
2. Open **AYON > Create...**. The Publisher opens on its **Create** tab.
3. Choose **Model** in the list of creators.
4. Check the folder and the task on the left. They are filled in from the task Maya was opened on.
5. Enter a **Variant**. `Main` is the usual one; use another, such as `Proxy`, to publish a second model of the same asset.
6. Turn on **Use selection** and click **Create**.

The new product appears in the list, and Maya gets an object set with its name, for example `modelMain`.

<!-- screenshot: Publisher in Maya, Create tab with Model chosen and the Main variant -->

## 3. Publish

1. Go to the **Publish** tab and check that the model is switched on in the list.
2. Write a comment that says what changed.
3. Click **Publish**. To check the scene first without publishing, click **Validate**.

When the publish finishes, the model is available as a new version in the [Loader](../../../../pipeline/loader.md) and in the web app.

## If validation fails

The **Report** tab lists what is wrong. Select an error to read it. Many errors have a button that selects the objects with the problem, and some have one that repairs them.

| Error | What to do |
|---|---|
| **Transform Zero (Freeze)** | Freeze the transformations of the geometry. |
| **Suffix Naming Conventions** | Rename the listed objects with the suffix for their type. |
| **Unique transform name** | Rename the objects that share a name. |
| **Mesh ColorSets** | Use the repair button, which removes the color sets. |
| **No Namespaces** | Remove the namespaces from the listed objects. |

After fixing the scene, click **Reset** in the Publisher and publish again.

## Learn more

- [Maya pipeline](../../../../addons/3d-applications/maya/pipeline.md#models): the options of the Model creator, the files a model is published as, and all validators.
- [Publisher](../../../../pipeline/publisher.md): every part of the window.
- [Publishing](../../../../pipeline/publishing.md): what happens during a publish.
