---
title: Slicer
description: "The slicer of the AYON web app: the panel on the left of the Overview, Task progress and Products pages that filters the page by folder hierarchy, and with the Power Pack by assignee, status, type, attribute or list, in one or several panels; the slice types per page, counts, search, filtering and sorting the folder tree, hiding empty rows, split panels and the right-click menu of the hierarchy."
verified: 2026-12-31
ui_purpose: "Filters a project page by folder, assignee, status, type, attribute or list."
ui_location: "Left side of the Overview, Task progress and Products pages"
ui_access: "Users with access to the project; slice types other than Hierarchy need the Power Pack"
sources:
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/context/slicer/SlicerContextInstance.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/components/Slicer.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/components/SlicerPanel.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/components/SlicerDropdownFallback.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/hooks/useSlicerRemotes.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/hooks/useSlicerCounts.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/hooks/useTableDataBySlice.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Slicer/hooks/useHierarchyContextMenuItems.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/NewEntity/util/entityDefinitions.ts
---

# Slicer

<PageInfo />

![The Overview of wing_it with the slicer split in two panels (split panels and the Assignee slice type are Power features): Hierarchy at the top with the sequence 020_tryout selected, and Assignee below with Akshitha Singh selected and a count next to each user; the table shows only the shots of 020_tryout that have tasks assigned to her](assets/slicer/page.webp)

The slicer is the panel on the left of the Overview, Task progress and Products pages. It filters what the page shows: selecting a folder shows only the entities inside it, and selecting an assignee or a status shows only the matching ones. It looks like the [project list](project-list.md) of Home and the Inbox, which selects projects instead; the slicer is the one whose header is a slice type such as **Hierarchy**. The slice type is kept in the page's [view](views.md).

## Slice types and panels

### Slice types

The dropdown in the header chooses what the slicer lists. Without the Power Pack, only **Hierarchy**, the folder tree of the project, is available; the other slice types are marked with a lightning icon and open the Power Pack dialog, see [More slice types](#more-slice-types). The [Reports](../addons/reports/index.md) addon has a slicer of its own.

## Controls and interactions

<Columns widths="65 35">
<Column>

| Control | What it does |
|---|---|
| Slice type dropdown | Chooses the slice type. On the Overview and Products pages, its last entry, **Split slicer**, adds a panel. |
| `...` | Opens **Search Folders** (or the search of the slice type), **Split slicer**, **Filter folders**, **Sort** and **Hide empty rows**. |
| Search button (tooltip **Search** and the subject, such as **Search Folders**) | Opens a search field. A row also matches through the names of its parent folders, so a shot can be found by its sequence. The page is then filtered as if all matching rows were selected; selecting rows among them narrows it further. |
| Split button (tooltip **Split slicer**) | Overview and Products: adds a panel, see [Split panels](#split-panels). Without the Power Pack, its tooltip reads **Power feature - Slicer** and it opens the Power Pack dialog. |
| Click a row | Filters the page by it. `Ctrl`/`Cmd` + click or `Shift` + click selects several. |
| Arrow of a folder | Expands or collapses it. |
| **Filter folders** (`...`) | With **Hierarchy**, opens a filter bar above the tree for the folder type, status, tags and attributes of the folders. The tree keeps the matching folders and the folders above them. An active filter shows as a button in the header. |
| **Sort** (`...`) | Sorts the rows, ascending or descending: **Hierarchy** by **Name** or by a folder attribute under **Folder attributes** (folders without a value go last), lists by **Name**, **Created** or **Updated**, and other slice types by **Name** or in the order of the project anatomy or the attribute. |
| **Hide empty rows** (`...`) | With a slice type that shows counts, hides the rows that count 0. Selected rows stay, and a search looks through the hidden rows too. **Show empty rows** in the header brings them back. |

</Column>
<Column>

![The more menu of the slicer with Search Folders, Split slicer and Sort](assets/slicer/more-menu.png)

</Column>
</Columns>

### Right-click menu

With **Hierarchy**, right-clicking a folder offers, depending on the page and the user's permissions:

| Entry | What it does |
|---|---|
| **Show details** (`Alt` + click) | Opens the [details panel](details-panel.md) of the row. |
| **Open in viewer** | Opens the [web viewer](web-viewer.md). |
| **Expand all children**, **Collapse all children** | Opens or closes the whole branch. |
| **Rename label** (`R`) | Edits the label in place. |
| **Move** | Moves the selected folders to another folder. |
| Add to list | Adds the selection to a [list](production-tracking/lists.md). |
| **Upload version** | Opens the [Upload version](dialogs/upload-version.md) dialog. |
| **Create folder**, **Create task** | Creates a folder or task inside the selected folders. |
| **Delete** | Deletes the selection after a confirmation. |

Addons can add entries of their own to the right-click menu and to the `...` menu.

## <Icon name="power-pack" /> Power features

These features need the [Power Pack](../addons/power-pack/index.md) and a license.

### More slice types

With the Power Pack, the dropdown offers more slice types than **Hierarchy**:

| Page | Slice types |
|---|---|
| [Overview](production-tracking/overview.md) | **Hierarchy**, **Assignee**, **Status**, **Task type**, **Lists**, and one entry per attribute with a fixed list of values |
| [Task progress](production-tracking/task-progress.md) | **Hierarchy**, **Assignee**, **Status**, **Task type** |
| [Products](production-tracking/products.md) | **Hierarchy**, **Task assignee**, **Version status**, **Version author**, **Product type**, **Task type**, **Lists** |

<Columns widths="65 35">
<Column>

| Slice type | Lists |
|---|---|
| **Hierarchy** | The folder tree of the project |
| **Assignee**, **Task assignee** | **No assignees**, **Some assignees**, and the users of the project |
| **Status**, **Version status** | The task or version statuses of the project |
| **Task type**, **Product type** | The types used in the project |
| **Version author** | The users of the project |
| **Lists** | The [lists](production-tracking/lists.md) of the project |
| Attributes | The values of the attribute, for example **Priority** |

</Column>
<Column>

![The slice type dropdown of the Overview with Hierarchy, Assignee, Status, Task Type, Lists, Priority, Difficulty Level, Pizza Toppings and Split slicer](assets/slicer/slice-types.png)

</Column>
</Columns>

The rows of these slice types show how many entities on the page match each value, within the selection of the other panels; **Lists**, and **Task type** on the Products page, have no counts. In the screenshot at the top of the page, Akshitha Singh has 10 tasks in 020_tryout.

### Split panels

On the Overview and Products pages, **Split slicer** adds a panel below the first, with its own slice type, for example **Hierarchy** above **Assignee**. The selections of all panels apply together. Each panel then has a collapse arrow on the left of its header (**Collapse panel**), and the added ones a close button (**Remove panel**).

## Related

- [Project list](project-list.md)
- [Overview](production-tracking/overview.md)
- [Task progress](production-tracking/task-progress.md)
- [Products](production-tracking/products.md)
- [Views](views.md)
- [Power Pack](../addons/power-pack/index.md)
