---
title: Reports addon settings
sidebar_label: Settings
description: "Reference of the settings of the AYON Reports addon with their default values: the review statuses used by the review metrics."
addon: reports
addon_repo: ayon-reports
addon_version: 1.0.0
addon_flags: [licensed, beta]
addon_private: true
verified: 2026-11-29
sources:
  - https://github.com/ynput/ayon-reports/tree/1.0.0/server/settings.py
---

# Reports addon settings

<AddonInfo />

The settings of the [Reports addon](index.md) are in **Studio settings > Reports**, and can be overridden in **Project settings**. Pasting the location below into the URI bar of the web app opens the setting.

## Review statuses

<SettingLocation uri="ayon+settings://reports/review_statuses" scope="studio project" />

<!-- screenshot: settings editor, Reports -->

<Settings>
<Setting name="Review statuses" default="Empty list">

The task statuses that mean "waiting for review". The review turnaround, rework and frames delivered metrics of the [metrics catalog](index.md#dashboards-and-history) use them. When the list is empty, the statuses whose name contains "review" are used.

</Setting>
</Settings>

## Related

- [Reports addon](index.md)
- [Settings and scopes](../../../ayon/how-ayon-works/settings.md)
