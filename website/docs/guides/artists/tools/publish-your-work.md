---
title: "Publish your work"
sidebar_label: "Publish your work"
description: "How to publish with AYON: create a product, understand the checks, fix what stops you, and publish the next version."
help_article: 1075843
---

# Publish your work

Saving is for you. Publishing is for everyone else. It takes the finished part of your scene, checks it, exports it in the formats others need, and puts it where they'll look for it.

## Tell AYON what to share

Your scene has lights, helpers, old versions and tests in it. AYON doesn't guess which part is the result, so you say it once.

Select the result, open **AYON → Create...**, choose what it is, for example **Model** or **Render**, and click **Create**.

You can also name a **variant**. `Main` is the one everybody expects to find. Use another name when there's more than one, such as `Low` and `High`.

That's stored in your scene, so you don't need to do it again.

## Publish

Open **AYON → Publish...**. On the left is everything that will go out. Switch off what you don't want to share this time. Select an item to see its options.

![The Publisher](../dcc/houdini/assets/houdini-publisher.webp)

Write what changed. It's the first thing the others read, and *fixed the shoulder, UVs unchanged* saves them from opening the file.

Click **Publish**. When it says **Published**, your version is out. In the web app, set your task to **Pending review**, unless your studio does that automatically.

## When AYON stops you

It looks worse than it is. AYON checks your work **before** it writes anything, so nothing has gone wrong yet, and nobody has seen it.

The **Report** opens with the list of problems. Read the first one. It says what's wrong and which objects are affected. Often there's a button:

- **Select Invalid** shows you the objects.
- **Repair** fixes it for you.

Then reset the Publisher with the round arrow and publish again. To check your work without publishing it, click **Validate**.

Some checks can be switched off in the options. Your studio decides which. If one keeps stopping you and you're sure your work is fine, tell your supervisor, because the rule may be wrong.

**Something failed after the checks?** The Publisher says **Publishing stopped**. If the message doesn't help you, click **Export report**, and send the file to your support.

## Publish again

Change your scene, open **Publish...**, click **Publish**. You get the next version, and the old one stays as it was. So there's no reason to wait until something is perfect: publish early, and let the others start.
