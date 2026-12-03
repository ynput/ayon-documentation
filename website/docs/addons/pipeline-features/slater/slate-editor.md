---
title: Slate Editor
sidebar_label: Slate Editor
description: "The Slate Editor of the AYON Slater addon: a desktop tool that designs slate layouts on a canvas with text, lines, images, color bars and rectangles, the Selected Item and Preferences panel, template keys with suggestions and preview, the Apply Colorspace option of images, the File, Edit and View menus, the toolbar and the keyboard shortcuts."
addon: slater
addon_repo: ayon-slater
addon_version: 1.0.7
addon_flags: [licensed, power-feature]
addon_private: true
verified: 2026-12-03
ui_purpose: "Designs slate layouts on a canvas, previews them with the data of a context, and uploads them to the AYON server as slate templates."
ui_location: "Web action Slate Editor (category Desktop tools) on a project, folder or task; the same action in the Launcher window"
ui_access: "Every user who can open the project"
sources:
  - https://github.com/ynput/ayon-slater/tree/1.0.7/client/ayon_slater/slate_editor
---

# Slate Editor

<PageInfo />

![The Slate Editor with a layout of a show name, version, date, product type and notes on the left, a thumbnail with color bars and vendor, asset, episode, sequence, scene and frames on the right, the AYON logo at the bottom right, the Preferences tab on the right, and the toolbar with Add Text, Add Line, Add Image, Add ColorBar, Add Rect, Show Grid, Preview and 1080p at the bottom](assets/slate-editor/slate-editor.png)

The Slate Editor of the [Slater addon](index.md) is a desktop tool that designs slate layouts: a canvas of text, lines, images, color bars and rectangles, filled with production data through template keys. A layout is saved as a JSON file, and uploaded to the AYON server as a slate template, which the [Extract Slates](settings.md#extract-slates) settings select for publishing. The context the editor is opened for, a project, folder or task, gives the data of the preview. How slates are rendered on publish is described in [Publishing](index.md#publishing).

## Canvas

The canvas shows the slate at its resolution, chosen in the menu at the bottom right: `720p` (1280x720), `1080p` (1920x1080, the default) or `4K UHDTV` (3840x2160). **Add Resolution** in the View menu adds a custom width and height to that menu. A grid helps to align items; it is shown with **Show Grid**.

### Layout items

| Item | What it draws |
|---|---|
| **Text** | A text, with template keys in curly braces, see [Template keys](#template-keys). |
| **Line** | A straight line. |
| **Image** | An image from a file path, or from a template key such as `{thumbnail}`, see [Colorspace of images](#colorspace-of-images). |
| **ColorBar** | A color bar image. |
| **Rect** | A rectangle. |

### Selected Item panel

<Columns widths="60 40">
<Column>

Selecting an item on the canvas shows its properties on the **Selected Item** tab on the right:

| Item | Properties |
|---|---|
| Text | **Text**, **Align**, **max_width**, **Font**, **Style**, **Color**, **Opacity**, **Rotation**, **Scale**, **z_value** |
| Line | **Color**, **Opacity**, **Length**, **Width**, **Rotation**, **z_value** |
| Image, ColorBar | **Image** (a path, with a file browser), **Keep aspect ratio**, **Width**, **Height**, **Opacity**, **z_value**, **blur_radius**, **Apply Colorspace** |
| Rect | **Color**, **Opacity**, **Width**, **Height**, **Rotation**, **Scale**, **z_value** |

**z_value** sets which item is drawn on top of another: a higher value is in front.

</Column>
<Column>

![The Selected Item tab of an Image Item: Image set to {thumbnail} with a folder button, Keep aspect ratio on, Width 730, Height 411, Opacity 1.00, z_value 0.00, blur_radius 0 and Apply Colorspace on](assets/slate-editor/properties-panel.png "Selected Item")

</Column>
</Columns>

### Preferences panel

The **Preferences** tab sets the **background color** of the slate, the **Grid Size** and **Grid Opacity**, and the **Default Font** and **Style** of new text items.

### Template keys

<Columns widths="60 40">
<Column>

Text and image items can hold template keys in curly braces, such as `{project[name]}`, `{task[name]}`, `{folder[path]}`, `{product[name]}`, `{version}`, `{fps}`, `{frames}`, `{timecode}`, `{studio[name]}`, `{user[name]}` and `{thumbnail}`. Typing `{` in the **Text** field lists the supported keys, and the list narrows while typing. Keys of a data structure that the list doesn't offer can be written as `{custom[...]}`. When slates are generated on publish, the keys are replaced with the data of the publish, see [Template keys](index.md#template-keys).

</Column>
<Column>

![The key suggestions of the Text field: typing { lists task[name], task[type], task[short] and attributes of the task entity](assets/slate-editor/key-suggestions.png "Key suggestions")

</Column>
</Columns>

![The Slate Editor with the Preview off: the layout shows the template keys, such as {version}, {submission_date}, {product[name]}, {thumbnail}, {studio[name]}, {folder[name]}, {frames} and {studio_logo}, while a text item is being edited with the key suggestions open on the right](assets/slate-editor/template-keys.png)

### Preview

With **Preview** on, the template keys are replaced with the values of the context the editor was opened for, and images such as `{thumbnail}` are loaded. A key that can't be resolved stays as typed, such as `{description}` in the screenshot.

![The Slate Editor with Preview on: the keys are filled with AY_CG_demo, V002, 2023-08-24, modelMain, Yn Studios, robot and 1-50 (50), the thumbnail of the robot asset is shown, and the keys that can't be resolved, such as {description} and {episode}, stay as typed](assets/slate-editor/preview.png)

### Colorspace of images

<Columns widths="55 45">
<Column>

**Apply Colorspace** on an image item converts the image to the colorspace of the review media when the slate is rendered on publish, so the image matches the frames that follow the slate. Turn it off for an image that already has the right colorspace, such as a thumbnail made from the review. **blur_radius** can be set only while **Apply Colorspace** is off.

</Column>
<Column>

![An image item selected on the canvas, with the Selected Item tab and the Apply Colorspace switch on, marked by an arrow](assets/slate-editor/apply-colorspace.png "Apply Colorspace")

</Column>
</Columns>

## Controls and interactions

### Opening the Slate Editor

<Columns widths="50 50">
<Column>

![The details panel of the robot asset in the Overview with its actions menu open: Slate Editor in the Desktop tools category, above Tray Publisher](assets/slate-editor/web-action.png "From the web app")

</Column>
<Column>

![The Launcher window with the robot asset and the Lookdev task selected, and Slate Editor among the actions at the bottom](assets/slate-editor/launcher-action.png "From the Launcher window")

</Column>
</Columns>

The **Slate Editor** action, in the **Desktop tools** category on a project, folder or task, opens the editor for that context through the AYON launcher, see [Web app actions run on the workstation](../../../pipeline/launcher.md#web-app-actions-run-on-the-workstation). The Launcher window offers the same action for the selected folder and task. The editor can also be started with the `launch` command, see [Command line](index.md#command-line).

### Toolbar

| Control | What it does |
|---|---|
| **Add Text**, **Add Line**, **Add Image**, **Add ColorBar**, **Add Rect** | Add an item to the canvas. |
| **Show Grid** | Shows or hides the grid. |
| **Preview** | Replaces the template keys with the values of the context, see [Preview](#preview). |
| Resolution menu | The resolution of the slate, see [Canvas](#canvas). |

### File menu

| Entry | What it does |
|---|---|
| **Download Layout...** | Opens a slate template stored on the AYON server. |
| **Upload Layout...** | Stores the layout on the AYON server as a slate template. Only uploaded templates can be selected in the [Extract Slates](settings.md#extract-slates) settings. |
| **Delete Layout...** | Deletes a slate template from the AYON server. |
| **Load Layout...** | Opens a layout from a local JSON file or from pasted JSON. |
| **Save Layout**, **Save Layout As...** | Save the layout as a local JSON file. |
| **Save Slate As...** | Renders the slate, with the preview values, and saves it as an image. |
| **Quit** | Closes the editor. |

### Edit and View menus

- **Edit**: **Undo**, **Redo**, **Duplicate Selected**, **Delete Selected** and **Clear Scene**.
- **View**: **Add Resolution**, **Frame Selected**, **Frame All**, **Show Grid**, and **print json**, which prints the layout as JSON to the console.

### Keyboard shortcuts

The keyboard shortcuts of the Slate Editor window:

| Keys | Action |
|---|---|
| `Ctrl+S` | Save Layout |
| `Ctrl+Shift+S` | Save Layout As |
| `Ctrl+Alt+S` | Save Slate As |
| `Ctrl+Q` | Quit |
| `Ctrl+Z`, `Ctrl+Shift+Z` | Undo, Redo |
| `Ctrl+D` | Duplicate Selected |
| `Delete`, `Backspace` | Delete Selected |
| `G` | Show or hide the grid |
| `F` | Frame Selected |
| `A` | Frame All |
| `J` | print json |

## Related

- [Slater addon](index.md)
- [Slater settings](settings.md)
- [Review media](../../../pipeline/publishing.md#review-media)
