---
title: "Set up the USD resolver"
sidebar_label: "USD resolver"
description: "How to set up the AYON USD resolver: the USD addon, the binary distribution with the LakeFS keys, the aliases of your application versions, pinning files for the farm, redirecting an entity URI in a scene, and testing a URI with usdresolve."
icon: openusd
help_article: 4862376
guide_for: usd
---

# Set up the USD resolver

With the resolver, USD files refer to products by AYON entity URIs, which can follow the latest version, instead of file paths. To set it up:

1. [Add the USD addon to the production bundle](#add-the-usd-addon-to-the-production-bundle).
2. [Turn on the distribution of the USD resolver](#turn-on-the-distribution-of-the-usd-resolver). It's off by default, and needs keys from Ynput.
3. [Add your application versions to the USD resolver](#add-your-application-versions-to-the-usd-resolver) as aliases.
4. [Check the pinning file of the USD resolver for the farm](#check-the-pinning-file-of-the-usd-resolver-for-the-farm). It's on by default.
5. [Test an entity URI with the USD resolver](#test-an-entity-uri-with-the-usd-resolver).

## Add the USD addon to the production bundle

Install the **USD** addon from the Market. Then set its version in the bundle, see [Install and update addons](../install-and-update-addons.md).

## Turn on the distribution of the USD resolver

<SettingLocation uri="ayon+settings://usd/distribution" scope="studio project" />

1. Turn on **Enabled**.
2. Ask Ynput support for the keys, and set **Access Key ID** and **Secret Access Key** under **LakeFS Distribution Settings**. Keep the server and the repository as they are.

The workstations then download the resolver that fits the application at launch. To use a resolver in a folder of your own, set **Distribution type** to **Configure via local path**, see [Local Distribution Settings](../../../reference/addons/usd/settings.md#local-distribution-settings).

## Add your application versions to the USD resolver

<SettingLocation uri="ayon+settings://usd/distribution/lake_fs" scope="studio project" />

**Resolver Application Paths** has an entry for each supported application, such as Houdini 21.0 or Maya 2026. When the variant of the studio has another name, add it to **Application Alias** of the entry, as `<application>/<variant>`:

```text
houdini/21-0-596
```

![The application aliases](assets/usd-resolver/usd-resolver-04.webp)

:::caution Maya 2026.2

It comes with two versions of USD, and the resolver works with the newer one only. What to set is in [OpenUSD](../../../reference/pipeline/openusd.md#maya).

:::

## Check the pinning file of the USD resolver for the farm

With `version=latest`, a render could change while it runs, when someone publishes a new version of an asset. So publishing a USD render from Houdini writes a pinning file, `<name>_pin.json`, next to the USD file. It holds the path of every entity URI, and the render nodes use it instead of asking the server.

Keep **Generate USD Resolver Pinning file on publish** on, see [Publish plugins](../../../reference/addons/usd/settings.md#publish-plugins).

When an asset turns out to be broken while the job runs, change its path in the pinning file to another version, and requeue the failed frames.

## Test an entity URI with the USD resolver

In the Launcher, select a task and start **Terminal** with your Houdini version. Then ask for the path of a URI:

```bash
usdresolve "ayon://my_project/assets/chair?product=usdAsset&version=latest&representation=usd"
```

`version` can be `latest`, `hero` or a number. `usdview` with the same URI opens the file.

On Windows, the USD tools of Houdini fail when its path has spaces. Set `HFS` to the short form of the path, for example `C:/PROGRA~1/SIDEEF~1/HOUDIN~1.596`.

For more details in the log, set **Resolver Log Level** to **Info** in the [USD settings](../../../reference/addons/usd/settings.md).

## Redirect an entity URI in a scene

To use another file for a URI without changing the shot, write a mapping file:

```json title="mapping.json"
{
  "mappingPairs": {
    "ayon://my_project/assets/chair?product=usdAsset&version=latest&representation=usd":
    "ayon://my_project/assets/chair?product=usdAsset&version=6&representation=usd"
  }
}
```

In Solaris, add a **Configure Stage** node, and set **Resolver Context Asset** to this file. The target can also be a path on the disk. The Scene Graph Layers panel shows the version that is used.

![The redirected version](assets/usd-resolver/usd-resolver-10.webp)

## Learn more

- [OpenUSD in the pipeline](../../../reference/pipeline/openusd.md): entity URIs, pinning and mapping.
- [USD addon](../../../reference/addons/usd/index.md)
- [USD addon settings](../../../reference/addons/usd/settings.md)
