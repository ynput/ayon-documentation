---
title: "Set up Reports"
sidebar_label: "Reports"
description: "How to set up the AYON Reports addon: the Reports addon and the Power Pack in the production bundle, initializing the history of each project, and the statuses that count as in review."
icon: reports
guide_for: reports
---

# Set up Reports

To use dashboards and charts in AYON:

1. [Add the Reports addon to the production bundle](#add-the-reports-addon-to-the-production-bundle), with the Power Pack.
2. [Initialize the Reports history of each project](#initialize-the-reports-history-of-each-project). Until then, users see that Reports isn't set up.
3. [Set the statuses that Reports counts as in review](#set-the-statuses-that-reports-counts-as-in-review), if their names don't contain "review".

## Add the Reports addon to the production bundle

Install the **Reports** addon from the Market. It runs on the server only, so its version can be set directly in the production bundle, see [Update or add a single addon](../install-and-update-addons.md#update-or-add-a-single-addon). It needs the Power Pack in the same bundle, see [Set up Power Pack](power-pack.md). The addon needs a subscription that includes it, and the server has to be connected to [Ynput Cloud](ynput-cloud.md).

## Initialize the Reports history of each project

Charts over time need a history of the project. As an admin, open the **Reports** tab of the project and click **Initialize history**. AYON then reconstructs the past from the events of the server, and adds to it while the addon is in the production bundle.

## Set the statuses that Reports counts as in review

<SettingLocation uri="ayon+settings://reports/review_statuses" scope="studio project" />

The review turnaround, rework and frames delivered count the task statuses in **Review statuses**. While the list is empty, they count every status whose name contains "review". See [Review statuses](../../../reference/addons/reports/settings.md#review-statuses).

## Learn more

- [Reports addon](../../../reference/addons/reports/index.md)
- [Reports addon settings](../../../reference/addons/reports/settings.md)
- [Reports tab](../../../reference/addons/reports/reports-tab.md): dashboards and charts.
- [Report on the production](../../production/report-on-the-production.md): the guide for production.
