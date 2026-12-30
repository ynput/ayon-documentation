---
title: "Change the settings"
sidebar_label: "Change the settings"
description: "How AYON settings work in practice: studio and project overrides, finding a setting, copying settings to a new version, and undoing changes."
---

# Change the settings

Every addon has its own settings, and there are many. You'll only ever change a few, so it matters more to find the right one, and to change it in the right place.

## Studio or project?

- **Studio settings** (`S` twice) are for every project.
- **Project settings** (`P` twice) change something for one of them.

Set things for the studio first, and only use a project setting for a real exception. In a year, you won't remember that one project is different.

The colors tell you where a value comes from. A setting without a color still has its default. The others have been changed by the studio or by the project, and there's one more color for changes you haven't saved yet.

## Find a setting

Type in the search field at the top. It looks for names, and also for values. So if a wrong path shows up somewhere, search for the path.

## Try it out first

Switch from **Production** to **Staging** at the top, and make your change there. Only launchers in staging mode use it. When it works, copy it to production.

## After an update

Settings belong to a **version** of an addon. When you move to a new version, it starts with its defaults, and that surprises everyone once.

When you [switch a bundle](install-and-update-addons.md#go-live), AYON offers to copy the settings. If you forgot, use **Copy settings from another bundle** next to the name of the bundle.

![Comparing and copying settings](../../reference/web-ui/assets/copy-settings/settings-copy.webp)

You see every difference, with the old and the new value, and choose what to take over. Nothing is changed until you save.

You can copy from one project to another in the same way.

## Undo it

Right-click a setting to remove the override. It goes back to the value it had before: the studio's, or the default.

## Learn more

- [Settings](../../reference/ayon/how-ayon-works/settings.md): overrides, variants and what's stored where.
