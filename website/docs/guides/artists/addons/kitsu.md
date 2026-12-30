---
title: "Working with Kitsu"
sidebar_label: "Kitsu"
description: "How to use Kitsu with AYON as an artist: log in to Kitsu from the AYON tray, and how your publish comment and reviews are sent to Kitsu as notes and previews."
icon: kitsu
help_article: 6394498
---

# Working with Kitsu

## Login to Kitsu in AYON Tray

1. Launch AYON, the `Kitsu Credentials` window will open automatically, if not, or if you want to log-in with another account, go to systray AYON icon and click on `Kitsu Connect`.
2. Enter your credentials and press *Ok*:

   ![kitsu-login](assets/kitsu/kitsu-01.webp)

:::note

In Kitsu, All the publish actions executed by `pyblish` will be attributed to the currently logged-in user.

:::

## Integrate Kitsu Note and Review

If they are enabled in Kitsu addon settings.

- Your publish comment will be used as Kitsu note.
- When publishing a Review or Render, publisher can upload them to kitsu.

:::note

Notes:

- Depending on the kitsu addon configuration, publisher also can update the task status.
- Admins are able to configure `Custom Comment Template`, [learn More](../../../addons/kitsu/index.md).

:::

| Publish Comment | Kitsu Note and Review |
| --- | --- |
| ![The AYON Publisher with a review product and a comment](assets/kitsu/publish-comment.webp) | ![The task in Kitsu with the published review and the comment](assets/kitsu/note-and-review.webp) |

## Learn more

- [Kitsu addon](../../../addons/kitsu/index.md): what the addon adds and how it is set up.
