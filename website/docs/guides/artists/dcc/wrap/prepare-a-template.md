---
title: "Prepare a template in Wrap"
sidebar_label: "Prepare a template"
description: "How to make a Wrap template for AYON, with placeholders in the read nodes that load the right products for each asset."
icon: wrap
---

# Prepare a template

If you wrap the same base mesh onto every scan, you only need to build that script once.

## Build the script

Make it as usual, with a real asset. When it works, replace the file paths of the read nodes with **placeholders**:

```
AYON.{currentFolder}.modelMain.{latest}.abc
```

Read it from left to right: *for the asset I'm working on, take the product `modelMain`, in its latest version, as Alembic.*

![A placeholder in a read node](../assets/wrap/wrap-06.webp)

## Mix fixed and changing parts

What's in curly brackets changes with the task. What isn't stays the same:

- **The scan** is different for each asset: `AYON.{currentFolder}.modelScan.{latest}.obj`
- **A version that must not change** gets a number: `AYON.{currentFolder}.modelMain.4.abc`
- **The base mesh** is always the same, so keep its normal file path in the read node. A placeholder only finds products of the asset you're working on.

You can also use `{hero}` for the hero version.

## Hand it over

Name the write nodes with `AYON_`, so nobody has to do it later. Then save the script, and ask your admin to add it to the Wrap settings for the tasks that need it.
