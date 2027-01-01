---
title: Core UI library
sidebar_label: UI library
description: "The Qt widget library of the AYON core addon (ayon_core.ui): the AYON style, a first window, variants defined in ayon_style.json, the paginated table model and its fetch callbacks, and the components by module."
verified: 2026-12-31
sources:
  - https://github.com/ynput/ayon-core/tree/1.11.0/client/ayon_core/ui
  - https://github.com/ynput/ayon-core/blob/1.11.0/client/ayon_core/ui/style_types.py
  - https://github.com/ynput/ayon-core/blob/1.11.0/client/ayon_core/ui/variants.py
  - https://github.com/ynput/ayon-core/blob/1.11.0/client/ayon_core/ui/components/table_model.py
---

# Core UI library

`ayon_core.ui` is the Qt widget library of the [core addon](../../reference/addons/core/index.md): AYON-styled widgets, data models and helpers for building desktop tools that look like the AYON web app. It brings its own Qt style, so the tools keep their look inside host applications that set stylesheets of their own.

It contains:

- **The AYON style**: a `QStyle` (`AYONStyle`) and the style data it reads, with the colors, fonts and the look of each widget.
- **Components**: buttons, form controls, containers, cards, entity widgets, filters and tags.
- **Views and models**: a paginated table model, a lazy tree model and their views, for data fetched from the server page by page.
- **A task queue**: helpers that run fetches off the UI thread, so models and views stay responsive.

Icons are names of [Material Symbols](https://fonts.google.com/icons), drawn by the `qtmaterialsymbols` package that ayon-core vendors.

## A first window

```python
from qtpy.QtWidgets import QApplication

from ayon_core.ui.style_types import get_ayon_style
from ayon_core.ui.components.buttons import AYButton
from ayon_core.ui.components.container import AYContainer
from ayon_core.ui.components.label import AYLabel

app = QApplication([])
app.setStyle(get_ayon_style())

container = AYContainer(
    layout=AYContainer.Layout.VBox,
    variant=AYContainer.Variants.Low,
    layout_margin=10,
    layout_spacing=8,
)
container.add_widget(
    AYButton("Run", variant=AYButton.Variants.Filled, icon="play_arrow")
)
container.add_widget(
    AYLabel("Ready", icon="check_circle", icon_color="#60c689")
)

container.show()
app.exec()
```

`get_ayon_style()` returns one `AYONStyle` for the whole process and parents it to the `QApplication`, so it outlives the widgets that use it.

## Variants

A variant is a version of a component with a different look, like the variants of the AYON web app's React components: `AYButton.Variants.Filled`, `AYButton.Variants.Danger` or `AYContainer.Variants.Low`, for example. They work like preset stylesheets.

Variants are defined in two files of `client/ayon_core/ui/`:

- `ayon_style.json`: the style data. Global values such as the base font and the palette, and for each base Qt class the variants with their look.
- `variants.py`: enums of all variants in `ayon_style.json`, one per base class, such as `QPushButtonVariants` and `QFrameVariants`. A component exposes its enum as `Variants`.

`variants.py` is generated from `ayon_style.json`. After a change to the JSON file, run it to update the enums; it prints a summary of the changes:

```bash
uv run python -m client.ayon_core.ui.variants
```

## Paginated table model

`PaginatedTableModel` (`components/table_model.py`) loads rows page by page through a fetch callback, as a flat table or as a tree whose children are fetched when a row is expanded.

```python
def fetch_page(
    page: int,
    page_size: int,
    sort_key: str | None,
    descending: bool,
    parent_id: str | None,
) -> list[dict]:
    ...
```

`parent_id` is `None` for the top level, and the ID of the parent row when its children are fetched. An optional batch callback fetches the children of several rows in one call: the child fetches requested in one pass of the event loop are collected and sent together.

```python
from ayon_core.ui.components.table_model import BatchFetchRequest


def fetch_page_batch(
    requests: list[BatchFetchRequest],
) -> dict[str | None, list[dict]]:
    ...
```

- **Arguments of the model**: `fetch_page`, `fetch_page_batch`, `columns` (a list of `TableColumn`, or `None` to infer them from the rows), `page_size` (50 by default) and `no_async`.
- **`reset_data()`** clears the model and fetches from the first page again, for example when the project, the folder or a filter changes.
- **`no_async=True`** fetches on the calling thread instead of the task queue, which keeps tests free of thread and paint timing issues.

## Components

All modules are in `client/ayon_core/ui/components/`.

<TableFilter columns={["Group"]} placeholder="Search the components">

| Group | Module | Main classes |
|---|---|---|
| <Chip label="Core widgets" /> | `buttons.py` | `AYButton`, `AYButtonMenu` |
| <Chip label="Core widgets" /> | `check_box.py` | `AYCheckBox` |
| <Chip label="Core widgets" /> | `combo_box.py` | `AYComboBox`, `AYComboBoxModel` |
| <Chip label="Core widgets" /> | `searchable_combo_box.py` | `AYSearchableComboBox` |
| <Chip label="Core widgets" /> | `line_edit.py` | `AYLineEdit` |
| <Chip label="Core widgets" /> | `text_edit.py` | `AYTextEdit` |
| <Chip label="Core widgets" /> | `text_box.py` | `AYTextBox`, `AYTextEditor` |
| <Chip label="Core widgets" /> | `markdown_edit.py` | `AYMarkdownEdit` |
| <Chip label="Core widgets" /> | `spinbox.py` | `AYSpinBox` |
| <Chip label="Core widgets" /> | `slider.py` | `AYSlider`, `AYSliderBar` |
| <Chip label="Core widgets" /> | `page_button.py` | `AYPageButton` |
| <Chip label="Core widgets" /> | `option_action.py` | `AYMenu`, `AYOptionalMenu`, `AYOptionalAction` |
| <Chip label="Core widgets" /> | `progress_bar.py` | `AYProgressBar` |
| <Chip label="Core widgets" /> | `skeleton.py` | `AYSkeletonLoader` |
| <Chip label="Core widgets" /> | `empty_placeholder.py` | `AYEmptyPlaceholder` |
| <Chip label="Core widgets" /> | `label.py` | `AYLabel` |
| <Chip label="Core widgets" /> | `frame.py` | `AYFrame` |
| <Chip label="Core widgets" /> | `container.py` | `AYContainer` |
| <Chip label="Core widgets" /> | `scroll_area.py` | `AYScrollArea`, `AYScrollBar` |
| <Chip label="Views and models" /> | `table_model.py` | `PaginatedTableModel`, `TableColumn`, `BatchFetchRequest` |
| <Chip label="Views and models" /> | `table_view.py` | `AYTableView`, `AYTableHeader` |
| <Chip label="Views and models" /> | `header_view.py` | `AYHeaderView` |
| <Chip label="Views and models" /> | `table_filter.py` | `AYTableFilter`, `AYTableFilterProxyModel` |
| <Chip label="Views and models" /> | `tree_model.py` | `LazyTreeModel`, `TreeNode` |
| <Chip label="Views and models" /> | `tree_view.py` | `AYTreeView` |
| <Chip label="Views and models" /> | `card_view.py` | `AYCardView` |
| <Chip label="Views and models" /> | `views/` | Saved views: selecting, editing and storing them |
| <Chip label="Entities and content" /> | `entity_card.py` | `AYEntityCard` |
| <Chip label="Entities and content" /> | `entity_path.py` | `AYEntityPath`, `AYEntityPathSegment` |
| <Chip label="Entities and content" /> | `entity_thumbnail.py` | `AYEntityThumbnail` |
| <Chip label="Entities and content" /> | `activity_stream.py` | `AYActivityStream` |
| <Chip label="Entities and content" /> | `comment.py` | `AYComment` and the comment widgets |
| <Chip label="Entities and content" /> | `comment_completion.py` | Completion of mentions in comments |
| <Chip label="Entities and content" /> | `gallery_dialog.py` | `GalleryDialog` |
| <Chip label="Entities and content" /> | `user_image.py` | `AYUserImage` |
| <Chip label="Entities and content" /> | `user_avatars.py` | `UserAvatarCache` |
| <Chip label="Filters, tags and selection" /> | `filter.py` | `AYFilter`, `AYFilterByCategory`, `FilterItem` |
| <Chip label="Filters, tags and selection" /> | `filterable_list.py` | `FilterableList` |
| <Chip label="Filters, tags and selection" /> | `tag.py` | `AYTag` |
| <Chip label="Filters, tags and selection" /> | `tag_selector.py` | `AYTagSelector`, `TagData` |
| <Chip label="Filters, tags and selection" /> | `dropdown.py` | `AYDropdownPopup` |
| <Chip label="Filters, tags and selection" /> | `order.py` | `AYOrder` |
| <Chip label="Layouts and utilities" /> | `layouts.py` | `AYHBoxLayout`, `AYVBoxLayout`, `AYGridLayout`, `AYFlowLayout` |
| <Chip label="Layouts and utilities" /> | `task_queue.py` | `AsyncTaskQueue`, `AsyncTask` |
| <Chip label="Layouts and utilities" /> | `task_queue_monitor.py` | `AsyncTaskQueueMonitor` |
| <Chip label="Layouts and utilities" /> | `time_sliced_job.py` | `TimeSlicedJob` |
| <Chip label="Layouts and utilities" /> | `checkbox_handler.py` | `CheckboxHandler`: Markdown check boxes in a `QTextEdit` |
| <Chip label="Layouts and utilities" /> | `screenshot_capture.py` | `ScreenshotHandler`, `ScreenMarquee`: capturing a region of the screen |

</TableFilter>

The visual tests of the components are described in [Core UI tests](core-ui-testing.md).

## Related

- [Core addon](../../reference/addons/core/index.md)
- [Core UI tests](core-ui-testing.md)
- [Host integration and pipeline plugins](../addon-development/host-integration.md)
