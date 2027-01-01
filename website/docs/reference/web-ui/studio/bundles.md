---
title: Bundles
description: "The Bundles tab of the AYON Studio Settings: the bundle list with its states, the bundle details with addons, launcher version, dependency packages and description, setting Production and Staging, creating a bundle and the compatibility check, duplicating, comparing, archiving and deleting bundles, uploading addons, launchers and dependency packages, pipeline releases and copying settings."
verified: 2026-12-31
ui_purpose: "Manages bundles, launcher installers and dependency packages, which decide which addon versions the server and the launchers run."
ui_location: "Studio Settings > Bundles"
ui_url: /settings/bundles
ui_shortcut: b+b
ui_access: Admins
sources:
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/Bundles.jsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/BundleList.jsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/BundleDetail.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/BundleForm.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/BundlesAddonList.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/NewBundle.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/BundleChecks/BundleChecks.jsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/BundleCompare.tsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/BundleDeps.jsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/Bundles/getNewBundleName.js
  - https://github.com/ynput/ayon-frontend/blob/develop/src/components/AddonDialog/AddonDialog.jsx
  - https://github.com/ynput/ayon-frontend/blob/develop/src/pages/SettingsPage/AddonInstall/FilesTable/FilesTable.tsx
---

# Bundles

<PageInfo />

![The Bundles tab: the bundle list on the left with the Production and Staging badges, the addons of the selected Production bundle in the middle, and its details, dependency packages and description on the right](../assets/studio-bundles/page.webp)

A bundle is a named set of addon versions, together with a launcher version and one dependency package per platform. The bundle with the Production state is what the server and the launchers use by default; the Staging and Dev bundles are used on request. The **Bundles** tab creates and manages bundles and uploads launcher installers and dependency packages. Which addon versions are installed is shown on the [Addons](addons.md) tab. What a bundle holds and which machines use which bundle is explained in [Bundles in How AYON works](../../server/bundles.md).

## Bundle list and details

### Bundle list

The list on the left has one row per bundle, with **Name** and **Status**. The status shows the badges **Production**, **Staging**, **Dev** (with the assigned developer's name) and **Project**. Archived bundles are listed last, dimmed and marked `(archived)`.

- **Archived** in the toolbar shows or hides archived bundles. It is on by default.
- **Project bundles** shows or hides [project bundles](../project/project-bundle.md). It is off by default.
- Dev bundles are listed only for users with developer access.

On opening, the Production bundle is selected.

### Bundle details

Selecting one bundle shows it in two columns:

| Part | Content |
|---|---|
| **Bundle addons** | Every installed addon with its version in this bundle, sortable by **Title** or **Version**, with **Search addons**. An empty version means the addon is not in the bundle. An info icon next to a version shows the latest installed version when it is newer. |
| **Details** | **Name**, **Launcher version**, **Created at** and **Updated at**. |
| **Dependency packages** | One row per platform (**Windows**, **Linux**, **macOS**) with the package file name, or **None**, and a button that opens **Update dependency package** to choose another uploaded package. The change is saved at once. |
| **Description** | A formatted text for notes about the bundle, such as what changed. Click it to edit, then **Save** or **Cancel**; `Escape` also cancels. |
| **Checks** | The [compatibility check](#compatibility-check) of the bundle. |

The name, the launcher version and the versions of pipeline addons cannot change once a bundle exists; duplicate the bundle instead. Only the version of a server addon can be changed in place: choosing another version saves it at once, for all selected server addons that have that version. Doing that in the Production or Staging bundle migrates the settings of the addon to the new version.

For a project bundle, the addons that the project cannot override are shown with the versions of the Production bundle, which they inherit.

### Bundle states

The **Set staging** and **Set production** buttons above the details set or unset the state of the selected bundle. A set state shows a check mark and reads **Staging** or **Production**.

- Setting a state moves it from the bundle that had it. One bundle can hold both Production and Staging.
- Setting a state opens a dialog that can copy the settings of another bundle into this one, see [Copying settings](#copying-settings). Unsetting a state happens at once.
- A Dev bundle cannot be set to Production or Staging, and a Production or Staging bundle cannot be set to Dev.
- A bundle that holds Production or Staging cannot be archived or deleted.

### Compare bundles

Selecting two to four bundles (`Ctrl`/`Cmd` + click or `Shift` + click) shows their addon lists side by side, each with its launcher version, instead of the details. Addons whose versions differ between the selected bundles are marked.

![Two bundles compared side by side, each with its launcher version and addon versions](../assets/studio-bundles/compare.webp)

### Dependency packages

A dependency package holds the Python modules that the client code of a bundle's addons needs, built for one platform. A bundle holds at most one package per platform. Packages come with a [pipeline release](#pipeline-releases), or are built for one bundle with the AYON dependencies tool and uploaded with **Upload dependency package**; a package built for one bundle fits only that bundle.

### Pipeline releases

A pipeline release is a tested set of addons, launchers and dependency packages published by Ynput. The **Install pipeline release** dialog, opened from **Update Pipeline** in the App menu, from **Setup pipeline** in the App header or from the [Market](../market.md), downloads a release and creates a new bundle from it without changing the current Production or Staging bundle. See [Install pipeline release](../dialogs/install-pipeline-release.md).

### Server addon updates

On a server connected to [Ynput Cloud](../../ynput-cloud/index.md), the daily maintenance of the server asks Ynput Cloud for new versions of server addons. It downloads them and puts them into the Production bundle, and migrates the production settings to the new version. Pipeline addons are not updated this way. See [Automatic updates of server addons](../../server/bundles.md#automatic-updates-of-server-addons).

### Copying settings

Addon settings are stored per addon version, so a new bundle with new versions starts from their defaults. Setting a state on a bundle, or **Copy settings from...**, opens a dialog that copies all studio, project and project site settings from another bundle into this one, or sets the state without copying. See [Copy settings](../dialogs/copy-settings.md#bundle-state-dialog).

### Dev bundles

For users with developer access, the new bundle form has a **Dev bundle** switch and **Assigned dev** with **Assign to me**; each developer can have one Dev bundle. A Dev bundle stays editable after creation (addons, launcher version, dependency packages, developer) and adds an **Addon directory** column: per addon, a switch and the path of the addon's client folder, so its client code runs from source. Changes are saved with **Save dev bundle** or discarded with **Cancel**. See [Developer mode](../../../developer/developer-mode.md).

## Controls and interactions

### Toolbar

| Control | What it does |
|---|---|
| **Add bundle** (`n`) | Opens the form for a new bundle, see [New bundle](#new-bundle). |
| **Upload addons** (`a`) | Opens the upload dialog for addon `.zip` packages. |
| **Upload launcher** (`l`) | Opens the upload dialog for launcher installers. |
| **Upload dependency package** (`p`) | Opens the upload dialog for dependency packages. |
| **Archived**, **Project bundles** | Show or hide archived and project bundles. |
| **Duplicate and edit** (`Shift+D`) | Opens the new bundle form filled with the selected bundle, see [Duplicate a bundle](#duplicate-a-bundle). |

The splitter position and the **Archived** and **Project bundles** switches are remembered in the browser.

### Right-click menu

<Columns widths="55 45">
<Column>

Right-clicking a bundle acts on the selected bundles, or only on the clicked bundle when it is not selected.

| Entry | What it does |
|---|---|
| **Set production** / **Unset production** | Sets or unsets the state, as the buttons do. One bundle at a time. |
| **Set staging** / **Unset staging** | The same for Staging. |
| **Set dev** / **Unset dev** | Shown to users with developer access. |
| **Duplicate and edit** | Opens the new bundle form filled with this bundle. |
| **Copy settings from...** | Copies the addon settings of another bundle into this one, see [Copying settings](#copying-settings). Disabled for bundles without a state, and for a bundle that holds both Production and Staging. |
| **Archive** / **Unarchive** | Moves the bundles out of the list or back. Disabled for Production and Staging bundles. |
| **Delete** | Deletes the bundles for good, after a confirmation. Shown for archived bundles, or for any bundle when `Ctrl`/`Cmd` is held while right-clicking. Disabled for Production and Staging bundles. |

The state entries are not shown on archived bundles.

</Column>
<Column>

![The right-click menu of the Production bundle with Unset production, Set staging, Duplicate and Edit, Copy settings from and a disabled Archive](../assets/studio-bundles/context-menu.png "Right-click menu")

</Column>
</Columns>

### New bundle

![The new bundle form: the addon list with version dropdowns and the Select all, Select activated and Version latest buttons, the bundle name and launcher version on the right, the Dependency Packages, Description and Checks sections, and Create new bundle at the top right](../assets/studio-bundles/new-bundle.webp)

**Add bundle** opens the form with a suggested name, `<studio name>-<YYYY>-<MM>-<DD>-<nn>` (or `Bundle-...` when the Core addon has no studio name), and the latest installed version of every addon.

| Part | What it does |
|---|---|
| **Bundle name** | Required, without spaces. |
| **Launcher version** | One of the uploaded launcher versions, with tags for the platforms it was uploaded for. |
| Addon list | A version dropdown for every addon. `NONE` leaves the addon out of the bundle. A version chosen while several rows are selected applies to all of them. Right-click an addon for **View in market**. |
| **Select all** / **Deselect all** (`Shift+A`), **Select activated**, **Version latest** | Select all addons, or those that have a version, and set the selected addons to their latest version. |
| **Dependency packages**, **Description** | As in the bundle details. |
| **Checks** | The [compatibility check](#compatibility-check). |
| **Create new bundle** | Creates the bundle without a state. Disabled while the check reports errors. |

Selecting a bundle in the list closes the form without creating anything.

### Compatibility check

The **Checks** section checks the chosen addon versions, launcher version and dependency packages against each other, for a saved bundle and while the form of a new one is edited. Its first line reads **Checking bundle compatibility...**, **Checks complete: Bundle is compatible**, **Bundle has compatibility warnings**, **Bundle has unresolved compatibility errors** or **Error checking bundle compatibility**. Below it, each warning or error names the addon and the problem, errors first; clicking an entry selects the addon it refers to. **Create new bundle** stays disabled while there are errors, except for Dev bundles.

### Duplicate a bundle

**Duplicate and edit** opens the new bundle form filled with the launcher version, dependency packages, description and addon versions of the selected bundle. Addons that are no longer installed are left out. The name gets the next number, for example `-01` becomes `-02`, or `-01` is added. This is how a new version of a pipeline addon gets into a bundle.

### Launchers and dependency package uploads

<Columns widths="55 45">
<Column>

The three upload buttons open the same dialog, titled **Upload addons**, **Upload launcher** or **Upload dependency package**. Files are dropped on it or chosen with **Add files**, then sent with **Upload**.

| Type | Files |
|---|---|
| Addons | One or more addon `.zip` packages. |
| Launcher | The installer files and their `.json` files. |
| Dependency package | The package files and their `.json` files. |

A progress bar shows the upload. Closing the dialog during an upload asks for confirmation and cancels it. A new addon version is loaded without a restart (the dialog shows **Installing...** until it is done). Uploading a version that is already installed replaces it and needs a restart; the [App menu](../app-header.md#app-menu) then shows **Restart Required**. An addon that needs a newer server is refused.

For launchers and dependency packages, **Manage uploads** lists the uploaded files with **File name**, **Installer version**, **Platform**, **Size** and **Status**, with **Delete selected** (after a confirmation) and **Upload files** to go back.

</Column>
<Column>

![The Upload Launcher dialog with Manage uploads, Clear all, Add files, the drop area, and the Cancel and Upload buttons](../assets/studio-bundles/upload-launcher.png "Upload Launcher")

</Column>
</Columns>

### Links to a bundle

The query parameter `?bundle=<name>` selects a bundle when the page opens; `latest` selects the newest and `prod` the Production bundle. `?duplicate=<name>` opens the new bundle form as a duplicate of that bundle.

## <Icon name="power-pack" /> Power features

These features need the [Power Pack](../../addons/power-pack/index.md) and a license.

### Bundle history

A timeline above the bundle details shows which bundle was production or staging at what time, and who changed it. With a Dev bundle selected, it shows when its addon versions changed. The timeline is collapsed at first. Clicking a change selects its bundle.

## Related

- [Addons](addons.md)
- [Bundles in How AYON works](../../server/bundles.md)
- [Project bundles](../project/project-bundle.md)
- [Copy settings](../dialogs/copy-settings.md)
- [Install pipeline release](../dialogs/install-pipeline-release.md)
- [Market](../market.md)
- [Artist workstations](../../../guides/admin/set-up-ayon/workstations.md)
