---
title: Core UI tests
sidebar_label: UI tests
description: "Visual regression tests of the core addon's UI library (ayon_core.ui): running them headless, how test classes and steps become snapshots, writing a test for a component, updating reference images, and the viewers for failed comparisons and reference images."
verified: 2026-12-10
sources:
  - https://github.com/ynput/ayon-core/tree/1.10.13/tests/client/ayon_core/ui
  - https://github.com/ynput/ayon-core/blob/1.10.13/tests/client/ayon_core/ui/widget_test.py
  - https://github.com/ynput/ayon-core/blob/1.10.13/tests/client/ayon_core/ui/test_visual.py
  - https://github.com/ynput/ayon-core/blob/1.10.13/tests/client/ayon_core/ui/visual_utils.py
  - https://github.com/ynput/ayon-core/blob/1.10.13/pyproject.toml
---

# Core UI tests

The components of the [Core UI library](core-ui.md) are checked with **visual regression tests**: each test draws a widget, takes a screenshot of it and compares it, pixel by pixel, with a reference image kept in the repository. The tests run headless, with Qt's offscreen platform, so they need no display.

They are part of the ayon-core test suite, which is set up and run as described in [Pipeline testing](../pipeline-testing.md). The `test` extra of `pyproject.toml` brings `pytest-qt` and `pytest-regressions[image]`, which the UI tests use.

## Running the tests

In a clone of ayon-core, after `uv sync --extra test`:

```bash
uv run pytest tests/client/ayon_core/ui/
```

| Option | What it does |
|---|---|
| `--force-regen` | Saves the screenshots as the new reference images, for a new test or an intended change of a component's look. With `-k <TestClass>`, only for that test. |
| `--show-images` | After the run, opens a window with every failed comparison, see [Failed comparisons](#failed-comparisons). It does nothing when all tests pass. |

## How the tests are built

```text
tests/client/ayon_core/ui/
├── conftest.py      # sets QT_QPA_PLATFORM=offscreen before Qt is imported
├── test_visual.py   # finds the test classes and makes the pytest tests
├── widget_test.py   # the WidgetTest base class
├── visual_utils.py  # capture_widget() and the image viewers
├── components/      # one test_<component>.py per component
├── utils/           # shared helpers
└── test_visual/     # the reference images, in the repository
```

`test_visual.py` imports every `test_*.py` module of `components/` and collects its `WidgetTest` subclasses. For each class it makes:

- **`test_initial`**: a screenshot of the widget as built, before any step.
- **`test_steps`**: one test per step, with the steps applied one after the other up to that step.

The reference images are named `{ClassName}_{index:02d}_{step_name}.png`: `00` is the initial state, and the next numbers follow the steps in order. For example, `ButtonTest_00_initial.png` and `ButtonTest_01_check_all.png`, after the step `check_all`.

`capture_widget(widget)` in `visual_utils.py` draws the widget with `widget.grab()`, which works without a visible window, and the PNG is compared by `image_regression` of pytest-regressions.

## Writing a test for a component

1. Create `tests/client/ayon_core/ui/components/test_<component>.py`.
2. Subclass `WidgetTest` and implement `build()`, and `steps()` when the widget changes state.

```python
# tests/client/ayon_core/ui/components/test_my_widget.py
from qtpy.QtWidgets import QWidget
from widget_test import WidgetTest
from ayon_core.ui.components.my_widget import AYMyWidget


class MyWidgetTest(WidgetTest):
    size = (600, 400)   # widget size in pixels
    tolerance = 0.0     # per-pixel difference allowed, 0.0 to 1.0

    def build(self) -> QWidget:
        self._widget = AYMyWidget()
        return self._widget

    def enabled(self) -> None:
        self._widget.setEnabled(True)

    def disabled(self) -> None:
        self._widget.setEnabled(False)

    def steps(self):
        return [self.enabled, self.disabled]
```

3. Make its reference images:

   ```bash
   uv run pytest tests/client/ayon_core/ui/test_visual.py -k MyWidgetTest --force-regen
   ```

4. Commit the new PNG files of `tests/client/ayon_core/ui/test_visual/`.

| `WidgetTest` member | What it is |
|---|---|
| `size` | Width and height of the widget, set before the first screenshot. `(800, 600)` by default. |
| `tolerance` | Per-pixel difference allowed, passed to `image_regression.check()`. `0.0` by default. |
| `build()` | Required. Creates and returns the widget. Keep the parts that the steps change as attributes. |
| `steps()` | The functions that change the widget, in order. Each one is followed by a screenshot. Empty by default: only the initial screenshot. |
| `wait_loaded(qtbot)` | Called after the widget is shown and after each step, before the screenshot. Override it for widgets that load data: `QApplication.processEvents()` for models with `no_async=True`, `qtbot.waitUntil(...)` for asynchronous ones. Does nothing by default. |
| `cleanup(step_name)` | Called after each step, before the next one, for example to close a popup menu. Does nothing by default. |

## Failed comparisons

<Columns widths="55 45">
<Column>

With `--show-images`, a window opens after the run with each failed comparison. It runs in its own process without the offscreen platform, so it shows on the screen. Each comparison has its test name, a **Show reference** switch between the new screenshot and the reference image, and **Accept test**, which copies the new screenshot over the reference image in `test_visual/` and then turns itself off.

</Column>
<Column>

![The Image Comparison window for the failed test checkbox initial: a Show reference switch, an Accept test button and the screenshot of the check boxes](assets/core-ui-testing/show-images.webp)

</Column>
</Columns>

## Reference images

All reference images can be looked at without running the tests, in the same viewer with a search field:

```bash
uv run python tests/client/ayon_core/ui/visual_utils.py --show-refs
```

<div style={{maxWidth: "50%"}}>

![The Image Comparison window with all reference images: a search field, then ButtonMenuTest and ButtonTest images with their names, each with Show reference and Accept test](assets/core-ui-testing/show-refs.webp)

</div>

## Related

- [Core UI library](core-ui.md)
- [Pipeline testing](../pipeline-testing.md)
- [Core addon](../../addons/essentials/core/index.md)
