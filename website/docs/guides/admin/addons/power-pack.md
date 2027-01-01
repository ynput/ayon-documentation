---
title: "Set up Power Pack"
sidebar_label: "Power Pack"
description: "How to set up the AYON Power Pack addon: the addon in the production bundle, and its features that need settings: comment categories, calculated attributes, hierarchy templates, status sync and personal API keys."
icon: power-pack
guide_for: power-pack
---

# Set up Power Pack

To use the power features of AYON:

1. [Add the Power Pack addon to the production bundle](#add-the-power-pack-addon-to-the-production-bundle). Most of its features work right away.
2. [Set the comment categories of the Power Pack](#set-the-comment-categories-of-the-power-pack). Three are there by default.
3. [Add calculated attributes with the Power Pack](#add-calculated-attributes-with-the-power-pack), if you need any.
4. [Turn on the status sync of the Power Pack](#turn-on-the-status-sync-of-the-power-pack). It's off by default.
5. [Show who works on a task with the Power Pack](#show-who-works-on-a-task-with-the-power-pack). It's off by default.
6. [Save hierarchy templates with the Power Pack](#save-hierarchy-templates-with-the-power-pack), if you need any.
7. [Limit the personal API keys of the Power Pack](#limit-the-personal-api-keys-of-the-power-pack), or turn them off.

## Add the Power Pack addon to the production bundle

Install the **Power Pack** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md). Review, Planner and Reports need it in the same bundle.

## Set the comment categories of the Power Pack

<SettingLocation uri="ayon+settings://powerpack/activity_categories" scope="studio project" />

Categories separate comments, for example the notes of a director. Each has a color and rules for who can read and write its comments. **Guest**, **Director** and **Private** are there by default. See [Comment categories](../../../reference/addons/power-pack/settings.md#comment-categories).

## Add calculated attributes with the Power Pack

<SettingLocation uri="ayon+settings://powerpack/calculated_attributes" scope="studio project" />

A formula fills an attribute from other data, for example the duration of a shot from its frame range. Choose the attribute and the entity types, and write the formula, see [Calculated attributes](../../../reference/addons/power-pack/calculated-attributes.md). The attribute has to exist first, see [Add your own attributes](../add-your-own-attributes.md).

## Turn on the status sync of the Power Pack

<SettingLocation uri="ayon+settings://powerpack/sync_statuses" scope="studio project" />

Four rules change a status when a related one changes, for example the status of a shot from its tasks. Turn on **Enabled** of each rule that you need, and map the statuses, see [Status sync](../../../reference/addons/power-pack/settings.md#status-sync).

If a tracker such as ftrack syncs statuses too, set the rule up in one of the two only.

## Show who works on a task with the Power Pack

<SettingLocation uri="ayon+settings://powerpack/task_in_use" scope="studio project" />

Artists can be told that somebody else is working on a task before they open its work file. Add a profile for the applications and task types that need it; without a profile, nobody is told. See [Task in-use notification](../../../reference/addons/power-pack/settings.md#task-in-use-notification).

## Save hierarchy templates with the Power Pack

A hierarchy template creates folders with their tasks in one step. It's saved from existing folders, with the action **Create template** in the web app, see [Hierarchy templates](../../../reference/web-ui/production-tracking/overview.md#hierarchy-templates).

## Limit the personal API keys of the Power Pack

<SettingLocation uri="ayon+settings://powerpack/personal_api_keys" scope="studio" />

The Power Pack adds a card to the Profile page where users create their own API keys, for example for a script or an AI assistant. The settings turn that off, and limit how long a key created there works, 90 days by default. They don't apply to keys created through the REST API, which works without the Power Pack. See [Personal API keys](../../../reference/addons/power-pack/settings.md#personal-api-keys).

## Learn more

- [Power Pack addon](../../../reference/addons/power-pack/index.md)
- [Power Pack addon settings](../../../reference/addons/power-pack/settings.md)
