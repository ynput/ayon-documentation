---
title: "Set up Desktop Review"
sidebar_label: "Desktop Review"
description: "How to set up Desktop Review for AYON: add the Review Desktop addon to the production bundle, set up Open RV for Desktop Review and choose the Open RV version for Desktop Review."
icon: review
guide_for: review-desktop
---

# Set up Desktop Review

To use Desktop Review with AYON:

1. [Add the Review Desktop addon to the production bundle](#add-the-review-desktop-addon-to-the-production-bundle).
2. [Set up Open RV for Desktop Review](#set-up-open-rv-for-desktop-review) on the workstation of everyone who reviews.
3. [Choose the Open RV version for Desktop Review](#choose-the-open-rv-version-for-desktop-review), if the studio has more than one.

## Add the Review Desktop addon to the production bundle

Install the **Review Desktop** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md). The [Review addon](../../../reference/addons/review/index.md) has to be in the same bundle, see [Set up Review](../addons/review.md).

## Set up Open RV for Desktop Review

Desktop Review opens a review session in Open RV. Install Open RV on the workstation of everyone who reviews, and set its executable in the Applications addon, see [Set up Open RV](open-rv.md).

## Choose the Open RV version for Desktop Review

<SettingLocation uri="ayon+settings://review_desktop/actions" scope="studio project" />

**App Variant Regex** chooses the variants that the action **Open session on desktop app** offers. The default, `^openrv/.*$`, offers all variants of Open RV. For example, `^openrv/2.0.0$` offers only the variant `2.0.0`. See [Actions](../../../reference/addons/review-desktop/settings.md#actions).

## Learn more

- [Desktop Review addon](../../../reference/addons/review-desktop/index.md)
- [Desktop Review addon settings](../../../reference/addons/review-desktop/settings.md)
