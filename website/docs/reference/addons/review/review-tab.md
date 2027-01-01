---
title: Review tab
sidebar_label: Review tab
description: "The Review tab that the Review addon adds to AYON projects: the list of review sessions, the session window with its player (viewer, annotation toolbar, clip timeline, control row and session timeline in Timeline and Clips modes) and panels, synchronized sessions with a presenter, guest access by invitation or open link with comments and approvals, and the player controls, view buttons, annotation tools, comparison and keyboard shortcuts."
addon: review
addon_repo: ayon-review
addon_version: 1.1.4
addon_flags: [licensed]
addon_private: true
verified: 2026-12-31
ui_purpose: "Lists the review sessions of a project and plays them back in a frame-accurate player, with annotations, comparison, synchronized sessions and guest access."
ui_location: "Project tab row > Review"
ui_url: /projects/<project_name>/reviews
ui_access: "Users of the project, with a license that includes Review; guests see only the sessions shared with them"
sources:
  - https://github.com/ynput/ayon-review/tree/1.1.4/frontend/src
  - https://github.com/ynput/ayon-player/tree/fa74f08
  - https://github.com/ynput/ayon-player-plugins/tree/affa8f2
  - https://github.com/ynput/annotations/tree/1036c92
---

# Review tab

<PageInfo />

![A review session window: the 020_tryout - ANIM session with Start sync in the header, the Playlist of 19 animation clips on the left, the player showing 020_0090 / reviewAnim / v003 with the annotation toolbar on its right and the control row with Timeline and Clips below it, the session timeline of clip cards at the bottom, and the Feedback tab with the approved version on the right](assets/review-tab/session-window.webp)

The **Review** tab of the [Review addon](index.md) lists the review sessions of a project: the list page, restricted to review session lists, uses the same list table, folders and details panels as the [Lists](../../web-ui/production-tracking/lists.md) page. Other ways to create sessions, from folders, tasks, versions and lists, are listed under [Frontend](index.md#frontend).

## Session list

The **Create review session** command (shortcut `N`) makes a new session. A selected session has an **Open review** button that opens it in a new tab, at `/projects/<project>/reviews/<session id>`, and a selected generic list has a **Create review** button.

A session's items show as cards or as a playlist table with the columns Folder, Product, Version, Task, Status and Author. The item context menu has **Open in viewer** (`Space`), **Show details** (double click), and **Open in products** and **Open in overview**, which open the folder of the clip on those pages; in the table, double-clicking the folder name opens it in Products. The arrow keys move between the items.

## The session window

### Panels

| Panel | Content |
|---|---|
| Player | The current clip with its tools, the control row and the session timeline, see [Player](#player). |
| Playlist | The clips of the session. The header has **Search**, **Add clips** (inserts versions), **Sort by**, **Group by** and **Add section** (adds a named section), all of them also in its menu. Clips can be dragged to reorder. The context menu of a clip has **Focus on this clip**, which plays only the chosen clips until **Back to the full playlist**, **Replace version**, **Version data** (shows the data of the version), **Add to section** and **Remove from list**. The header of a group has a button that focuses on its clips. `,` shows or hides the panel. |
| **Feedback** tab | The details panel of the current version with its comments (the version's [activity feed](../../web-ui/details-panel.md)). With several clips selected in the playlist, it shows all of them. Unsaved annotations are attached to the comment being written. |
| **Share** tab | Access for internal users and the guest sections. Not shown to guests. A session that isn't saved has to be saved first. |
| **People** tab | Who is in the session, see below. |

A clip can switch to another reviewable of the same version, and the choice is stored in the session item. The layout of the panels, and whether looping is on, are remembered per user.

### Player

The player is the center of the session window, where the clips of the session are played, annotated and compared.

| Part | Content |
|---|---|
| Clip header | Above the viewer: a thumbnail and the title of the current clip as folder, product and version (for example `020_0090 / reviewAnim / v003`), and the **Compare** button, see [Annotations and comparison](#annotations-and-comparison). A **Playlist** button and a **Details** button appear when the playlist or the tabs on the right are hidden. |
| Viewer | The current frame of the current clip. Burn-ins and other text in the picture are part of the media itself; the player does not add them. Over the picture the viewer shows annotations, guides and mattes, and the laser pointers of other users in a synchronized session. A clip that can't be decoded shows "Cannot decode clip", and a file format the browser can't show "File not supported"; the other clips keep working. The right-click menu has **Copy frame image** and **Download frame image**, which save the frame at full resolution as PNG, with the visible annotations. It is not available in the full screen modes. The view can be zoomed and panned, see [Player controls](#player-controls). |
| Reviewables | Right of the viewer, at the top: thumbnails of the reviewables of the current version. Clicking one shows it in the clip. `W` and `S` step to the previous or next reviewable. |
| Annotation toolbar | Right of the viewer, below the reviewables: the drawing tools, see [Annotations and comparison](#annotations-and-comparison). Only users who can comment have it: internal users, and guests with a comment category. |
| Clip timeline | Below the viewer: the frames of the current clip. A click or drag moves the playhead. The handles at both ends are highlighted when handles are skipped, and an in/out range shows as a band. A row of markers below it shows the saved annotations of the clip, the frame-linked comments (blue) and the comment being written. Clicking an annotation marker goes to its first frame and highlights its comment; `Shift` or `Ctrl` click adds it to the highlighted ones. Clicking a comment marker goes to its frames. |
| Control row | The frame counter, playback settings, loop, in and out points, the **Timeline** and **Clips** buttons, the transport and the view buttons, see [Player controls](#player-controls). |
| Session timeline | At the bottom: all clips of the session as clip cards, in one of two modes (below). `/` hides or shows it. |

A clip card shows the folder path, a thumbnail, the product name, the version name and the icon of the version status (guests see the review status instead, see [Commenting and approvals](#commenting-and-approvals)). A bar behind the path shows how far the clip has loaded. The context menu of a card has **Loop clip** (or **Stop looping**) and, on other clips than the current one, **Compare with current clip**.

| Mode | What the session timeline shows |
|---|---|
| **Timeline** | The clips one after the other, each as wide as its length, under a frame ruler of the whole session. The playhead on the ruler shows the frame number within the session. A click or drag on the ruler moves the playhead, and its context menu has **Set In point** and **Set Out point** (at the current frame). Clicking a clip goes to it. A double click sets the in and out points to the clip, and a second double click clears them. **Zoom In**, **Zoom Out** (or `Alt` + mouse wheel) and **Reset** zoom the timeline, `Ctrl+Alt` + drag pans it, and a zoomed timeline follows the playhead. **Loop** repeats the whole session, or the in/out range when one is set. **Loop clip** sets the range to that clip and turns looping on. |
| **Clips** | The clips as cards of equal size in a row that keeps the current clip in view. Clicking a clip clears the in and out points and goes to the start of the clip. **Loop** repeats the current clip, narrowed by in and out points that fall inside it. **Loop clip** goes to that clip and turns looping on. |

## Synchronized sessions

A session can be shared live between several people. Users enter a session unsynchronized and join the sync themselves. What is synchronized is listed under [Synchronization](index.md#synchronization).

| Element | Behavior |
|---|---|
| Sync button | **Start sync** (nobody is synced), **Join sync** (others are synced) or **Synced**. A toast **Sync session started** offers **Join sync** when others are already synced. |
| Sync menu | **Start presenting** or **Stop presenting**, **Leave sync**, and the lists **Synced**, **Not synced** and **Not joined** (guests that have access but did not open the session). |
| Lost connection | When the connection drops, a message says so, and the session joins the sync again on its own. A join that gets no answer ends with "Could not join the sync". |
| Presenter | One user presents. Other users see who is presenting, or who is controlling when nobody presents. |
| **People** tab | Searchable lists of the three groups. The menu of a user has **Add to sync**, **Remove from sync**, **Remove presenter role** and **Remove from session**. |

## Guest access

Guests are external people who see a single session. A guest has no access to the project otherwise. Guests open the session with a compact control row, in the **Clips** mode with the playlist closed, and see no **Share** tab.

### Invited guests

| Aspect | Behavior |
|---|---|
| Guest list | Guests are stored per project by email address, with a full name (default: the part of the email before the `@`). A guest is added to a session by giving it Viewer access to the session. Removing a guest revokes this access and keeps the guest in the project. |
| Invitation | Adding a guest does not send an email. **Invite** sends an email with the subject "Invited to review: &lt;session name&gt;" that carries the studio name, the session name and its creation date. |
| Link | The link signs the guest in without a password, is valid for 24 hours and works once. Using an expired or used link sends a new link by email. Signing in with a new link ends the earlier sessions of that guest. |
| Rights needed | Seeing the guests needs Viewer access to the session, adding and removing guests needs Admin access. |

### Open links

An open link gives anyone who has it access to one session without any login.

| Aspect | Behavior |
|---|---|
| Creation | **Create open link** in the Share tab (needs Admin access to the session), when the [Allow guest links](settings.md#allow-guest-links) setting is on for the project. The open links section marks that the session is public. The link has the form `<server>/login/_token?q=review.<project>.<token>`. A session can have several links. |
| **Comment as** | Each link has a comment category chosen from the categories that guests may use, or **Disabled** to forbid commenting. The category can be changed later. |
| Visitors | Each visit creates a new anonymous guest, named Anonymous Guest. The guest is asked for a name ("What is your name?", at least two characters, **Enter session**). A user who is already signed in and is not a guest is taken to the session instead; when that account has no access to it, the page offers **Copy guest link**, to open the link in a private window. |
| Removal | **Remove shared link** asks for confirmation. The link then no longer signs anyone in. |
| Guest links off | With [Allow guest links](settings.md#allow-guest-links) off, the open links stay listed but sign no new visitors in, and new ones can't be created. Guests already signed in keep their access until their session expires. The links work again when the setting is turned on. |

### Commenting and approvals

| Aspect | Behavior |
|---|---|
| Commenting | A guest can comment only when a comment category is assigned (per guest in the Share tab, or per open link). Comments of a guest get that category automatically. Without a category the comment box is disabled. |
| Visibility | A guest sees the comments that were made in the session, in categories the guest may access, plus comments without a category. |
| **Approve**, **Request changes** | The guest feedback panel has these two buttons. They post a review to the version's activity feed (activity type `version.review`) and send a comment first when one is being written. A pill shows the guest's own last review. |
| Clip status | Guests do not see the internal version statuses. A clip card shows the icon of the latest review of the version, **Approved** or **Changes requested**. |

## Controls and interactions

### Session window header

| Element | Behavior |
|---|---|
| Studio logo | Goes to the **Review** page ("Go to Sessions home"). Shows the studio logo of the server, or the AYON logo when none is set. |
| Session name | Editable by users who are not guests. Shows the number of items. A name that already exists is refused with a message. |
| **Save session** | Shown when auto-save is off. Enabled when there are changes. `Ctrl+S` saves. |
| Sync controls | Start or join a synchronized session, see [Synchronized sessions](#synchronized-sessions). |
| Addon controls | Controls that other addons add to the header of a saved session, on either side of the sync controls. |
| Actions | The addon's actions for the session list. |
| Session menu | The **Auto-save** switch. |
| User button, close | The user menu, and closing the session. |

When another user changes a session, a message tells so. With auto-save off the message offers **Sync with server** or **Save and overwrite server state**.

### Player controls

The control row below the clip timeline has the frame and range controls on the left, the transport in the middle and the view buttons on the right. The names below are the button tooltips.

| Control | What it does |
|---|---|
| **Hide session timeline**, **Show session timeline** | Hides or shows the session timeline (`/`). |
| Frame counter | The current frame of the clip and its last frame, for example `12 / 63`. Typing a frame number and pressing `Enter` goes to that frame. With the **Timecode** time format it shows the timecode instead. |
| **Playback Settings** | A click switches between normal speed and the last other speed used; the button then shows the speed, for example `2×`. Hovering opens the **Playback settings**: **Speed** (0.25× to 2×, with the resulting frame rate; not while playing), **Time Format** (**Frames** or **Timecode**), **Start frame offset** (**On** numbers the frames from the start frame of the clip, handles included, instead of from 1; frames only), **Loading** (**Parallel** prepares up to three clips at once, the current clip and its neighbors first; **Sequential** prepares one clip at a time) and **Handles** (**Play** or **Skip** the handle frames, `H`). |
| **Loop** | Turns looping on or off (`L`). In the **Clips** mode it repeats the current clip, in the **Timeline** mode the session or the in/out range. |
| **Set In Point**, **Set Out Point** | The `[` and `]` buttons set the in or out point at the current frame (`I`, `O`). The group opens on hover and stays open, highlighted, while a point is set. **Clear In/Out points** (`Alt+X`) clears both. The range shows on the clip timeline, the session timeline and the clip cards, and playback stays within it. |
| **Timeline**, **Clips** | Switch the session timeline between its two modes, see [Player](#player). Shown while the session timeline is visible. |
| **Previous clip**, **Next clip** | Move to the previous or next clip, continuing at the other end of the session. |
| **Previous annotation**, **Next annotation** | Move to the previous or next saved annotation of the current clip (`Alt+Left`, `Alt+Right`). |
| **Play**, **Pause** | Starts or stops playback (`Space`, `K`). Playback stops at the out point or the last frame, and starting again from there begins at the in point or the start. |

| View button | What it does |
|---|---|
| **Show All Annotations**, **Hide Annotations** | Shows the annotations of all comments of the current clip on the viewer, or hides them (`N`). Disabled when the clip has no saved annotations. |
| Ghosting | Keeps annotations visible for a number of frames before and after the frames they belong to (`G`). Hovering opens **Ghosting** with **Start** and **End** (number of frames, 5 each by default) and **Opacity**. Available while annotations are shown. |
| **Flip vertically**, **Flip horizontally** | Mirror the picture (`Y`, `X`). |
| **Guides & Mattes** | Turns the guides on or off (`Shift+G`). Hovering opens **Guides** with **Invert overlays** (`Alt+G`), **Opacity** (100%, 75%, 50% or 25%), **Overlays** (**Title safe**, **Action safe**, **Thirds**, **Grid**, several at once, or **Off**) and **Mattes** (**Original**, 2.35:1, 1.85:1, 16:9, 1:1, 9:16). |
| Display settings | Hovering opens **Display settings** with a **Brightness** slider (0 to 300%) and **Reset to default value**. The button is highlighted while the brightness differs from the default. |
| **Mute Audio**, **Unmute Audio** | Mutes or unmutes the audio (`M`). Hovering shows a volume slider and the **Scrub** switch, which plays audio while dragging the clip timeline. With **Scrub** off, holding `Shift` while dragging plays it. |
| Zoom tool | Turns the zoom tool on or off. With it, a click zooms in, `Shift` + click zooms out and a drag zooms. Hovering opens a menu with **Pan** (the hand tool, also `Space` + drag), the zoom levels 400%, 200%, 150%, 100% and 50% of the actual pixels of the clip, and **Auto fit** (`R`). |
| **Enter Review mode**, **Enter Fullscreen mode**, **Exit Fullscreen mode** | Cycles through the screen modes (`F`): the review mode shows the whole session window full screen, the fullscreen mode shows only the player and the playlist, without the header and the tabs on the right. |
| **More controls** | Holds the view buttons that don't fit when the control row is narrow. |

In the viewer, the mouse wheel zooms at the pointer, `Shift` + wheel zooms around the center and `Alt` + wheel pans. A drag with the middle mouse button, or with `Space` or `Alt` held, pans the view; `Ctrl` + drag zooms in and `Ctrl+Shift` + drag zooms out. A double click fits the picture again, and `Escape` leaves the zoom or pan tool.

Guests get a compact control row: the **Timeline** and **Clips** buttons show only icons, and all view buttons except audio, zoom and fullscreen move into **More controls**.

While someone else presents or controls a synchronized session, the transport, the range, mode and view buttons and zooming are blocked. Hiding and showing the panels and the session timeline, the screen modes and the audio stay available.

### Annotations and comparison

| Feature | What it does |
|---|---|
| Annotations | Choosing a tool in the annotation toolbar draws on the current frame. Drawing is not possible during playback. An unsaved annotation shows its frame or frame range on the timeline and in the comment it belongs to. Removing it from the comment attachments clears it. |
| Stroke preview, **Tool settings** | The top of the toolbar previews the stroke with the current size and color. With a tool selected, **Tool settings** opens its settings: **Smoothing** and **Hardness** for Pencil and Erase, **Dashed** and **Filled** (not for lines) for Shape, the brush and its stroke options for Brush, and **Bold**, **Italic** and the font for Text. `Escape` closes them. |
| **Size**, **Opacity** | The stroke width and opacity of the current tool. `[` and `]` make the stroke thinner or thicker, by 5 steps with `Shift`. |
| **Pencil** | Freehand drawing (`B`). |
| **Shape** | Draws an arrow (the default), a line, a rectangle or an ellipse (`U`). Holding the button or double clicking it opens the choice of shapes. |
| **Laser pointer** | Draws strokes that fade away and are not saved (`Z`). In a synchronized session the others see them. The first time it is selected, it takes the color of the user. |
| **Erase** | Erases strokes (`E`). While another tool is selected, the right mouse button or the eraser end of a pen erases too. |
| **Brush** | Draws with a brush image (`Shift+B`): one of the supplied brushes, or the user's own, added in **Tool settings** as PNG files. Its settings include **Density**, **Stamp alpha**, **Rotation**, **Accumulate opacity** and random variation of the size, opacity, position and angle. |
| **Text** | Writes text on the frame (`T`). |
| **Select** | No drawing tool, so the pointer works on the viewer again. |
| Colors | Swatches for yellow, red (the default), mint, black and white. **Custom colour** uses a color of the user's choice; a right click or long press opens the color picker. **Eyedropper** picks a color from the picture. |
| **Undo**, **Redo** | Undo or redo the last stroke (`Ctrl+Z`, `Shift+Ctrl+Z`; `⌘` on macOS) while a tool is selected. |
| **Clear** | Clears the drawing of the frame after a confirmation (`Ctrl+Backspace` or `Ctrl+Delete`). It can't be undone. |
| Comparison | **Compare** (`C`) compares the current clip with another version: the product compared with last, when the folder has it, or else the latest version (the one before when the clip already is the latest). The selectors for folder, product and version change it, and the folder opens an entity picker. While comparing, the button is replaced by a close button and a choice of display: **Swap** (an A/B switch), **Opacity** (a slider that blends the two), **Wipe** (a slider that moves the dividing line) or **Side-by-side**. **Compare with current clip** in the context menu of a clip card compares with that clip. Each clip keeps its own comparison. |
| Grouping and sorting | The playlist groups by section by default and can be regrouped and sorted, both ascending or descending. Clips can be sorted by an attribute of the version or of its folder (**Folder attributes**), such as the cut order of the shots, so that they play in edit order. Both are stored in the session. |

### Keyboard shortcuts

| Keys | Action |
|---|---|
| `Space`, `K` | Play or pause. `Space` acts on release, so holding it to pan the view does not start playback. |
| `Left`, `Right` (or `3`, `4`) | Previous or next frame. At the clip end the next clip follows. |
| `Shift+Left`, `Shift+Right` (or `1`, `2`, `Shift+J`, `Shift+L`) | Previous or next clip, cycling through the session. |
| `Home`, `End` (or `Shift+A`, `Shift+D`) | Start or end of the session. |
| `Alt+Left`, `Alt+Right` | Previous or next saved annotation of the current clip. |
| `I`, `O` | Sets the in or out point at the current frame. |
| `Shift+I`, `Shift+O` | Clears the in or out point. |
| `Alt+X` | Clears the in and out points. |
| `L` | Turns looping on or off. |
| `H` | Plays or skips the handles. |
| `W`, `S` | Previous or next reviewable of the current version. |
| `C` | Compares the current clip, or stops comparing. |
| `N` | Shows all annotations of the current clip, or hides them. |
| `G` | Turns ghosting on or off. |
| `Y`, `X` | Flips the picture vertically or horizontally. |
| `Shift+G`, `Alt+G` | Turns the guides on or off, inverts the overlay guides. |
| `M` | Mutes or unmutes the audio. |
| `R` | Fits the picture to the viewer. |
| `F` | Cycles through the screen modes. |
| `/` | Shows or hides the session timeline. |
| `,` | Shows or hides the playlist panel. |
| `.` | Shows or hides the tabs on the right (Feedback, Share, People). |
| `B`, `Shift+B`, `U`, `T`, `Z`, `E` | Annotation tools: Pencil, Brush, Shape, Text, Laser pointer, Erase. |
| `[`, `]` | Thinner or thicker annotation stroke (with `Shift`, by 5 steps). |
| `Ctrl+Z`, `Shift+Ctrl+Z` | Undo and redo of annotation strokes. |
| `Ctrl+Backspace`, `Ctrl+Delete` | Clears the annotation drawing, after a confirmation. |
| `Ctrl+S` | Saves the session when auto-save is off. |

The player shortcuts do not work while typing in a text field. While someone else presents or controls a synchronized session, the playback, range and view shortcuts are blocked; those for the panels, the session timeline and the screen modes still work.

## Related

- [Review addon](index.md)
- [Review Desktop addon](../review-desktop/index.md)
- [Lists](../../web-ui/production-tracking/lists.md)
- [Activity feed](../../web-ui/details-panel.md#activity-feed)
- [Keyboard shortcuts](../../web-ui/quick-navigation.md#keyboard-shortcuts)
