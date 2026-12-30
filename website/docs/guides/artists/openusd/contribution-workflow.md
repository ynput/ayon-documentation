---
title: "Build assets and shots together"
sidebar_label: "Build assets and shots together"
description: "How to add your work to a shared USD asset or shot with AYON: department layers, variants, loading, and what to do about mistakes."
icon: openusd
help_article: 4158006
guide_for: usd
---

# Build assets and shots together

You make the model, someone else makes the look, and both go into the same asset. You never open each other's files, and AYON puts the pieces together.

New to USD? Read [What OpenUSD is good for](what-is-openusd.md) first.

## How it's put together

Say you publish a model, and a colleague publishes a look. AYON builds this:

```
usdAsset                  the asset everybody loads
  ├── usdAsset_model      the model department
  │     └── usdModelMain  your work
  └── usdAsset_look       the look department
        └── usdLookMain   your colleague's work
```

You only make the part at the end. The others are created and updated for you.

**Always load `usdAsset`.** The rest is there so that AYON can do its job.

## Publish your part

How you prepare your work depends on the application: see [Houdini](../dcc/houdini/openusd.md), [Maya](../dcc/maya/openusd.md) or [Blender](../dcc/blender/openusd.md). The questions in the Publisher are the same everywhere.

![The USD options in the Publisher](assets/contribution-workflow/contribution-workflow-04.webp)

**Where does it go?** The **target product** is the asset or shot you're adding to, usually `usdAsset` or `usdShot`. If it doesn't exist yet, it's created. Then say whether it's an **asset** or a **shot**.

**Which department are you?** Choose your **layer**. Its place decides who wins: the look is above the model, and lighting is above the layout.

| For assets | For shots |
|---|---|
| model, assembly, groom, look, rig | layout, animation, simulation, fx, lighting |

Don't use a shot layer in an asset. If you miss one, ask your admin to add it.

**Is it a variant?** For assets, usually yes. For shots, usually no.

## Make variants

You don't have to know how your application makes them. Publish `modelMain`, and then `modelDamaged`. AYON adds both to the asset, and the next person can switch.

![An asset with two model variants](assets/contribution-workflow/contribution-workflow-10.webp)

## Keep one rule in mind

- **Asset:** everything under **one root** with the name of the asset. What's outside is lost.
- **Shot:** as many roots as you need.

## Load it

An asset is placed in your scene, and a shot is opened as a whole. Choose the loader for your application, and update it in **AYON → Manage...** like anything else. The assets *inside* a shot aren't listed there, only the shot itself.

## You can't take something back

USD only ever **adds**. If you published a chair in a shot and delete it from your scene, the next version still has it, because it's in your earlier layer.

Hide it instead: publish it with its visibility off.

If something has to disappear completely, for example a broken variant, it can be removed from the files by hand. That's a job for your TD, since a small mistake breaks the asset for everyone.

## Watch it in action

<Embed src="https://www.youtube-nocookie.com/embed/1KqrIRCi_EQ" title="Video: USD adoption and the AYON USD workflow" height="420px" />

## Learn more

- [OpenUSD in the pipeline](../../../reference/pipeline/openusd.md): the layers, the order, and the files on disk.
