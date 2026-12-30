---
title: "Working with Maya"
sidebar_label: "Maya"
description: "How to work with AYON in Maya: save, publish and load your first product, and find the walkthroughs for looks, rigs, animation, layouts, rendering, hair, proxies and USD."
icon: maya
help_article: 6811988
guide_for: maya
---

# Working with Maya

AYON adds its pipeline tools to Maya. You save, publish and load from one menu, and model, rig, animate and light the way you always do.

## Quick Start

<Columns widths="68 32">
<Column>

Start Maya from the AYON launcher, on the task you want to work on. AYON remembers that task, and calls it your **context**. You can always see it at the top of the **AYON** menu.

Save your scene with **Work Files...** in that menu. AYON takes care of the folder and the file name.

Now publish something. Make a sphere and put it in a group. Select the group, open **Create...**, choose **Model** and click **Create**. A set called `modelMain` appears in the Outliner. That's your **product**: whatever is in the set gets published, and the rest of the scene stays with you. Click **Publish**, and you have version 1 of your model. Each publish adds a new version of it.

To see what the others see, open **Load...**, find your model, right-click it and choose **Reference**. From then on, **Manage...** shows which version you're using, and lets you update it when there's a newer one.

</Column>
<Column>

![The AYON menu in Maya, with the context on top](assets/maya-01.webp)

</Column>
</Columns>

:::tip Does AYON need a specific way of doing things?

Not while you work. When you publish, the part you share has to be tidy: one top group, and nothing in it that doesn't belong. Your studio may add its own rules, such as naming. AYON tells you what to fix, and can often fix it for you.

:::

## Walkthroughs

<Cards>
<Card icon="swap_vert" title="Publishing and loading" href="/docs/guides/artists/dcc/maya/publishing-and-loading">Publish models, looks and caches, add a turntable, and load, dress and update published work.</Card>
<Card icon="accessibility_new" title="Rigging and animation" href="/docs/guides/artists/dcc/maya/rigging-and-animation">Publish a rig the animators can trust, then animate it and publish the result.</Card>
<Card icon="grid_view" title="Layout" href="/docs/guides/artists/dcc/maya/layout">Build a set from published assets, or lay out a whole sequence at once.</Card>
<Card icon="movie" title="Rendering" href="/docs/guides/artists/dcc/maya/rendering">Publish your render layers through the farm, and reuse render settings between scenes.</Card>
<Card icon="brush" title="Hair and fur" href="/docs/guides/artists/dcc/maya/hair-and-fur">Publish a groom from XGen, Yeti or Ornatrix, and connect it to the animation.</Card>
<Card icon="deployed_code" title="Render proxies" href="/docs/guides/artists/dcc/maya/render-proxies">Use standins and proxies from Arnold, V-Ray and Redshift to keep heavy scenes light.</Card>
<Card icon="layers" title="OpenUSD" href="/docs/guides/artists/dcc/maya/openusd">Work on USD assets and shots together with other departments.</Card>
<Card icon="account_tree" title="Multiverse" href="/docs/guides/artists/dcc/maya/multiverse">Publish and load USD through the Multiverse plugin.</Card>
<Card icon="start" title="Initialize the workfile" href="/docs/guides/artists/dcc/maya/initialize-the-workfile">Match the scene to the task, or start from a template that's ready to work in.</Card>
</Cards>

## Learn more

- [Maya addon](../../../../reference/addons/maya/index.md): what the addon adds and how it is set up.
- [Pipeline reference](../../../../reference/addons/maya/pipeline.md): every product, loader and publish check.
