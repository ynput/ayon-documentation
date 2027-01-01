---
title: "Effects from Hiero in Nuke"
sidebar_label: "Effects from Hiero"
description: "How to use soft effects published from Hiero or Nuke Studio, such as grades and retimes, in Nuke with AYON."
icon: nuke
---

# Effects from Hiero

The editor may already have graded, retimed or moved the plate in Hiero. You don't have to rebuild that. When they publish the plate, its effects are published with it.

## Load the effects

Open **AYON → Load...** and look for the **effect** product next to the plate. When you load it, you get a group with the same effects as nodes. Connect it below the plate, and you see what the editor saw.

You can also load it as the **input process** of your viewer. Then it only changes what you see, and not your render. That's useful for a grade that will be applied later.

<Embed src="https://www.youtube-nocookie.com/embed/HzZDdtII5io" title="Video: Working with Hiero effects in Nuke" height="420px" />

When the editor changes the grade, update it in **AYON → Manage...**, like any other product.
