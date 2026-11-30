/**
 * The icons of the docs: the page icon (`icon:` front matter, shown before the title and
 * in the sidebar) and <Icon name="..." /> in headings, tables and text. Rules: README >
 * Icons; scripts/check_icons.py checks them.
 *
 * One entry per icon:
 *   src:     a file in static/img/icons/: a 96×96 webp with a transparent background, or
 *            an svg
 *   dark:    a second file, shown on the dark theme instead of `src`
 *   invert:  "dark" or "light": a black or white icon that would disappear on that
 *            theme is drawn inverted there, keeping the hue of its other colors
 *   outline: "dark" or "light": an icon whose color matters (the white dev tray icon)
 *            gets a thin outline on that theme instead
 *   tile:    true when the logo itself is a filled square, so its corners are not
 *            transparent (Houdini, SyncSketch)
 *   label:   what the icon stands for, read by screen readers when the icon stands alone
 */
const icons = {
    // The AYON logo in four colors: the bundle modes (production, staging, dev) and Core
    ayon: { src: "ayon.webp", label: "AYON" },
    "ayon-dev": { src: "ayon-dev.webp", label: "AYON dev", outline: "light" },
    "ayon-staging": { src: "ayon-staging.webp", label: "AYON staging" },
    "ayon-black": { src: "ayon-black.webp", label: "AYON", outline: "dark" },
    ynput: { src: "ynput.webp", label: "Ynput", invert: "dark" },
    openusd: { src: "openusd.svg", label: "OpenUSD" },
    "batch-delivery": { src: "batch-delivery.webp", label: "Batch Delivery" },
    pureref: { src: "pureref.webp", label: "PureRef" },
    slater: { src: "slater.webp", label: "Slater" },
    workflow: { src: "workflow.webp", label: "Workflow" },
    // AYON Market addon icons (imported once from the Market, 2026-11-30)
    celaction: { src: "celaction.webp", label: "CelAction" },
    harmony: { src: "harmony.webp", label: "Harmony" },
    photoshop: { src: "photoshop.svg", label: "Photoshop" },
    tvpaint: { src: "tvpaint.webp", label: "TVPaint" },
    "3dequalizer": { src: "3dequalizer.webp", label: "3DEqualizer", invert: "light" },
    "3dsmax": { src: "3dsmax.webp", label: "3dsMax" },
    blender: { src: "blender.svg", label: "Blender" },
    cinema4d: { src: "cinema4d.svg", label: "Cinema4D" },
    houdini: { src: "houdini.svg", label: "Houdini", tile: true },
    "marvelous-designer": { src: "marvelous-designer.webp", label: "Marvelous Designer" },
    maya: { src: "maya.webp", label: "Maya" },
    motionbuilder: { src: "motionbuilder.webp", label: "Motionbuilder" },
    "substance-designer": { src: "substance-designer.webp", label: "Substance Designer" },
    "substance-painter": { src: "substance-painter.webp", label: "Substance Painter" },
    unreal: { src: "unreal.webp", label: "Unreal", invert: "dark" },
    zbrush: { src: "zbrush.svg", label: "Zbrush" },
    comfyui: { src: "comfyui.webp", label: "ComfyUI" },
    "after-effects": { src: "after-effects.svg", label: "After Effects" },
    flame: { src: "flame.webp", label: "Flame" },
    fusion: { src: "fusion.webp", label: "Fusion" },
    hiero: { src: "hiero.webp", label: "Hiero" },
    "mocha-pro": { src: "mocha-pro.webp", label: "Mocha Pro", tile: true },
    nuke: { src: "nuke.webp", label: "Nuke" },
    "premiere-pro": { src: "premiere-pro.svg", label: "Premiere Pro" },
    resolve: { src: "resolve.webp", label: "Resolve" },
    silhouette: { src: "silhouette.webp", label: "Silhouette", tile: true },
    "deadline-cloud": { src: "deadline-cloud.webp", label: "AWS Deadline Cloud" },
    deadline: { src: "deadline.webp", label: "Deadline" },
    "royal-render": { src: "royal-render.webp", label: "Royal Render" },
    clockify: { src: "clockify.webp", label: "Clockify" },
    hibob: { src: "hibob.webp", label: "HiBob" },
    jira: { src: "jira.webp", label: "Jira" },
    slack: { src: "slack.webp", label: "Slack" },
    soko: { src: "soko.webp", label: "Soko Sync" },
    "archival-tool": { src: "archival-tool.webp", label: "ArchivalTool" },
    perforce: { src: "perforce.webp", label: "Perforce P4" },
    "premium-burnins": { src: "premium-burnins.webp", label: "Premium burnins" },
    "version-control": { src: "version-control.webp", label: "Version Control", invert: "dark" },
    "web-publisher": { src: "web-publisher.webp", label: "Web Publisher" },
    "node-graph": { src: "node-graph.webp", label: "Node Graph" },
    planner: { src: "planner.webp", label: "Planner" },
    "power-pack": { src: "power-pack.webp", label: "Power Features" },
    reports: { src: "reports.webp", label: "Reports" },
    review: { src: "review.webp", label: "Review" },
    djv: { src: "djv.svg", label: "DJV player" },
    "open-rv": { src: "open-rv.webp", label: "Open RV" },
    keycloak: { src: "keycloak.webp", label: "Keycloak" },
    sso: { src: "sso.webp", label: "SSO", tile: true },
    airtable: { src: "airtable.webp", label: "Airtable" },
    "flow-shotgrid": { src: "flow-shotgrid.webp", label: "Shotgrid/Flow" },
    ftrack: { src: "ftrack.webp", label: "ftrack", outline: "dark" },
    kitsu: { src: "kitsu.webp", label: "Kitsu" },
    // Official application icons of the DCCs (imported once, 2026-11-30)
    speedtree: { src: "speedtree.webp", label: "SpeedTree" },
    syncsketch: { src: "syncsketch.webp", label: "SyncSketch", tile: true },
    wrap: { src: "wrap.webp", label: "Wrap", outline: "dark" },
    xstudio: { src: "xstudio.svg", label: "xSTUDIO" },
    // The other applications of the multi-application addons (Flame, Nuke, Hiero,
    // Marvelous Designer), from ayon-applications public/icons (develop, 2026-11-30)
    "flame-assist": { src: "flame-assist.webp", label: "Flame Assist" },
    flare: { src: "flare.webp", label: "Flare" },
    nukex: { src: "nukex.webp", label: "NukeX" },
    "nuke-studio": { src: "nuke-studio.webp", label: "Nuke Studio" },
    clo: { src: "clo.webp", label: "CLO 3D" },
};

export default icons;
