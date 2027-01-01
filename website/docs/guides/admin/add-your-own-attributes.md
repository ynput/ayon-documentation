---
title: "Add your own attributes"
sidebar_label: "Add your own attributes"
description: "How to add custom attributes to AYON projects, folders, tasks and versions, choose the right type, and use lists that fill themselves."
help_article: 4636995
---

# Add your own attributes

AYON knows about frame ranges and priorities. It doesn't know that you also need the name of the vendor for every shot. An attribute adds that, as a new column on the Overview page.

## Add one

Open the studio settings, go to **Attributes** and click **Add attribute**.

![Editing an attribute](../../reference/web-ui/assets/studio-attributes/editor.png)

Let's make a *Vendor* field for shots:

- **Title:** `Vendor`. AYON suggests a name from it, and **the name can't be changed later**.
- **Scope:** where it exists. Choose **Folder**, since shots are folders.
- **Type:** **Select**, and enter your vendors as options. A list avoids three spellings of the same company.
- **Inherit:** on. If you set it for the sequence, all its shots have it.

Click **Save changes** above the table. The attribute is there at once, so add its column on the Overview page.

## Choose the right type

| You need | Type |
|---|---|
| Free text | Text |
| One of several options | Select |
| Several of them | Select, with multi-select |
| A number you want to add up | Number |
| Yes or no | Checkbox |
| A deadline | Date and time |

The type can't be changed later either. Ask yourself if you want to sort, filter or count by it. If so, it shouldn't be text.

## Lists that fill themselves

A list of reviewers is outdated as soon as someone joins. Instead of typing the options, choose **Users and teams** as the source. Everyone is in it, today and next year.

It also works with statuses, tags, folder types and task types. Click **Debug** to see what the list contains in a certain project.

## Do you need one at all?

- **Only for one delivery or one meeting?** Use a [list with its own columns](../production/work-with-lists.md#add-what-you-need-to-know).
- **Just a mark?** Use a tag.
- **It can be worked out from others?** Use a [calculated attribute](../../reference/addons/power-pack/calculated-attributes.md).

An attribute is for the whole studio, and every project has it.

:::danger

Leave the built-in ones alone, and those that came with an addon, such as `ftrackId`. AYON relies on them.

:::

To hide an attribute from some people, or make it read-only, see [Control access](control-access.md).
