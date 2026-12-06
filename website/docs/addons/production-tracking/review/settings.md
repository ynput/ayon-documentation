---
title: Review addon settings
sidebar_label: Settings
description: "Reference of the settings of the AYON Review addon with their default values: whether review sessions can be shared through guest links."
addon: review
addon_repo: ayon-review
addon_version: 1.0.16
addon_flags: [licensed]
addon_private: true
verified: 2026-12-01
sources:
  - https://github.com/ynput/ayon-review/tree/1.0.16/server/settings.py
---

# Review addon settings

<AddonInfo />

The settings of the [Review addon](index.md) are in **Studio settings > Review**, and can be overridden in **Project settings**. Pasting the location below into the URI bar of the web app opens the setting.

## Allow guest links

<SettingLocation uri="ayon+settings://review/allow_guest_links" scope="studio project" />

<!-- screenshot: settings editor, Review -->

<Settings>
<Setting name="Allow guest links" default="Enabled">

Lets users share a review session through an open link, which anyone who has it can use to view the session without signing in; see [Open links](review-tab.md#open-links). When it is off, open links can't be created and existing ones no longer sign new visitors in. Guests already signed in through a link keep their session until it expires. The links are kept, so turning the setting on again makes them work again. Guests invited by email are not affected.

</Setting>
</Settings>

## Related

- [Review addon](index.md)
- [Settings and scopes](../../../ayon/how-ayon-works/settings.md)
