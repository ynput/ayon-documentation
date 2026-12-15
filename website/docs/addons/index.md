---
title: Addons
sidebar_position: 0
description: "A catalogue of all AYON addons as cards: for each addon what it adds to AYON (frontend, pipeline, services, server), its license and its status, with a search and filters by category, what it adds and license."
---

# Addons

AYON is modular: integrations with applications, trackers, render farms and review tools, production management features and many pipeline features are addons. Each card shows the chips of the addon page:

- **What it adds:** <AddonChips adds="frontend" /> pages, tabs or web actions in the AYON web app, <AddonChips adds="pipeline" /> client code on workstations, <AddonChips adds="services" /> services next to the AYON server, <AddonChips adds="server" /> endpoints, events and stored data.
- **License and status:** <AddonChips flags="" /> every edition, <AddonChips flags="licensed power-feature" /> the Pro or Studio plan, <AddonChips flags="studio-only" /> the Studio plan, <AddonChips flags="licensed" only="Paid on Pro" /> bought separately on Pro, <AddonChips flags="cloud-only" license={false} /> Ynput Cloud only, <AddonChips flags="alpha" license={false} /> experimental, <AddonChips flags="unreleased" license={false} /> not in the AYON Market yet, <AddonChips archived license={false} /> no longer developed.

<TableFilter columns={["Category", "Adds", "License"]} noun="addons" placeholder="Search the addons">
<AddonCards>
<AddonCard to="/docs/addons/3d-applications/3dequalizer" icon="3dequalizer" name="3DEqualizer" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/3dsmax" icon="3dsmax" name="3ds Max" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/3rd-party-binaries" icon="ayon" name="3rd party binaries" category="Essentials" adds="pipeline server" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/after-effects" icon="after-effects" name="After Effects" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/third-party-trackers/airtable" icon="airtable" name="Airtable" category="Production trackers" adds="pipeline services server" flags="" />
<AddonCard to="/docs/addons/essentials/applications" icon="ayon" name="Applications" category="Essentials" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/pipeline-features/archival-tool" icon="archival-tool" name="ArchivalTool" category="Pipeline features" adds="frontend pipeline server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/production-tracking/mcp" name="AYON MCP server" category="Production tracking" adds="services server" flags="alpha unreleased" />
<AddonCard to="/docs/addons/pipeline-features/batch-delivery" icon="batch-delivery" name="Batch delivery" category="Pipeline features" adds="frontend pipeline services server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/pipeline-features/batch-ingest" name="BatchIngest" category="Pipeline features" adds="pipeline" flags="licensed power-feature" />
<AddonCard to="/docs/addons/3d-applications/blender" icon="blender" name="Blender" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/celaction" icon="celaction" name="CelAction" category="2D drawing applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/cinema4d" icon="cinema4d" name="Cinema4D" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/integrations/clockify" icon="clockify" name="Clockify" category="Other integrations" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/ai/comfyui" icon="comfyui" name="ComfyUI" category="AI" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/core" icon="ayon-black" name="Core" category="Essentials" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/resolve" icon="resolve" name="DaVinci Resolve" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/farm-managers/deadline" icon="deadline" name="Deadline" category="Farm managers" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/farm-managers/deadline-cloud" icon="deadline-cloud" name="Deadline Cloud" category="Farm managers" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/review-and-media-players/djv" icon="djv" name="DJV player" category="Review and media players" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/flame" icon="flame" name="Flame" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/third-party-trackers/flow-shotgrid" icon="flow-shotgrid" name="Flow (ShotGrid)" category="Production trackers" adds="frontend pipeline services server" flags="" />
<AddonCard to="/docs/addons/third-party-trackers/ftrack" icon="ftrack" name="ftrack" category="Production trackers" adds="pipeline services server" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/fusion" icon="fusion" name="Fusion" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/harmony" icon="harmony" name="Harmony" category="2D drawing applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/integrations/hibob" icon="hibob" name="HiBob" category="Other integrations" adds="services" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/hiero" icon="hiero" name="Hiero" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/houdini" icon="houdini" name="Houdini" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/integrations/jira" icon="jira" name="Jira" category="Other integrations" scope="pipeline-server" flags="" archived />
<AddonCard to="/docs/addons/server-features/keycloak" icon="keycloak" name="Keycloak" category="Access and support" adds="server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/third-party-trackers/kitsu" icon="kitsu" name="Kitsu" category="Production trackers" adds="frontend pipeline services server" flags="" />
<AddonCard to="/docs/addons/3d-applications/marvelous-designer" icon="marvelous-designer" name="Marvelous Designer" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/maya" icon="maya" name="Maya" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/mocha-pro" icon="mocha-pro" name="Mocha Pro" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/motionbuilder" icon="motionbuilder" name="Motionbuilder" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/production-tracking/node-graph" icon="node-graph" name="Node Graph" category="Production tracking" adds="frontend" flags="licensed" />
<AddonCard to="/docs/addons/compositing-editorial-applications/nuke" icon="nuke" name="Nuke" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/ocio" icon="ayon" name="OCIO configs" category="Essentials" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/review-and-media-players/open-rv" icon="open-rv" name="Open RV" category="Review and media players" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/pipeline-features/perforce" icon="perforce" name="Perforce" category="Pipeline features" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/photoshop" icon="photoshop" name="Photoshop" category="2D drawing applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/production-tracking/planner" icon="planner" name="Planner" category="Production tracking" adds="frontend server" flags="licensed beta" />
<AddonCard to="/docs/addons/production-tracking/power-pack" icon="power-pack" name="Power Pack" category="Production tracking" adds="frontend server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/compositing-editorial-applications/premiere-pro" icon="premiere-pro" name="Premiere Pro" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/premium-burnins" icon="premium-burnins" name="Premium burnins" category="Pipeline features" adds="pipeline" flags="licensed power-feature" />
<AddonCard to="/docs/addons/3d-applications/pureref" icon="pureref" name="PureRef" category="3D applications" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/production-tracking/reports" icon="reports" name="Reports" category="Production tracking" adds="frontend server" flags="licensed beta" />
<AddonCard to="/docs/addons/production-tracking/review" icon="review" name="Review" category="Production tracking" adds="frontend server" flags="licensed" />
<AddonCard to="/docs/addons/production-tracking/review-desktop" icon="review" name="Review Desktop" category="Production tracking" adds="frontend pipeline server" flags="licensed beta" />
<AddonCard to="/docs/addons/farm-managers/royal-render" icon="royal-render" name="Royal Render" category="Farm managers" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/compositing-editorial-applications/silhouette" icon="silhouette" name="Silhouette" category="Compositing and editorial applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/sitesync" icon="ayon" name="SiteSync" category="Pipeline features" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/addons/integrations/slack" icon="slack" name="Slack" category="Other integrations" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/slater" icon="slater" name="Slater" category="Pipeline features" adds="frontend pipeline server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/integrations/soko" icon="soko" name="Soko Sync" category="Other integrations" adds="server" flags="" />
<AddonCard to="/docs/addons/3d-applications/speedtree" icon="speedtree" name="SpeedTree" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/server-features/sso" icon="sso" name="SSO" category="Access and support" adds="server" flags="licensed power-feature" />
<AddonCard to="/docs/addons/3d-applications/substance-designer" icon="substance-designer" name="Substance Designer" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/substance-painter" icon="substance-painter" name="Substance Painter" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/review-and-media-players/syncsketch" icon="syncsketch" name="SyncSketch" category="Review and media players" adds="frontend services server" flags="" />
<AddonCard to="/docs/addons/production-tracking/time-tracker" name="Time Tracker" category="Production tracking" adds="frontend server" flags="unreleased" />
<AddonCard to="/docs/addons/integrations/timers-manager" icon="ayon" name="TimersManager" category="Other integrations" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/essentials/traypublisher" icon="ayon" name="TrayPublisher" category="Essentials" adds="frontend pipeline" flags="" />
<AddonCard to="/docs/addons/2d-drawing-applications/tvpaint" icon="tvpaint" name="TVPaint" category="2D drawing applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/3d-applications/unreal" icon="unreal" name="Unreal" category="3D applications" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/usd" icon="openusd" name="USD" category="Pipeline features" adds="pipeline" flags="" />
<AddonCard to="/docs/addons/pipeline-features/version-control" icon="version-control" name="Version Control" category="Pipeline features" adds="pipeline" flags="" archived />
<AddonCard to="/docs/addons/pipeline-features/web-publisher" icon="web-publisher" name="Web Publisher" category="Pipeline features" adds="frontend pipeline services server" flags="licensed" />
<AddonCard to="/docs/addons/automation/workflow" icon="workflow" name="Workflow" category="Automation" adds="frontend pipeline services server" flags="licensed studio-only" />
<AddonCard to="/docs/addons/3d-applications/wrap" icon="wrap" name="Wrap" category="3D applications" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/review-and-media-players/xstudio" icon="xstudio" name="xStudio" category="Review and media players" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/addons/server-features/ynput-cloud" icon="ynput" name="Ynput Cloud" category="Access and support" adds="server" flags="licensed power-feature cloud-only" />
<AddonCard to="/docs/addons/3d-applications/zbrush" icon="zbrush" name="Zbrush" category="3D applications" adds="pipeline" flags="" />
</AddonCards>
</TableFilter>

Almost every addon also has settings, so the cards leave the Settings chip out. An addon with a pipeline part adds its Python dependencies to the bundle's dependency package, so it needs more care when a bundle is put together. The licenses follow the AYON Market, see the [plans](../ayon/plans.md). Every addon page states the addon version it was written and checked for. How addons are installed, activated and configured is described in [how AYON works](../ayon/how-ayon-works/index.md).

## Community addons

The cards list the addons of Ynput. Addons made by the community are not in the AYON Market and not described here. They are downloaded from their repositories, packaged as described in their README, and installed with **Upload Addons** on the [Bundles](../ayon/web-ui/studio/bundles.md#toolbar) page. Their authors support them.

For example, Gaffer has no Ynput addon, although the Applications addon lists a Gaffer application in its [default applications](essentials/applications/settings.md#default-applications). The integration most in use is [RVXStudio/ayon-gaffer](https://github.com/RVXStudio/ayon-gaffer), which RVX uses in production. It follows the way of working of that studio, with its own render layer nodes, and needs Deadline to render. Questions and experience with it are shared in the [gaffer](https://community.ynput.io/tag/gaffer/54) tag of the community forum.
