---
title: Add a user
description: "How to add a person to AYON: create the user, give it access to a project with an access group, invite the person by email, and what to check when they don't see the project."
---

# Add a user

This guide creates an account for a new artist and gives it access to one project.

**Before starting:** sign in as an admin or a manager. To send an invitation, the server needs email set up, see [Email](../../ayon/deployment/on-premise.md#email).

## 1. Create the user

1. Open the studio settings and go to the **Users** page.
2. Click **Add New User** and enter a **Username** without spaces.
3. Enter the **Full name** and the **E-Mail**. The email is needed for the invitation.
4. Leave the access level at **User**, the right one for artists. Managers and admins have access to every project.
5. Click **Create and close**.

![The Create New User dialog](../../ayon/assets/web-ui/studio-users/new-user.png)

## 2. Give access to a project

A new user sees no project until it has an access group in one.

1. Go to the **Project access** tab of the Projects Manager.
2. Select the project under **Projects** and the user under **All users**. Several of each can be selected.
3. Click **Add access**.
4. Choose the access group, for example `artist`, and click **Save**.

![The Add access dialog with the artist group checked](../../ayon/assets/web-ui/project-access/add-dialog.png)

## 3. Invite the person

1. Go back to the **Users** page and select the user.
2. Click **Send Invite** in the toolbar.
3. Check the recipient in the dialog and click **Send**.

## If the user can't see the project

- Check on **Project access** that the user has a group in that project.
- Check that the user is active: an inactive user can't sign in.
- Check what the group allows: a group such as `freelancer` shows only the folders with tasks assigned to the user.

## Learn more

- [Users](../../ayon/web-ui/studio/users.md): every field and action, service users and API keys.
- [Project access](../../ayon/web-ui/project/project-access.md): all options of the tab.
- [Permissions](../../ayon/how-ayon-works/permissions.md): how access levels and access groups work together.
