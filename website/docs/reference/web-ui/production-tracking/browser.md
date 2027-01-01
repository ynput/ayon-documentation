---
title: Browser page (deprecated)
sidebar_label: Browser (deprecated)
description: "The deprecated Browser page of a project, replaced by the Products page: the folder hierarchy and task list on the left, the products of the selected folders with their latest version in a list, card or grouped view, the version and status dropdowns, column selection, the context menu and how the tab is enabled."
verified: 2026-12-31
ui_purpose: "The deprecated page that lists the products and versions of a project folder by folder. Replaced by Products."
ui_location: "Project tab row > Browser, when the legacy browser is enabled on the server"
ui_url: "/projects/<project>/browser"
ui_access: "Users with access to the project; the tab is hidden unless enabled"
sources:
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/ProjectPage/ProjectPage.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/BrowserPage/BrowserPage.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/BrowserPage/Products/Products.jsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/BrowserPage/Products/ViewModeToggle.jsx
---

# Browser page (deprecated)

<PageInfo />

![The Browser page of wing_it: the shot 010_0010 selected in the hierarchy with its tasks below, its five products in the list view with status, type, task, folder, version and date, and the details panel of renderLightingMain v004 on the right](../assets/browser/page.webp)

The Browser lists the products published to a project, folder by folder, each with its latest version. It is deprecated and no longer developed: the [Products](products.md) page replaces it. Its tab is shown only when the server's frontend flags include `enable-legacy-version-browser`; the page URL still opens without it.

## Folders and products

| Region | Contents |
|---|---|
| Left | The folder hierarchy, with **Filter folders** and **Folder types**, and the task list of the selected folders below it |
| Middle | The products of the selected folders. The icon of a product has the highlight color of its task when that task is selected |
| Right | The [details panel](../details-panel.md) of the selected product or version |

The product list has the columns **Product**, **Version status**, **Product type**, **Task**, **Folder**, **Version**, **Created at**, **Author** and **Frames**. **Folder** is shown by default only when several folders are selected. The columns sort with a click on their header. The **Version status** cell changes the status of the shown version, and the **Version** cell switches which version of the product is shown.

## Controls and interactions

| Control | What it does |
|---|---|
| **Filter products** | Filters the products by text. A comma separates several filters, and `!` excludes: `!image, render` |
| **Task types** | Shows only products of tasks of the chosen types. **Filter products by task** on the [Workfiles](workfiles.md) task menu sets it too |
| **Columns** | Shows or hides columns; **Hide column** on a column header does the same |
| View buttons | **List View**, **Card View** (thumbnails) and **Grouped View** (cards grouped by product type). **Card View** is disabled when several folders are selected |

- `Spacebar` opens the selected version in the [web viewer](../web-viewer.md).
- The right-click menu of a product has **Open in viewer**, **Upload version** (for one product), a disabled **Add to list (deprecated)**, **Product detail**, **Version detail** and, for one product, **Delete version**.

## Related

- [Products and versions](products.md)
- [Workfiles](workfiles.md)
- [Details panel](../details-panel.md)
