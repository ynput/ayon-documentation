---
title: "Install and update addons"
sidebar_label: "Install and update addons"
description: "How to install and update AYON addons safely: pipeline releases, single addons, testing in staging, going live and rolling back."
help_article: [4644998, 5135604, 7772807]
---

# Install and update addons

An update should never be something your artists notice. The trick is to prepare it next to what they're using, and switch when you're sure.

## How it fits together

An **addon** is one feature, such as the Maya integration. A **bundle** says which version of each addon belongs together. And one bundle is marked **Production**: that's what everybody uses.

So installing something doesn't change anything yet. It just lies on the server until a bundle uses it.

![The Bundles page](../../reference/web-ui/assets/studio-bundles/page.webp)

## Update everything

This is what you'll do most of the time. Ynput publishes **releases**, in which all the versions have been tested together.

Open the menu in the top right corner and choose **Update Pipeline**. Your current applications are already selected. Click **Confirm**, and wait for the download.

![Installing a pipeline release](../../reference/web-ui/assets/install-pipeline-release/overview.png)

You now have a new bundle, and production hasn't changed.

## Update or add a single addon

Press `M` twice to open the **Market**, find the addon and click **Install** or **Update**. The new version is ready at once. Restart the server only if AYON asks you to.

Then press `B` twice, select your production bundle and choose **Duplicate and edit**. Set the new version, and create the bundle.

AYON warns you if two versions don't go together. Take it seriously.

:::tip Some addons are quicker

Addons that only run on the server, and not on the workstations, can be changed right in the production bundle. AYON lets you pick another version there if it's possible.

If your server is connected to Ynput Cloud, updates of these addons can also arrive by themselves during the night, right in the production bundle and with your settings. See [Automatic updates of server addons](../../reference/server/bundles.md#automatic-updates-of-server-addons).

:::

## Test it

Select the new bundle and set it to **Staging**. AYON offers to **copy the settings** from production. Say yes. Otherwise, you'd be testing with the default settings.

Now start the launcher in staging mode on one workstation. The icon in the tray is orange. Do what an artist does: start an application, load something, publish something. Better still, ask an artist to do it for a day.

Staging and production have separate settings, so you can try out changes there too.

## Go live

Pick a calm moment, and not Friday afternoon. Select the bundle and set it to **Production**. If you changed settings in staging, copy them along.

Workstations get the new versions when their launcher restarts. It tells the artists by itself.

Services have to match. If you use the ftrack, Flow or Kitsu services, create them again with the new addon version.

## Go back

If something's wrong, set the **old** bundle to Production again. That takes seconds, so never delete it right away. When you're sure, archive it.

## Learn more

- [Bundles](../../reference/server/bundles.md): how a workstation picks its bundle, and what changes when you switch.
- [Market](../../reference/web-ui/market.md): every button and filter.
