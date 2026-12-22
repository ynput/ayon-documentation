---
title: Kitsu tab
sidebar_label: Kitsu tab
description: "The Kitsu tab that the Kitsu addon adds to the AYON Studio Settings: the list of Kitsu projects and their paired AYON projects, pairing a project, and starting a synchronization."
addon: kitsu
addon_repo: ayon-kitsu
addon_version: 1.2.8
addon_flags: []
verified: 2026-11-28
ui_purpose: "Pairs Kitsu projects with AYON projects and starts their synchronization."
ui_location: "Studio Settings > Kitsu"
ui_url: /settings/addon/kitsu
ui_access: "Managers and admins"
sources:
  - https://github.com/ynput/ayon-kitsu/tree/1.2.8/frontend/src
---

# Kitsu tab

<PageInfo />

<Columns widths="50 50">
<Column>

![The My Productions page of Kitsu with three productions: My Awesome Production, Robo and Test](assets/kitsu-productions.webp)

</Column>
<Column>

![The Kitsu tab of the Studio Settings with the same three productions: Robo and Test paired, each with Sync now, and My Awesome Production marked Not paired, with Pair project](assets/kitsu-tab.webp)

</Column>
</Columns>

<p align="center"><em>Left: Kitsu's My Productions page. Right: the same productions on the Kitsu tab in AYON.</em></p>

The Kitsu addon adds this [addon tab](../../../ayon/web-ui/studio/index.md#addon-tabs) to the Studio Settings. It is where Kitsu projects are paired with AYON projects; what a pairing synchronizes is described on the [addon page](index.md#what-it-synchronizes).

## Pairing list

One row per production that the Kitsu account of the [settings](settings.md#general) can see, the productions that Kitsu shows on its **My Productions** page.

Each row has three columns:

- **Kitsu project name**.
- **Ayon project name**: the paired AYON project, or **Not paired**.
- A button: **Pair project** on an unpaired project, **Sync now** on a paired one.

## Controls and interactions

| Control | What it does |
|---|---|
| **Pair project** | Opens the pairing dialog, see below. |
| **Sync now** | Starts a full synchronization of the paired project. |

The pairing dialog has two fields, filled from the Kitsu project:

- **Ayon project name**: the Kitsu project name, with characters other than letters, digits and `_` replaced by `_`.
- **Ayon project code**: the Kitsu project code, or else its name, with only letters and digits, in lowercase and at most 6 characters.

**Pair** creates the AYON project from the Kitsu project and starts its first full synchronization. Only managers can pair; an error, such as a project name that is already used, is shown in the dialog.

## Related

- [Kitsu addon](index.md)
- [Kitsu settings](settings.md)
- [Creating a project](../../../ayon/how-ayon-works/creating-a-project.md)
