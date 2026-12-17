---
title: Addons
sidebar_position: 0
description: "A catalogue of all AYON addons as cards: for each addon what it adds to AYON (frontend, pipeline, services, server), its license and its status, with a search and a filter by what it adds, license and status."
---

# Addons

AYON is modular: integrations with applications, trackers, render farms and review tools, production management features and many pipeline features are addons. Each card shows the chips of the addon page:

- **What it adds:** <AddonChips adds="frontend" /> pages, tabs or web actions in the AYON web app, <AddonChips adds="pipeline" /> client code on workstations, <AddonChips adds="services" /> services next to the AYON server, <AddonChips adds="server" /> endpoints, events and stored data.
- **License and status:** <AddonChips flags="" /> free, <AddonChips flags="licensed" /> needs a subscription, <AddonChips flags="cloud-only" license={false} /> Ynput Cloud only, <AddonChips flags="alpha" license={false} /> experimental, <AddonChips flags="unreleased" license={false} /> not in the AYON Market yet, <AddonChips archived license={false} /> no longer developed.

<TableFilter columns={["Adds", "License", "Status"]} combine="Filter" noun="addons" placeholder="Search the addons">
<AddonCards>
<AddonCard to="/docs/addons/3d-applications/3dequalizer" icon="3dequalizer" name="3DEqualizer" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/3dsmax" icon="3dsmax" name="3ds Max" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/3rd-party-binaries" icon="ayon" name="3rd party binaries" adds="pipeline server" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/after-effects" icon="after-effects" name="After Effects" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/third-party-trackers/airtable" icon="airtable" name="Airtable" adds="pipeline services server" flags="" />
<AddonCard to="/docs/addons/essentials/applications" icon="ayon" name="Applications" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/pipeline-features/archival-tool" icon="archival-tool" name="ArchivalTool" adds="frontend pipeline server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/production-tracking/mcp" name="AYON MCP server" adds="services server" flags="alpha unreleased" />
<AddonCard to="/docs/addons/pipeline-features/batch-delivery" icon="batch-delivery" name="Batch delivery" adds="frontend pipeline services server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/pipeline-features/batch-ingest" name="BatchIngest" adds="pipeline" flags="licensed power-feature" />
<AddonCard to="/docs/addons/3d-applications/blender" icon="blender" name="Blender" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/celaction" icon="celaction" name="CelAction" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/cinema4d" icon="cinema4d" name="Cinema4D" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/integrations/clockify" icon="clockify" name="Clockify" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/ai/comfyui" icon="comfyui" name="ComfyUI" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/core" icon="ayon-black" name="Core" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/resolve" icon="resolve" name="DaVinci Resolve" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/farm-managers/deadline" icon="deadline" name="Deadline" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/farm-managers/deadline-cloud" icon="deadline-cloud" name="Deadline Cloud" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/review-and-media-players/djv" icon="djv" name="DJV player" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/flame" icon="flame" name="Flame" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/third-party-trackers/flow-shotgrid" icon="flow-shotgrid" name="Flow (ShotGrid)" adds="frontend pipeline services server" flags="" />
<AddonCard to="/docs/addons/third-party-trackers/ftrack" icon="ftrack" name="ftrack" adds="pipeline services server" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/fusion" icon="fusion" name="Fusion" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/harmony" icon="harmony" name="Harmony" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/integrations/hibob" icon="hibob" name="HiBob" adds="services" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/hiero" icon="hiero" name="Hiero" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/houdini" icon="houdini" name="Houdini" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/integrations/jira" icon="jira" name="Jira" scope="pipeline-server" flags="" archived />
<AddonCard to="/docs/addons/server-features/keycloak" icon="keycloak" name="Keycloak" adds="server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/third-party-trackers/kitsu" icon="kitsu" name="Kitsu" adds="frontend pipeline services server" flags="" />
<AddonCard to="/docs/addons/3d-applications/marvelous-designer" icon="marvelous-designer" name="Marvelous Designer" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/maya" icon="maya" name="Maya" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/mocha-pro" icon="mocha-pro" name="Mocha Pro" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/motionbuilder" icon="motionbuilder" name="Motionbuilder" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/production-tracking/node-graph" icon="node-graph" name="Node Graph" adds="frontend" flags="licensed" />
<AddonCard to="/docs/addons/compositing-editorial-applications/nuke" icon="nuke" name="Nuke" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/ocio" icon="ayon" name="OCIO configs" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/review-and-media-players/open-rv" icon="open-rv" name="Open RV" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/pipeline-features/perforce" icon="perforce" name="Perforce" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/photoshop" icon="photoshop" name="Photoshop" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/production-tracking/planner" icon="planner" name="Planner" adds="frontend server" flags="licensed beta" />
<AddonCard to="/docs/addons/production-tracking/power-pack" icon="power-pack" name="Power Pack" adds="frontend server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/compositing-editorial-applications/premiere-pro" icon="premiere-pro" name="Premiere Pro" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/premium-burnins" icon="premium-burnins" name="Premium burnins" adds="pipeline" flags="licensed power-feature" />
<AddonCard to="/docs/addons/3d-applications/pureref" icon="pureref" name="PureRef" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/production-tracking/reports" icon="reports" name="Reports" adds="frontend server" flags="licensed beta" />
<AddonCard to="/docs/addons/production-tracking/review" icon="review" name="Review" adds="frontend server" flags="licensed" />
<AddonCard to="/docs/addons/production-tracking/review-desktop" icon="review" name="Review Desktop" adds="frontend pipeline server" flags="licensed beta" />
<AddonCard to="/docs/addons/farm-managers/royal-render" icon="royal-render" name="Royal Render" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/silhouette" icon="silhouette" name="Silhouette" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/sitesync" icon="ayon" name="SiteSync" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/integrations/slack" icon="slack" name="Slack" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/slater" icon="slater" name="Slater" adds="frontend pipeline server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/integrations/soko" icon="soko" name="Soko Sync" adds="server" flags="" />
<AddonCard to="/docs/addons/3d-applications/speedtree" icon="speedtree" name="SpeedTree" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/server-features/sso" icon="sso" name="SSO" adds="server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/3d-applications/substance-designer" icon="substance-designer" name="Substance Designer" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/substance-painter" icon="substance-painter" name="Substance Painter" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/review-and-media-players/syncsketch" icon="syncsketch" name="SyncSketch" adds="frontend services server" flags="" />
<AddonCard to="/docs/addons/integrations/timers-manager" icon="ayon" name="TimersManager" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/traypublisher" icon="ayon" name="TrayPublisher" adds="frontend pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/tvpaint" icon="tvpaint" name="TVPaint" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/unreal" icon="unreal" name="Unreal" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/usd" icon="openusd" name="USD" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/version-control" icon="version-control" name="Version Control" adds="pipeline" flags="" archived />
<AddonCard to="/docs/addons/pipeline-features/web-publisher" icon="web-publisher" name="Web Publisher" adds="frontend pipeline services server" flags="licensed" />
<AddonCard to="/docs/addons/automation/workflow" icon="workflow" name="Workflow" adds="frontend pipeline services server" flags="licensed studio-only" />
<AddonCard to="/docs/addons/3d-applications/wrap" icon="wrap" name="Wrap" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/review-and-media-players/xstudio" icon="xstudio" name="xStudio" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/server-features/ynput-cloud" icon="ynput" name="Ynput Cloud" adds="server" flags="licensed power-feature cloud-only" />
<AddonCard to="/docs/addons/3d-applications/zbrush" icon="zbrush" name="Zbrush" adds="pipeline" flags="" />
</AddonCards>
</TableFilter>

Almost every addon also has settings, so the cards leave the Settings chip out. An addon with a pipeline part adds its Python dependencies to the bundle's dependency package, so it needs more care when a bundle is put together. The licenses follow the AYON Market. Every addon page states the addon version it was written and checked for. How addons are installed, activated and configured is described in [how AYON works](../ayon/how-ayon-works/index.md).

## Community addons

The cards list the addons of Ynput. Addons made by the community are not in the AYON Market and not described here. They are downloaded from their repositories, packaged as described in their README, and installed with **Upload Addons** on the [Bundles](../ayon/web-ui/studio/bundles.md#toolbar) page. Their authors support them.

For example, Gaffer has no Ynput addon, although the Applications addon lists a Gaffer application in its [default applications](essentials/applications/settings.md#default-applications). The integration most in use is [RVXStudio/ayon-gaffer](https://github.com/RVXStudio/ayon-gaffer), which RVX uses in production. It follows the way of working of that studio, with its own render layer nodes, and needs Deadline to render. Questions and experience with it are shared in the [gaffer](https://community.ynput.io/tag/gaffer/54) tag of the community forum.
