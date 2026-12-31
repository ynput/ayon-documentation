---
title: "Setting up the USD resolver"
sidebar_label: "USD resolver"
description: "How to set up the AYON USD resolver, let assets follow the latest or hero version, pin versions for the farm, redirect a broken one, and debug it."
icon: openusd
help_article: 4862376
guide_for: usd
---

# Setting up the USD resolver

Normally, a USD file points to other files by their path, and always to that one version. With the resolver, it can point to *the latest chair*, and AYON finds out what that is when the file is opened.

You need the OpenUSD addon in your production bundle, see [Install and update addons](../install-and-update-addons.md).

Such a reference looks like this:

```
ayon://my_project/assets/chair?product=usdAsset&version=latest&representation=usd
```

Instead of `latest`, it can be `hero` or a fixed number.

**In short**

1. [Turn on the distribution](#turn-it-on) and enter the LakeFS credentials.
2. Add your Houdini, Maya and other versions as aliases, in the same place.
3. [Keep the pinning file on](#on-the-farm-pin-the-versions), so a render doesn't change halfway.

## Turn it on

In the settings of the OpenUSD addon:

1. Turn on **Binary distribution**, so workstations get the resolver by themselves.
2. Enter the **LakeFS credentials**. You get them from Ynput support. If you'd rather keep the resolver in a folder of your own, set the **Distribution type** to *Configure via local path* instead.
3. Under **Resolver application paths**, add your versions as aliases. If your Houdini variant is called `21-0-596`, that's `houdini/21-0-596`.

![The application aliases](assets/usd-resolver/usd-resolver-04.webp)

Start Houdini from AYON and load an asset by its URI. If it appears, you're done.

:::caution Maya 2026.2

It comes with two versions of USD, and the resolver only works with the newer one. [OpenUSD in Maya](../../../reference/pipeline/openusd.md#maya) says what to set.

:::

## On the farm: pin the versions

*Latest* is dangerous during a render. If someone publishes a new chair after half of the frames, the second half has a different chair.

That's why Houdini writes a **pinning file** when you publish a render. It holds what every reference meant at that moment, and all the render nodes use it. They also don't have to ask the server, which matters when there are hundreds of them.

Check that **Generate USD Resolver pinning file on publish** is on. You find the file next to the render as `__render___pin.json`.

**Emergency:** version 5 of an asset is broken, and the job is already running. Open the pinning file, change the path to version 4, and start the failed frames again.

## In a scene: redirect something

To try your own file in place of a published one, without touching the shot, write a small mapping:

```json
{
  "mappingPairs": {
    "ayon://my_project/assets/chair?product=usdAsset&version=latest&representation=usd":
    "ayon://my_project/assets/chair?product=usdAsset&version=6&representation=usd"
  }
}
```

In Solaris, add a **Configure Stage** node, and set **Resolver Context Asset** to this file. The Scene Graph Layers panel shows which version you're getting.

![The redirected version](assets/usd-resolver/usd-resolver-10.webp)

The target can also be a normal file on your disk.

## Find out what's wrong

You don't need to start Houdini to test a reference. Select a task in the Launcher, open **Terminal** with your Houdini version, and ask:

```
usdresolve "ayon://my_project/assets/chair?product=usdAsset&version=latest&representation=usd"
```

You get the path, or an error. `usdview` with the same address opens it.

On Windows, the USD tools that come with Houdini fail if there are spaces in its path. Set `HFS` to the short form, such as `C:/PROGRA~1/SIDEEF~1/HOUDIN~1.596`.

For more detail in the log, set the **Resolver log level** to *Info*, and `TF_DEBUG` to `AYONUSDRESOLVER_*` in the addon's settings.

## Learn more

- [OpenUSD in the pipeline](../../../reference/pipeline/openusd.md): entity URIs, pinning and mapping in full.
- [OpenUSD settings](../../../reference/addons/usd/settings.md)
