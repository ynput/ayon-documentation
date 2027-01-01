---
title: "Publishing and loading in After Effects"
sidebar_label: "Publishing and loading"
description: "How to publish compositions from After Effects with AYON, render locally or on the farm, fix publish errors, and load and update footage."
icon: after-effects
---

# Publishing and loading

In After Effects, a product is a composition, and AYON renders it with its settings in the Render Queue.

## Match the composition to the shot

Select your composition and click **Apply All Settings** in the AYON panel. It sets the resolution and the work area, with the handles.

## Publish a composition

**Create the product.** Select the composition, open **Publish...** and create a **Render**. AYON sets the composition to the frame range and resolution of the shot, and adds it to the Render Queue.

![A render product in the Publisher](../assets/after-effects/after-effects-03.webp)

**Choose the output.** Set the format in the **Output Module** of the Render Queue. That's what AYON will render. Keep the composition in the queue only once.

**Publish.** Write what changed and click **Publish**. AYON renders the composition, publishes the frames and makes a review. After Effects may ask you something while it renders, so have a look at it if the Publisher seems to be stuck.

The product stays in your project. After the next change, you only publish again.

**Want to keep working?** Set the **Render target** to **Farm rendering**, and the farm does the rendering.

![The options of a render](../assets/after-effects/after-effects-05.webp)

**If AYON stops you,** nothing has been published yet. Often the composition doesn't match the shot, and the report has a **Repair** button.

![A failed check](../assets/after-effects/after-effects-04.webp)

## Load footage

Click **Load...** and right-click what you need: plates, renders, images, audio or a whole background with its layers in the right order.

![Loading an image](../assets/after-effects/after-effects-07.webp)

## Update it

When there's a newer version, open **Manage...** and update it. The footage is replaced everywhere you used it, and your effects and keyframes stay.
