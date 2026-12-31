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
<AddonCard to="/docs/reference/addons/3dequalizer" icon="3dequalizer" name="3DEqualizer" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/3dsmax" icon="3dsmax" name="3ds Max" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/3rd-party-binaries" icon="ayon" name="3rd party binaries" adds="pipeline server" flags="" />
<AddonCard to="/docs/reference/addons/after-effects" icon="after-effects" name="After Effects" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/airtable" icon="airtable" name="Airtable" adds="pipeline services server" flags="" />
<AddonCard to="/docs/reference/addons/applications" icon="ayon" name="Applications" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/reference/addons/archival-tool" icon="archival-tool" name="ArchivalTool" adds="frontend pipeline server" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/batch-delivery" icon="batch-delivery" name="Batch delivery" adds="frontend pipeline services server" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/batch-ingest" name="BatchIngest" adds="pipeline" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/blender" icon="blender" name="Blender" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/celaction" icon="celaction" name="CelAction" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/cinema4d" icon="cinema4d" name="Cinema4D" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/clockify" icon="clockify" name="Clockify" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/comfyui" icon="comfyui" name="ComfyUI" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/core" icon="ayon-black" name="Core" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/reference/addons/resolve" icon="resolve" name="DaVinci Resolve" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/deadline" icon="deadline" name="Deadline" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/deadline-cloud" icon="deadline-cloud" name="Deadline Cloud" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/reference/addons/djv" icon="djv" name="DJV player" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/flame" icon="flame" name="Flame" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/flow-shotgrid" icon="flow-shotgrid" name="Flow (ShotGrid)" adds="frontend pipeline services server" flags="" />
<AddonCard to="/docs/reference/addons/ftrack" icon="ftrack" name="ftrack" adds="pipeline services server" flags="" />
<AddonCard to="/docs/reference/addons/fusion" icon="fusion" name="Fusion" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/harmony" icon="harmony" name="Harmony" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/hibob" icon="hibob" name="HiBob" adds="services" flags="" />
<AddonCard to="/docs/reference/addons/hiero" icon="hiero" name="Hiero" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/houdini" icon="houdini" name="Houdini" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/jira" icon="jira" name="Jira" scope="pipeline-server" flags="" archived />
<AddonCard to="/docs/reference/addons/keycloak" icon="keycloak" name="Keycloak" adds="server" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/kitsu" icon="kitsu" name="Kitsu" adds="frontend pipeline services server" flags="" />
<AddonCard to="/docs/reference/addons/marvelous-designer" icon="marvelous-designer" name="Marvelous Designer" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/maya" icon="maya" name="Maya" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/mcp" name="MCP server" adds="services server" flags="alpha unreleased" />
<AddonCard to="/docs/reference/addons/mocha-pro" icon="mocha-pro" name="Mocha Pro" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/motionbuilder" icon="motionbuilder" name="Motionbuilder" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/node-graph" icon="node-graph" name="Node Graph" adds="frontend" flags="licensed" />
<AddonCard to="/docs/reference/addons/nuke" icon="nuke" name="Nuke" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/ocio" icon="ayon" name="OCIO configs" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/open-rv" icon="open-rv" name="Open RV" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/reference/addons/perforce" icon="perforce" name="Perforce" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/photoshop" icon="photoshop" name="Photoshop" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/planner" icon="planner" name="Planner" adds="frontend server" flags="licensed beta" />
<AddonCard to="/docs/reference/addons/power-pack" icon="power-pack" name="Power Pack" adds="frontend server" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/premiere-pro" icon="premiere-pro" name="Premiere Pro" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/premium-burnins" icon="premium-burnins" name="Premium burnins" adds="pipeline" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/pureref" icon="pureref" name="PureRef" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/reference/addons/reports" icon="reports" name="Reports" adds="frontend server" flags="licensed beta" />
<AddonCard to="/docs/reference/addons/review" icon="review" name="Review" adds="frontend server" flags="licensed" />
<AddonCard to="/docs/reference/addons/review-desktop" icon="review" name="Review Desktop" adds="frontend pipeline server" flags="licensed beta" />
<AddonCard to="/docs/reference/addons/royal-render" icon="royal-render" name="Royal Render" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/silhouette" icon="silhouette" name="Silhouette" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/sitesync" icon="ayon" name="SiteSync" adds="frontend pipeline server" flags="" />
<AddonCard to="/docs/reference/addons/slack" icon="slack" name="Slack" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/slater" icon="slater" name="Slater" adds="frontend pipeline server" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/soko" icon="soko" name="Soko Sync" adds="server" flags="" />
<AddonCard to="/docs/reference/addons/speedtree" icon="speedtree" name="SpeedTree" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/sso" icon="sso" name="SSO" adds="server" flags="licensed power-feature" />
<AddonCard to="/docs/reference/addons/substance-designer" icon="substance-designer" name="Substance Designer" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/substance-painter" icon="substance-painter" name="Substance Painter" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/syncsketch" icon="syncsketch" name="SyncSketch" adds="frontend services server" flags="" />
<AddonCard to="/docs/reference/addons/timers-manager" icon="ayon" name="TimersManager" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/traypublisher" icon="ayon" name="TrayPublisher" adds="frontend pipeline" flags="" />
<AddonCard to="/docs/reference/addons/tvpaint" icon="tvpaint" name="TVPaint" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/unreal" icon="unreal" name="Unreal" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/usd" icon="openusd" name="USD" adds="pipeline" flags="" />
<AddonCard to="/docs/reference/addons/version-control" icon="version-control" name="Version Control" adds="pipeline" flags="" archived />
<AddonCard to="/docs/reference/addons/web-publisher" icon="web-publisher" name="Web Publisher" adds="frontend pipeline services server" flags="licensed" />
<AddonCard to="/docs/reference/addons/workflow" icon="workflow" name="Workflow" adds="frontend pipeline services server" flags="licensed studio-only" />
<AddonCard to="/docs/reference/addons/wrap" icon="wrap" name="Wrap" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/reference/addons/xstudio" icon="xstudio" name="xStudio" adds="pipeline" flags="unreleased" />
<AddonCard to="/docs/reference/addons/ynput-cloud" icon="ynput" name="Ynput Cloud" adds="server" flags="licensed power-feature cloud-only" />
<AddonCard to="/docs/reference/addons/zbrush" icon="zbrush" name="Zbrush" adds="pipeline" flags="" />
</AddonCards>
</TableFilter>

Almost every addon also has settings, so the cards leave the Settings chip out. An addon with a pipeline part adds its Python dependencies to the bundle's dependency package, so it needs more care when a bundle is put together. The licenses follow the AYON Market. Every addon page states the addon version it was written and checked for. How addons are installed, activated and configured is described in [how AYON works](../server/index.md).

## Community addons

The cards list the addons of Ynput. Addons made by the community are not in the AYON Market and not described here. They are downloaded from their repositories, packaged as described in their README, and installed with **Upload Addons** on the [Bundles](../web-ui/studio/bundles.md#toolbar) page. Their authors support them.

For example, Gaffer has no Ynput addon, although the Applications addon lists a Gaffer application in its [default applications](applications/settings.md#default-applications). The integration most in use is [RVXStudio/ayon-gaffer](https://github.com/RVXStudio/ayon-gaffer), which RVX uses in production. It follows the way of working of that studio, with its own render layer nodes, and needs Deadline to render. Questions and experience with it are shared in the [gaffer](https://community.ynput.io/tag/gaffer/54) tag of the community forum.
