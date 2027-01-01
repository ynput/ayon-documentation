---
title: "Add people"
sidebar_label: "Add people"
description: "How to add users to AYON one by one or from a CSV, invite them, give them access, prepare freelancers, and manage seats."
help_article: [6698141, 6592804]
---

# Add people

A new artist needs three things: an account, access to a project, and an invitation.

## Create the account

Press `U` twice to open the **Users** page, and click **Add new user**.

![The dialog for a new user](../../reference/web-ui/assets/studio-users/new-user.png)

Enter a username, the full name and the email. Think about the username, because it can end up in file names and shouldn't change later.

Leave the access level at **User**. That's right for artists. **Managers** see every project, and **admins** can also change the server.

## Give them a project

A new user signs in and sees nothing, until you give them a project.

Press `P` twice and go to **Project access**. Select the project and the user, click **Add access**, and choose `artist`.

![Choosing an access group](../../reference/web-ui/assets/project-access/add-dialog.png)

For permanent staff, set **Default projects access** on the Users page. They get that group in every **new** project automatically. It doesn't change the projects you already have.

## Invite them

Select the user on the Users page and click **Send invite**. They get an email with a link to choose their password. It's valid for seven days, and you can send it again.

If you host the server yourself, [email has to be set up](set-up-ayon/on-premise.md#set-up-email-for-the-ayon-server) for that. Without it, set a password for them.

## Add many at once

Click **Import / Export** on the Users page, choose **Import**, and drop a spreadsheet with names and emails. Match the columns, check the preview, and import. If somebody already exists, they're updated.

If your studio uses ftrack, Flow or Kitsu, the [tracker](#learn-more) can bring in your users. With [single sign-on](sign-in/single-sign-on.md), accounts can be created when people sign in for the first time.

## Prepare freelancers

You can add people long before they start. Turn off **User active**, and they can't sign in and don't take up a seat. You can already give them projects and plan their work. On their first day, turn it on.

When they leave, turn it off again. Don't delete them, since their name is on all the work they've done.

## Keep an eye on seats

If you have a subscription, every active user needs a seat. AYON assigns a free one when someone signs in. If none is left, they can't get in.

The **Licenses** button on the Users page shows how many you have. To get more, click **Manage subscriptions**. It takes you to Ynput Cloud.

## They can't see the project?

- They have no access group in **this** project. The default only counts for new ones.
- Their account isn't active.
- They're in the group `freelancer`, which only shows folders with a task assigned to them.

## Learn more

- [Users](../../reference/web-ui/studio/users.md): every field and action.
- Trackers: [ftrack](trackers/ftrack.md), [Flow](trackers/flow.md) and [Kitsu](trackers/kitsu.md)
