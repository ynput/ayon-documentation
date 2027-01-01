---
title: Details panel
description: "The details panel of the AYON web app, the side panel that opens for a selected folder, task, version or representation on most pages: where it appears, the header with status, assignees, priority and tags, the tabs, the More actions menu, the watchers, the activity feed with its filters, comments, mentions, checklists, attachments, frame links, reactions and comment categories, the Details tab with the attributes, picture in picture, slide-out panels and keyboard behavior."
verified: 2026-12-31
ui_purpose: "Shows the selected folders, tasks, versions or representations, edits their main fields and attributes, and holds their comments and activity."
ui_location: "Right side of the project pages, Home tasks, the Inbox and the web viewer, when an entity is selected"
ui_access: "Users who can open the project; editing follows the user's access groups"
sources:
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/DetailsPanel.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/components/DetailsPanelHeader/DetailsPanelHeader.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/helpers/buildDetailsPanelTitles.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/components/DetailsPanelTabs/DetailsPanelTabs.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/hooks/useAddonTabs.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/components/DetailsPanelMoreMenu/hooks/useMenuOptions.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/components/DetailsPanelMoreMenu/components/ShareDialog.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/components/DetailsPanelSlideOut/DetailsPanelSlideOut.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/components/DetailsPanelFloating/DetailsPanelFloating.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/DetailsPanel/components/NewerVersionBanner/NewerVersionBanner.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/components/Watchers/Watchers.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/Feed.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/components/FeedSearchFilter.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/helpers/groupMinorActivities.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/components/CommentInput/CommentInput.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/components/MarkdownEditor/plugins/SlashCommandPlugin.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/mentionHelpers/getMentionOptions.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/components/ActivityComment/ActivityCommentMenu.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/components/ReactionContainer/helpers.ts
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/containers/Feed/components/ActivityCategorySelect/ActivityCategorySelect.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/components/DetailsPanelDetails/DetailsPanelDetails.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/shared/src/components/DetailsPanelDetails/hooks/useEntityFields.ts
  - https://github.com/ynput/ayon-backend/blob/develop/ayon_server/activities/references.py
  - https://github.com/ynput/ayon-backend/blob/develop/api/activities/reactions.py
---

# Details panel

<PageInfo />

![The Overview of wing_it with the lighting task of shot 020_0040 selected and its details panel open on the right: the header with thumbnail, status, assignees and priority, and the activity feed with published versions, a comment with a checklist and a mention, and the newly published v006](assets/details-panel/page.webp)

The details panel is the side panel that opens when a folder, task, version or representation is selected. It shows the main fields of the selection, lets users change them, and holds the comments and activity of the entity, so it is the shared place to talk about a piece of work. The same panel appears on the project pages, on [Home tasks](home/tasks.md), in the [Inbox](inbox/index.md) and next to the player in the [web viewer](web-viewer.md); only the pages around it differ.

## Panel and feed

### Where it appears

| Page | Opens with |
|---|---|
| [Overview](production-tracking/overview.md), [Task progress](production-tracking/task-progress.md), [Products](production-tracking/products.md), [Browser](production-tracking/browser.md) | Selecting a row, card or cell |
| [Lists](production-tracking/lists.md) | Selecting a list item. The list itself has a separate panel. |
| [Home tasks](home/tasks.md) | Double-click on a task |
| [Inbox](inbox/index.md) | Selecting a message |
| [Web viewer](web-viewer.md) | Always open next to the player, for the version being watched |
| Addon pages | When the addon uses it |

A shared link or an `ayon+entity://` URI typed in the [URI bar](app-header.md#uri-bar) also opens the panel on that entity. The **Projects** page of Home has its own project panel, which is not described here.

### Header

![The header of the details panel for the lighting task of 020_0040: the path, the More actions, Watchers and close buttons, the thumbnail with a play badge, the folder name with the easy tag, the status In progress, three assignees, the web actions and the priority Urgent, and the tab buttons](assets/details-panel/header.png)

| Element | What it shows or does |
|---|---|
| Path | The project and parents of the entity. |
| Thumbnail | The entity thumbnail. With exactly one entity shown, a click opens the [web viewer](web-viewer.md). An entity with reviewables shows a play badge, and moving the mouse over the thumbnail scrubs through the reviewable. |
| Title and subtitle | Depends on the entity: a folder shows its name and folder type; a task shows its folder and below it the task name; a version shows its product and the version name, plus a **Task** row that opens the task; a representation shows its version and the representation name. |
| Tags | The tags of the entity. New tags are added to the project anatomy. |
| Status | Shows and changes the status. The statuses depend on the project and the entity type. |
| Assignees | For tasks, the assigned users, editable. For versions, the author, read-only. |
| Web actions | Actions for the entity, such as launching an application through the AYON launcher. |
| Priority | The priority of the entity, if the project has a priority attribute for it. |
| Tabs | See [Tabs](#tabs). |

With several entities selected, the title reads for example **3 tasks** and the subtitle lists their names. A change to status, priority, tags or assignees then applies to all of them. With entities of several projects selected, commenting is disabled.

Files dropped on the header can be used as a new thumbnail (**Upload thumbnail**) or as a new version (**Upload version**).

### Tabs

| Tab | Button | Shown for | Content |
|---|---|---|---|
| Activity feed | Speech bubble icon, tooltip **Activity** | Folders, tasks, versions | Comments and activity, see [Activity feed](#activity-feed). |
| Subtasks | Checklist icon, tooltip **Subtasks** | Tasks | The task's subtasks, see [Subtasks](../addons/planner/subtasks.md). |
| Addon tabs | The addon's icon | Entity types the addon chooses | Content added by an addon. |
| Version files | Playlist icon, tooltip **Files** | Versions | **Reviewables** and **Representations** of the version, see [Version files tab](#version-files-tab). |
| **Details** | Text button | All | Description and attributes, see [Details tab](#details-tab). |

The open tab shows its name at the top, and a search button (**Search and filter**) that shows or hides its search bar. When the next selected entity does not have the open tab, the panel switches to the activity feed, or to **Details** for a representation.

### Activity feed

The activity feed is the timeline of an entity: comments, status changes, assignee changes, attribute, tag and type changes, published versions and version reviews (**approved this** or **requested changes**). Folders, tasks and versions have a feed; products and representations do not.

- A published version shows its product, version name, status and thumbnail. Selecting it opens the version in a [slide-out panel](#slide-out-panel).
- Runs of more than two small changes in a row (status, assignee, attribute, tag or type changes) are folded into one item that can be expanded. Several published versions in a row are folded behind **Show more**.
- Activities also appear on related entities: a comment on a version is shown in the feed of its task, and a version published for a task appears in that task's feed. Comments on a task are not shown in the feeds of its versions.
- A single folder's feed starts with a line saying when and by whom the folder was created.

### Comments

<Columns widths="55 45">
<Column>

The comment box at the bottom of the feed reads **Leave a comment**. Clicking it opens the editor, which stores the comment as Markdown.

- **Formatting:** the toolbar above the text has bold, italic, strikethrough, link, quote, numbered list, bullet list and checklist, and an attach button. The category selector sits at its left, see [Comment categories](#comment-categories).
- **Slash menu:** typing `/` offers **Heading 1** to **Heading 3**, **Bullet list**, **Numbered list**, **Checklist**, **Quote**, **Code block**, **Inline code**, **YouTube video**, **Image or video**, **Attachment** and **Mention user**, **Mention version**, **Mention task**. In the web viewer it also offers frame links.
- **Emoji:** typing `:` and a short name inserts an emoji.
- **Buttons below the text:** mention a user, a version or a task, link to the current frame (in the web viewer), and **Comment**. While editing a comment, **Save** and **Cancel**.
- **Keys:** `Ctrl`/`Cmd` + `Enter` posts the comment, `Escape` closes the editor. An unsent comment is kept as a draft in the browser.

</Column>
<Column>

![The comment editor open at the bottom of the feed, with the Category selector (a Power feature) and formatting toolbar at the top, a text line, a checklist with two items and a mention of Julia Mills, and the mention buttons and Comment button below](assets/details-panel/comment-editor.png)

</Column>
</Columns>

#### Mentions

<Columns widths="55 45">
<Column>

| Type | Mentions | Suggestions |
|---|---|---|
| `@` | Users and [teams](project/teams.md) of the project. `user:` or `team:` before the text limits the list to one kind. | Project users and teams |
| `@@` | Versions | Versions related to the entity, latest first. Not available on folders. |
| `@@@` | Tasks | For a task, the other tasks of the same folder |

A mention notifies the mentioned users and shows the comment in the feed of the mentioned version or task. Guests cannot mention.

</Column>
<Column>

![The Users & Teams suggestion list opened by typing @Jul in the comment editor, with Julia Mills, Jo Sullivan and Judy Williams](assets/details-panel/comment-mention.png)

</Column>
</Columns>

#### Checklists, attachments and frame links

- **Checklists:** everyone who can see a comment can check and uncheck its items; only the author can change their text. The **Checklists** button in the search bar of the feed shows the progress, for example `1/2`. Checking items does not change the task status.
- **Attachments:** files are added with the attach button, by dragging them onto the editor or by pasting them. Images are previewed in the feed.
- **Frame links:** a comment on a single version can carry a frame number or a frame range. In the [web viewer](web-viewer.md), the comment shows the frame as a chip, and clicking it jumps to that frame.

#### Reactions

<Columns widths="55 45">
<Column>

The smiley button below a comment adds a reaction from a fixed set of five: thumbs up, thumbs down, heart, celebration and notes. Reactions show their count and do not send notifications.

</Column>
<Column>

![A comment with one checked checklist item and the reaction picker open, showing thumbs up, thumbs down, heart, celebration and notes](assets/details-panel/reactions.png)

</Column>
</Columns>

#### Comment menu

<Columns widths="55 45">
<Column>

The edit button and the `...` button appear when hovering a comment.

| Entry | Shown to |
|---|---|
| **Edit** | The author and admins |
| **Copy text** | Everyone, when the comment has text |
| **Duplicate** | Everyone who can comment. Copies the comment into a new one. |
| **Copy link** | Everyone. Copies a link that opens the entity at this comment. |
| **Delete** | The author and admins, after a confirmation |

</Column>
<Column>

![The menu of a comment with Edit, Copy text, Duplicate, Copy link and Delete](assets/details-panel/comment-menu.png)

</Column>
</Columns>

### Details tab

![The Details tab of the lighting task: the empty Description section with Add a description, and the Attributes section with Name, Label, Task type, Status, Tags, Priority and FPS](assets/details-panel/details-tab.png)

| Section | Content |
|---|---|
| **Description** | The description of the entity, with mentions. Empty, it reads **Add a description...**; a click opens an editor with **Save** and **Cancel**. |
| **Attributes** | Name, Label, Folder type or Task type, Status, Tags, and every attribute that applies to the entity type, see [Attributes](studio/attributes.md). |
| **Details** | Read-only: ID, Entity type, Project name, Path, Created at, Created by, Updated at, Updated by. Each row has a copy button. |

- The search bar of the tab finds attributes and details by name or value.
- With several entities selected, differing values show **Multiple values**.
- The folder type of a folder that has published versions is locked.
- For versions, the status, the tags, the description and attributes that are not built in can be changed. The other built-in attributes, such as the frame range, describe what was published: only admins can change them, after a warning (**Change published version data?**).
- Attributes the user's access group cannot read are hidden; attributes it cannot write are read-only (see [Users](studio/users.md)).

### Version files tab

A reviewable is a video or image file attached to a version for review in the browser. A version can have any number of them, for example a model under several lighting setups or an animation from several angles. The tab lists the reviewables and the representations of a version.

The **Reviewables** part of the tab shows one card per reviewable with a thumbnail, the file name or label and its state. Hovering a card shows the full label and file name. An upload area at the end of the list reads **Drop or click to upload**.

| Item | Description |
|---|---|
| Upload area | Takes any number of files, by dropping them on the tab or by choosing them with a file picker. A full-tab drop zone (**Upload reviewable**) appears while files are dragged over the panel. |
| Reviewable card | Click opens the reviewable in the viewer. Cards can be dragged to change the order of the reviewables of the version. |
| Edit button on a card | Opens the **Editing label** dialog (**Enter a new label**, **Save**, **Cancel**) to give the reviewable a label. |
| Card menu | **Download original** downloads the uploaded file. **Delete** removes the reviewable after a confirmation; it is shown to the author of the reviewable and to admins. The menu also shows the author of the reviewable. |

Files dropped before the version exists are held as waiting cards and uploaded as soon as the version is created, for example in the [Upload version](dialogs/upload-version.md) dialog.

Any file type can be uploaded. A file the browser cannot play is listed as **Unsupported** and can still be downloaded.

#### Progress states

| Message on the card | Meaning |
|---|---|
| Waiting for upload | The file is held until the version exists. |
| Uploading | The file is being sent to the AYON server. |
| Importing, Validating | The file is being processed after the upload. |
| Queued - waiting to be transcoded | The file waits for a transcoding service. |
| Transcoding | A transcoding service is converting the file. |
| Unsupported | The browser cannot play the file and no converted file exists. |

Uploaded files are not transcoded or converted by the AYON server itself.

### Watchers

The bell button at the top of the panel, tooltip **Watchers**, lists the users who get notifications for the entity. Users can be added or removed for all selected entities at once; each entity keeps its other watchers. Guests cannot change watchers. How watching and notifications work is described in [Inbox](inbox/index.md).

### Newer version notice

In the [Inbox](inbox/index.md), a panel showing an older version reads **A newer version (vNNN) exists.**, with a button to go to it.

## Controls and interactions

### More actions menu

<Columns widths="60 40">
<Column>

The `...` button at the top of the panel, tooltip **More actions**, opens this menu.

| Entry | Shown when | What it does |
|---|---|---|
| **Open in viewer** | A folder, task or version is shown, on pages that have the viewer | Opens the [web viewer](web-viewer.md) on the entity. |
| **Picture in picture** | Always, except in the picture-in-picture window itself | Opens the panel in a floating window, see [Picture in picture](#picture-in-picture). |
| **Upload thumbnail** | Always | Sets a chosen image as the thumbnail. |
| **Upload version** | One entity that is not a representation, on the project pages and in the Inbox | Opens the [Upload version](dialogs/upload-version.md) dialog. |
| **Add to list** | Pages that have lists | Adds the selection to a [list](production-tracking/lists.md). |
| **Add to session** | Versions or representations, with the Review addon | Adds them to a review session. Disabled with **No reviewables on selected version** when none has reviewables. |
| **Share** | Always | Shows a **Link** and a **Markdown Link** to the entity, each with a copy button. |
| **View data** | Always | Shows the raw data of the entity. |
| **Delete task**, **Delete 3 tasks**, ... | Always | Deletes the selection after a confirmation. |

Addons can add entries of their own, and can pin them as buttons next to `...`.

</Column>
<Column>

![The More actions menu of a task with Open in viewer, Picture in picture, Upload thumbnail, Upload version, Add to list, Share, View data and Delete task](assets/details-panel/more-menu.png)

</Column>
</Columns>

### Feed filter

<Columns widths="55 45">
<Column>

The search button at the top of the feed (**Search and filter**) shows the search bar, which searches the comment text and adds filters:

| Filter | Shows |
|---|---|
| **Comments** | Comments |
| **Versions** | Published versions |
| **Updates** | Status, assignee, attribute, tag and type changes, without folding |
| **Checklists** | Comments with checklist items |
| **Attachments** | Comments with attached files |
| **Reason** | How the activity belongs to the entity: **Made here**, **Related** (from a related entity, such as a version of the task; not on versions) or **Mentioned** |
| **Review session** | Activity by review session: **Any review session**, **This review session** (in an open session) or **No review session**. Folders and versions only. |
| **Category** | Comments of a comment category, or with **No category** |
| **User** | Activity by or assigned to a user |
| **Posted date** | Activity in a date range |

The two buttons to the right of the field are quick filters for comments and checklists. While a filter that excludes comments is active, the comment box is hidden.

</Column>
<Column>

![The filter list of the feed with Comments, Versions, Updates, Checklists, Attachments, Category, User and Posted date](assets/details-panel/feed-filter.png)

</Column>
</Columns>

### Keyboard

| Key | Action |
|---|---|
| `Escape` | Closes the panel, or the slide-out panel when one is open. Ignored while typing in a field. The panel in the web viewer has no close button. |
| `Ctrl`/`Cmd` + `Enter` | Posts the comment being written |

See [Keyboard shortcuts](quick-navigation.md#keyboard-shortcuts) for the shortcuts of the pages.

### Slide-out panel

Opening an entity from inside the panel, such as a published version in the feed, a mentioned version or task, or the **Task** row of a version, opens a second panel that slides out next to the first. It closes with `Escape` or when the main panel shows another entity.

### Picture in picture

**Picture in picture** keeps the panel open in a small window while moving to other pages. Where the browser supports it, this is a separate always-on-top window; otherwise a floating panel on the right of the page. It holds the full panel, with all its tabs and editing. The web viewer and links to other pages open in the main window.

## <Icon name="power-pack" /> Power features

These features need the [Power Pack](../addons/power-pack/index.md) and a license.

### Export comments

The export button (**Export comments**) at the top of the activity feed saves the feed as an Excel or CSV file, with the filter that is set in the feed. Without a filter, it exports the comments. A preview shows what the file will contain.

### Comment categories

A comment category limits who can see a comment. The **Category** selector in the editor lists **No category** and the categories the user may write in. A categorized comment is highlighted in the category color, and users without access to the category do not see it at all.

- The selector is shown to admins and to users who may write in at least one category. Guests never see it.
- Each category gives an access level to everyone, guests, a user, an access group or a team: read to see its comments, update to also comment in it. Managers always have access, and guests also need guest access to the project.
- Three categories ship by default: **Guest**, **Director** and **Private**. Categories and their access lists are set in the [Power Pack settings](../addons/power-pack/settings.md#comment-categories). Without the Power Pack, the selector is shown disabled with the tooltip **Comment categories is a Powerpack feature**.

## Related

- [Web viewer](web-viewer.md)
- [Upload version](dialogs/upload-version.md)
- [Inbox](inbox/index.md)
- [Subtasks](../addons/planner/subtasks.md)
- [Links manager](links-manager.md)
