const fs = require("fs");
const path = require("path");

// The `icon:` front matter of a page (see README > Icons), or undefined.
function pageIcon(id) {
    for (const ext of [".md", ".mdx"]) {
        const file = path.join(__dirname, "docs", id + ext);
        if (fs.existsSync(file)) {
            const front = fs.readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
            const icon = front && front[1].match(/^icon:\s*["']?([\w-]+)/m);
            return icon ? icon[1] : undefined;
        }
    }
    return undefined;
}

// Gives each sidebar item the icon of its page: a doc item its own, a category the
// icon of the page it links to. The sidebar items draw it (src/theme/DocSidebarItem).
function withIcons(items) {
    return items.map((item) => {
        const id = typeof item == "string" ? item : item.type == "doc" ? item.id : item.link?.type == "doc" ? item.link.id : undefined;
        const icon = id && pageIcon(id);
        if (typeof item == "string") {
            return icon ? { type: "doc", id: item, customProps: { icon } } : item;
        }
        const out = item.items ? { ...item, items: withIcons(item.items) } : { ...item };
        if (icon) {
            out.customProps = { ...out.customProps, icon };
        }
        return out;
    });
}

function sorted(a, b) {
    const nameA = typeof a == "string" ? a : a.items[0] || a.label;
    const nameB = typeof b == "string" ? b : b.items[0] || b.label;
    return nameA > nameB ? 1 : -1;
}

// One sidebar per group. Each group is also a top-level folder in docs/ and an
// item in the navbar, so a page's folder, sidebar and navbar item agree and
// URLs stay clean: /docs/<group>/<topic>/...
const sidebars = {
    // Guides: how to do something, step by step. One sidebar per tab of the Guides place.
    GuidesStart: [
        "guides/index",
        "guides/start/what-is-ayon",
        "guides/start/try-ayon",
        "guides/start/get-your-own-server",
        "guides/start/set-up-your-studio",
    ],
    GuidesArtists: [
        "guides/artists/index",
        "guides/artists/a-task-from-start-to-finish",
        {
            type: "category",
            label: "AYON tools",
            collapsed: false,
            items: [
                "guides/artists/tools/install-and-start",
                "guides/artists/tools/save-your-work",
                "guides/artists/tools/publish-your-work",
                "guides/artists/tools/load-and-update",
                "guides/artists/tools/browse-published-work",
            ],
        },
        {
            type: "category",
            label: "Addons",
            items: [
                "guides/artists/addons/batch-ingest",
                "guides/artists/addons/deadline",
                "guides/artists/addons/desktop-review",
                "guides/artists/addons/ftrack",
                "guides/artists/addons/kitsu",
                "guides/artists/addons/perforce",
                {
                    type: "category",
                    label: "Tray Publisher",
                    link: { type: "doc", id: "guides/artists/addons/tray-publisher/index" },
                    items: [
                        "guides/artists/addons/tray-publisher/publish-files",
                        "guides/artists/addons/tray-publisher/shots-from-an-edit",
                        "guides/artists/addons/tray-publisher/many-files-from-a-spreadsheet",
                    ],
                },
                "guides/artists/addons/web-publisher",
                "guides/artists/addons/workflow",
            ],
        },
        {
            type: "category",
            label: "OpenUSD",
            items: [
                "guides/artists/openusd/what-is-openusd",
                "guides/artists/openusd/contribution-workflow",
            ],
        },
        {
            type: "category",
            label: "DCC",
            collapsed: true,
            items: [
                {
                    type: "category",
                    label: "3DEqualizer",
                    link: { type: "doc", id: "guides/artists/dcc/3dequalizer/index" },
                    items: [
                        "guides/artists/dcc/3dequalizer/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "3ds Max",
                    link: { type: "doc", id: "guides/artists/dcc/3dsmax/index" },
                    items: [
                        "guides/artists/dcc/3dsmax/publishing-and-loading",
                        "guides/artists/dcc/3dsmax/rendering-and-previews",
                        "guides/artists/dcc/3dsmax/tyflow",
                    ],
                },
                {
                    type: "category",
                    label: "After Effects",
                    link: { type: "doc", id: "guides/artists/dcc/after-effects/index" },
                    items: [
                        "guides/artists/dcc/after-effects/publishing-and-loading",
                        "guides/artists/dcc/after-effects/initialize-the-workfile",
                    ],
                },
                {
                    type: "category",
                    label: "Blender",
                    link: { type: "doc", id: "guides/artists/dcc/blender/index" },
                    items: [
                        "guides/artists/dcc/blender/publishing-and-loading",
                        "guides/artists/dcc/blender/rendering",
                        "guides/artists/dcc/blender/openusd",
                    ],
                },
                {
                    type: "category",
                    label: "CelAction",
                    link: { type: "doc", id: "guides/artists/dcc/celaction/index" },
                    items: [
                        "guides/artists/dcc/celaction/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Cinema 4D",
                    link: { type: "doc", id: "guides/artists/dcc/cinema4d/index" },
                    items: [
                        "guides/artists/dcc/cinema4d/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "ComfyUI",
                    link: { type: "doc", id: "guides/artists/dcc/comfyui/index" },
                    items: [
                        "guides/artists/dcc/comfyui/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "DaVinci Resolve",
                    link: { type: "doc", id: "guides/artists/dcc/resolve/index" },
                    items: [
                        "guides/artists/dcc/resolve/turn-a-timeline-into-shots",
                        "guides/artists/dcc/resolve/share-the-edit",
                        "guides/artists/dcc/resolve/load-shots",
                    ],
                },
                {
                    type: "category",
                    label: "Flame",
                    link: { type: "doc", id: "guides/artists/dcc/flame/index" },
                    items: [
                        "guides/artists/dcc/flame/turn-a-sequence-into-shots",
                        "guides/artists/dcc/flame/publish-from-batch-and-reels",
                        "guides/artists/dcc/flame/loading-and-versions",
                    ],
                },
                {
                    type: "category",
                    label: "Fusion",
                    link: { type: "doc", id: "guides/artists/dcc/fusion/index" },
                    items: [
                        "guides/artists/dcc/fusion/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Harmony",
                    link: { type: "doc", id: "guides/artists/dcc/harmony/index" },
                    items: [
                        "guides/artists/dcc/harmony/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Hiero and Nuke Studio",
                    link: { type: "doc", id: "guides/artists/dcc/hiero/index" },
                    items: [
                        "guides/artists/dcc/hiero/turn-a-timeline-into-shots",
                        "guides/artists/dcc/hiero/pass-effects-to-nuke",
                        "guides/artists/dcc/hiero/assemble-the-edit",
                    ],
                },
                {
                    type: "category",
                    label: "Houdini",
                    link: { type: "doc", id: "guides/artists/dcc/houdini/index" },
                    items: [
                        "guides/artists/dcc/houdini/publishing-and-loading",
                        "guides/artists/dcc/houdini/initialize-the-workfile",
                        "guides/artists/dcc/houdini/load-with-nodes",
                        "guides/artists/dcc/houdini/rendering-in-solaris",
                        "guides/artists/dcc/houdini/openusd",
                    ],
                },
                {
                    type: "category",
                    label: "Marvelous Designer",
                    link: { type: "doc", id: "guides/artists/dcc/marvelous-designer/index" },
                    items: [
                        "guides/artists/dcc/marvelous-designer/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Maya",
                    link: { type: "doc", id: "guides/artists/dcc/maya/index" },
                    items: [
                        "guides/artists/dcc/maya/publishing-and-loading",
                        "guides/artists/dcc/maya/rigging-and-animation",
                        "guides/artists/dcc/maya/layout",
                        "guides/artists/dcc/maya/rendering",
                        "guides/artists/dcc/maya/hair-and-fur",
                        "guides/artists/dcc/maya/render-proxies",
                        "guides/artists/dcc/maya/openusd",
                        "guides/artists/dcc/maya/multiverse",
                        "guides/artists/dcc/maya/initialize-the-workfile",
                    ],
                },
                {
                    type: "category",
                    label: "Mocha Pro",
                    link: { type: "doc", id: "guides/artists/dcc/mocha-pro/index" },
                    items: [
                        "guides/artists/dcc/mocha-pro/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "MotionBuilder",
                    link: { type: "doc", id: "guides/artists/dcc/motionbuilder/index" },
                    items: [
                        "guides/artists/dcc/motionbuilder/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Nuke",
                    link: { type: "doc", id: "guides/artists/dcc/nuke/index" },
                    items: [
                        "guides/artists/dcc/nuke/publishing-and-loading",
                        "guides/artists/dcc/nuke/rendering-and-review",
                        "guides/artists/dcc/nuke/initialize-the-workfile",
                        "guides/artists/dcc/nuke/effects-from-hiero",
                    ],
                },
                {
                    type: "category",
                    label: "OpenRV",
                    link: { type: "doc", id: "guides/artists/dcc/open-rv/index" },
                    items: [
                        "guides/artists/dcc/open-rv/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Photoshop",
                    link: { type: "doc", id: "guides/artists/dcc/photoshop/index" },
                    items: [
                        "guides/artists/dcc/photoshop/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Premiere Pro",
                    link: { type: "doc", id: "guides/artists/dcc/premiere-pro/index" },
                    items: [
                        "guides/artists/dcc/premiere-pro/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Silhouette",
                    link: { type: "doc", id: "guides/artists/dcc/silhouette/index" },
                    items: [
                        "guides/artists/dcc/silhouette/publishing-and-loading",
                        "guides/artists/dcc/silhouette/initialize-the-workfile",
                    ],
                },
                {
                    type: "category",
                    label: "SpeedTree",
                    link: { type: "doc", id: "guides/artists/dcc/speedtree/index" },
                    items: [
                        "guides/artists/dcc/speedtree/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Substance Designer",
                    link: { type: "doc", id: "guides/artists/dcc/substance-designer/index" },
                    items: [
                        "guides/artists/dcc/substance-designer/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Substance Painter",
                    link: { type: "doc", id: "guides/artists/dcc/substance-painter/index" },
                    items: [
                        "guides/artists/dcc/substance-painter/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "TVPaint",
                    link: { type: "doc", id: "guides/artists/dcc/tvpaint/index" },
                    items: [
                        "guides/artists/dcc/tvpaint/publishing-and-loading",
                    ],
                },
                {
                    type: "category",
                    label: "Unreal Engine",
                    link: { type: "doc", id: "guides/artists/dcc/unreal/index" },
                    items: [
                        "guides/artists/dcc/unreal/publishing-and-loading",
                        "guides/artists/dcc/unreal/shots-and-sequences",
                        "guides/artists/dcc/unreal/rendering",
                    ],
                },
                {
                    type: "category",
                    label: "Wrap",
                    link: { type: "doc", id: "guides/artists/dcc/wrap/index" },
                    items: [
                        "guides/artists/dcc/wrap/publishing-and-loading",
                        "guides/artists/dcc/wrap/prepare-a-template",
                    ],
                },
                {
                    type: "category",
                    label: "ZBrush",
                    link: { type: "doc", id: "guides/artists/dcc/zbrush/index" },
                    items: [
                        "guides/artists/dcc/zbrush/publishing-and-loading",
                    ],
                },
            ],
        },
    ],
    GuidesProduction: [
        "guides/production/index",
        {
            type: "category",
            label: "Prepare",
            collapsed: false,
            items: [
                "guides/production/set-up-a-project",
                "guides/production/build-the-shots-and-assets",
                "guides/production/import-shots-from-a-spreadsheet",
                "guides/production/assign-people",
                "guides/production/plan-the-studio",
                "guides/production/schedule-the-tasks",
            ],
        },
        {
            type: "category",
            label: "Make",
            collapsed: false,
            items: [
                "guides/production/follow-the-progress",
                "guides/production/keep-the-conversation",
                "guides/production/work-with-lists",
                "guides/production/work-without-the-pipeline",
            ],
        },
        {
            type: "category",
            label: "Show and deliver",
            collapsed: false,
            items: [
                "guides/production/review-and-approve",
                "guides/production/review-with-clients",
                "guides/production/deliver-the-work",
                "guides/production/report-on-the-production",
            ],
        },
        {
            type: "category",
            label: "Addons",
            collapsed: false,
            items: [
                {
                    type: "category",
                    label: "Batch Delivery",
                    link: { type: "doc", id: "guides/production/batch-delivery/index" },
                    items: [
                        "guides/production/batch-delivery/user-guide",
                        "guides/production/batch-delivery/handbook",
                    ],
                },
                "guides/production/ftrack-projects",
            ],
        },
    ],
    GuidesAdmin: [
        "guides/admin/index",
        {
            type: "category",
            label: "Set up AYON",
            collapsed: false,
            link: { type: "doc", id: "guides/admin/set-up-ayon/index" },
            items: [
                {
                    type: "category",
                    label: "1. Server",
                    collapsed: false,
                    items: [
                        "guides/admin/set-up-ayon/cloud",
                        "guides/admin/set-up-ayon/on-premise",
                        "guides/admin/update-the-server",
                    ],
                },
                "guides/admin/set-up-ayon/service-host",
                "guides/admin/set-up-ayon/workstations",
            ],
        },
        {
            type: "category",
            label: "People",
            collapsed: false,
            items: [
                "guides/admin/add-people",
                "guides/admin/control-access",
                "guides/admin/service-users-and-secrets",
            ],
        },
        {
            type: "category",
            label: "Addons and settings",
            collapsed: false,
            items: [
                "guides/admin/install-and-update-addons",
                "guides/admin/change-the-settings",
                "guides/admin/freeze-a-project",
            ],
        },
        {
            type: "category",
            label: "Pipeline",
            collapsed: false,
            items: [
                "guides/admin/applications-and-tools",
                "guides/admin/manage-colors",
                "guides/admin/work-file-templates",
                "guides/admin/add-your-own-attributes",
            ],
        },
        {
            type: "category",
            label: "Setting up applications",
            link: { type: "doc", id: "guides/admin/applications/index" },
            items: [
                "guides/admin/applications/3dequalizer",
                "guides/admin/applications/3dsmax",
                "guides/admin/applications/after-effects",
                "guides/admin/applications/blender",
                "guides/admin/applications/celaction",
                "guides/admin/applications/cinema4d",
                "guides/admin/applications/comfyui",
                "guides/admin/applications/resolve",
                "guides/admin/applications/review-desktop",
                "guides/admin/applications/djv",
                "guides/admin/applications/flame",
                "guides/admin/applications/fusion",
                "guides/admin/applications/harmony",
                "guides/admin/applications/hiero",
                "guides/admin/applications/houdini",
                "guides/admin/applications/marvelous-designer",
                "guides/admin/applications/maya",
                "guides/admin/applications/mocha-pro",
                "guides/admin/applications/motionbuilder",
                "guides/admin/applications/nuke",
                "guides/admin/applications/open-rv",
                "guides/admin/applications/photoshop",
                "guides/admin/applications/premiere-pro",
                "guides/admin/applications/pureref",
                "guides/admin/applications/silhouette",
                "guides/admin/applications/speedtree",
                "guides/admin/applications/substance-designer",
                "guides/admin/applications/substance-painter",
                "guides/admin/applications/tvpaint",
                "guides/admin/applications/unreal",
                "guides/admin/applications/wrap",
                "guides/admin/applications/xstudio",
                "guides/admin/applications/zbrush",
            ],
        },
        {
            type: "category",
            label: "Trackers",
            items: [
                "guides/admin/trackers/flow",
                "guides/admin/trackers/ftrack",
                "guides/admin/trackers/kitsu",
                "guides/admin/trackers/airtable",
            ],
        },
        {
            type: "category",
            label: "Sign-in",
            items: [
                "guides/admin/sign-in/single-sign-on",
                "guides/admin/sign-in/keycloak",
            ],
        },
        {
            type: "category",
            label: "Setting up addons",
            link: { type: "doc", id: "guides/admin/addons/index" },
            items: [
                "guides/admin/addons/archival-tool",
                "guides/admin/addons/deadline-cloud",
                "guides/admin/addons/batch-delivery",
                "guides/admin/addons/batch-ingest",
                "guides/admin/addons/clockify",
                "guides/admin/addons/deadline",
                "guides/admin/addons/hibob",
                "guides/admin/addons/mcp-server",
                "guides/admin/addons/node-graph",
                "guides/admin/addons/perforce",
                "guides/admin/addons/planner",
                "guides/admin/addons/power-pack",
                "guides/admin/addons/premium-burnins",
                "guides/admin/addons/reports",
                "guides/admin/addons/review",
                "guides/admin/addons/royal-render",
                "guides/admin/addons/site-sync",
                "guides/admin/addons/slack",
                "guides/admin/addons/slate-editor",
                "guides/admin/addons/syncsketch",
                "guides/admin/addons/timers-manager",
                "guides/admin/addons/traypublisher",
                "guides/admin/addons/usd-resolver",
                "guides/admin/addons/web-publisher",
                "guides/admin/addons/workflow",
                "guides/admin/addons/ynput-cloud",
            ],
        },
        { type: "doc", id: "guides/admin/migrate-from-openpype", className: "addon-archived" },
    ],
    // What the server holds and decides; how to set one up is in the admin guides.
    Server: [
        "reference/server/index",
        "reference/server/entities",
        "reference/server/creating-a-project",
        "reference/server/settings",
        "reference/server/site-ids",
        "reference/server/bundles",
        "reference/server/permissions",
        "reference/server/services",
        "reference/server/storage",
        "reference/server/configuration",
        "reference/server/glossary",
    ],
    // Web UI mirrors the web app 1:1: one page per tab, grouped as the app groups them,
    // labels exactly as the app shows them.
    WebUi: [
        "reference/web-ui/index",
        { type: "doc", id: "reference/web-ui/quick-navigation", label: "Quick navigation and server layout" },
        { type: "doc", id: "reference/web-ui/app-header", label: "App header" },
        {
            type: "category",
            label: "Home",
            collapsed: true,
            link: { type: "doc", id: "reference/web-ui/home/index" },
            items: [
                { type: "doc", id: "reference/web-ui/home/tasks", label: "Tasks" },
                { type: "doc", id: "reference/web-ui/home/projects", label: "Projects" },
            ],
        },
        {
            type: "category",
            label: "Project production tracking",
            collapsed: true,
            link: { type: "doc", id: "reference/web-ui/production-tracking/index" },
            items: [
                { type: "doc", id: "reference/web-ui/production-tracking/overview", label: "Overview" },
                { type: "doc", id: "reference/web-ui/production-tracking/task-progress", label: "Task progress" },
                { type: "doc", id: "reference/web-ui/production-tracking/products", label: "Products" },
                { type: "doc", id: "reference/web-ui/production-tracking/lists", label: "Lists" },
                { type: "doc", id: "reference/web-ui/production-tracking/workfiles", label: "Workfiles" },
                { type: "doc", id: "reference/web-ui/production-tracking/browser", label: "Browser (deprecated)", className: "addon-archived" },
            ],
        },
        {
            type: "category",
            label: "Studio configuration",
            collapsed: true,
            link: { type: "doc", id: "reference/web-ui/studio/index" },
            items: [
                { type: "doc", id: "reference/web-ui/studio/global", label: "Global" },
                { type: "doc", id: "reference/web-ui/studio/addons", label: "Addons" },
                { type: "doc", id: "reference/web-ui/studio/bundles", label: "Bundles" },
                { type: "doc", id: "reference/web-ui/studio/studio-settings", label: "Studio settings" },
                { type: "doc", id: "reference/web-ui/studio/site-settings", label: "Site settings" },
                { type: "doc", id: "reference/web-ui/studio/anatomy-presets", label: "Anatomy presets" },
                { type: "doc", id: "reference/web-ui/studio/attributes", label: "Attributes" },
                { type: "doc", id: "reference/web-ui/studio/users", label: "Users" },
                { type: "doc", id: "reference/web-ui/studio/permissions", label: "Permissions" },
                { type: "doc", id: "reference/web-ui/studio/secrets", label: "Secrets" },
            ],
        },
        {
            type: "category",
            label: "Project configuration",
            collapsed: true,
            link: { type: "doc", id: "reference/web-ui/project/index" },
            items: [
                { type: "doc", id: "reference/web-ui/project/anatomy", label: "Anatomy" },
                { type: "doc", id: "reference/web-ui/project/project-settings", label: "Project settings" },
                { type: "doc", id: "reference/web-ui/project/project-bundle", label: "Project bundle" },
                { type: "doc", id: "reference/web-ui/project/project-permissions", label: "Project permissions" },
                { type: "doc", id: "reference/web-ui/project/project-access", label: "Project access" },
                { type: "doc", id: "reference/web-ui/project/site-settings", label: "Site settings" },
                { type: "doc", id: "reference/web-ui/project/roots", label: "Roots" },
                { type: "doc", id: "reference/web-ui/project/teams", label: "Teams" },
            ],
        },
        {
            type: "category",
            label: "Inbox",
            collapsed: true,
            link: { type: "doc", id: "reference/web-ui/inbox/index" },
            items: [
                { type: "doc", id: "reference/web-ui/inbox/important", label: "Important" },
                { type: "doc", id: "reference/web-ui/inbox/other", label: "Other" },
                { type: "doc", id: "reference/web-ui/inbox/cleared", label: "Cleared" },
            ],
        },
        {
            type: "category",
            label: "Panels",
            items: [
                { type: "doc", id: "reference/web-ui/details-panel", label: "Details panel" },
                { type: "doc", id: "reference/web-ui/project-list", label: "Project list" },
                { type: "doc", id: "reference/web-ui/slicer", label: "Slicer" },
            ],
        },
        {
            type: "category",
            label: "Dialogs",
            collapsed: true,
            link: { type: "doc", id: "reference/web-ui/dialogs/index" },
            items: [
                { type: "doc", id: "reference/web-ui/dialogs/first-run-setup", label: "First-run setup (bootstrap)" },
                { type: "doc", id: "reference/web-ui/dialogs/install-pipeline-release", label: "Install pipeline release" },
                { type: "doc", id: "reference/web-ui/dialogs/copy-settings", label: "Copy settings" },
                { type: "doc", id: "reference/web-ui/dialogs/upload-version", label: "Upload version" },
                { type: "doc", id: "reference/web-ui/dialogs/import-csv", label: "Import CSV" },
            ],
        },
        { type: "doc", id: "reference/web-ui/web-viewer", label: "Web viewer" },
        { type: "doc", id: "reference/web-ui/views", label: "Views" },
        { type: "doc", id: "reference/web-ui/links-manager", label: "Links manager" },
        {
            type: "category",
            label: "Account",
            collapsed: true,
            link: { type: "doc", id: "reference/web-ui/account/index" },
            items: [
                { type: "doc", id: "reference/web-ui/account/profile", label: "Profile" },
                { type: "doc", id: "reference/web-ui/account/sessions", label: "Sessions" },
                { type: "doc", id: "reference/web-ui/account/launchers", label: "Launchers" },
            ],
        },
        { type: "doc", id: "reference/web-ui/market", label: "Market" },
        { type: "doc", id: "reference/web-ui/services", label: "Services" },
        { type: "doc", id: "reference/web-ui/event-viewer", label: "Event Viewer" },
        { type: "doc", id: "reference/web-ui/graphql-explorer", label: "GraphQL Explorer" },
        { type: "doc", id: "reference/web-ui/rest-api", label: "REST API" },
    ],
    Pipeline: [
        "reference/pipeline/index",
        "reference/pipeline/for-production",
        {
            type: "category",
            label: "AYON launcher",
            link: { type: "doc", id: "reference/pipeline/launcher" },
            items: ["reference/pipeline/launcher-command-line"],
        },
        "reference/pipeline/ayon-menu",
        {
            type: "category",
            label: "Pipeline tools",
            link: { type: "doc", id: "reference/pipeline/pipeline-tools" },
            items: [
                "reference/pipeline/tray-and-launcher-window",
                "reference/pipeline/workfiles",
                "reference/pipeline/loader",
                "reference/pipeline/publisher",
                "reference/pipeline/scene-inventory",
                "reference/pipeline/look-assigner",
                "reference/pipeline/process-monitor",
                "reference/pipeline/experimental-tools",
            ],
        },
        {
            type: "category",
            label: "Publishing",
            link: { type: "doc", id: "reference/pipeline/publishing" },
            items: ["reference/pipeline/product-types"],
        },
        "reference/pipeline/naming-conventions",
        {
            type: "category",
            label: "Color management",
            items: [
                "reference/pipeline/color-management-on-launch",
                "reference/pipeline/color-management-in-publishing",
            ],
        },
        {
            type: "category",
            label: "Workflows",
            items: [
                "reference/pipeline/template-builder",
                "reference/pipeline/review-generation",
                "reference/pipeline/editorial-publishing",
                "reference/pipeline/multi-shot-workflow",
                "reference/pipeline/openusd",
                "reference/pipeline/openassetio",
            ],
        },
        "reference/pipeline/farm",
        "reference/pipeline/automations",
        "reference/pipeline/ai-assistants",
    ],
    YnputCloud: ["reference/ynput-cloud/index"],
    // Labels and descriptions of the addon categories and addons are written only here;
    // scripts/build_addons_index.py reads them for the catalogue page.
    // A new addon is a new folder, with no change needed here.
    // Three groups by scope, so the kind of addon is visible at a glance: AYON's own
    // production tracking (server addons, mostly Pro and Studio), pipeline addons
    // (everything with a pipeline part, including the application integrations), and
    // third-party project management. Each addon category stays a folder of its own,
    // so a new addon is still just a new folder.
    Addons: [
        "reference/addons/index",
        {
            type: "category",
            label: "3DEqualizer",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/3dequalizer/index" },
            items: [
                "reference/addons/3dequalizer/pipeline",
                "reference/addons/3dequalizer/settings",
            ],
        },
        {
            type: "category",
            label: "3ds Max",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/3dsmax/index" },
            items: [
                "reference/addons/3dsmax/pipeline",
                "reference/addons/3dsmax/settings",
            ],
        },
        {
            type: "category",
            label: "3rd party binaries",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/3rd-party-binaries/index" },
            items: [
                "reference/addons/3rd-party-binaries/settings",
            ],
        },
        {
            type: "category",
            label: "After Effects",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/after-effects/index" },
            items: [
                "reference/addons/after-effects/pipeline",
                "reference/addons/after-effects/settings",
            ],
        },
        {
            type: "category",
            label: "Airtable",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/airtable/index" },
            items: [
                "reference/addons/airtable/settings",
            ],
        },
        {
            type: "category",
            label: "Applications",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/applications/index" },
            items: [
                "reference/addons/applications/settings",
            ],
        },
        {
            type: "category",
            label: "ArchivalTool",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/archival-tool/index" },
            items: [
                "reference/addons/archival-tool/archival-tool-tab",
                "reference/addons/archival-tool/settings",
            ],
        },
        {
            type: "category",
            label: "Batch delivery",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/batch-delivery/index" },
            items: [
                "reference/addons/batch-delivery/settings",
            ],
        },
        {
            type: "category",
            label: "BatchIngest",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/batch-ingest/index" },
            items: [
                "reference/addons/batch-ingest/settings",
            ],
        },
        {
            type: "category",
            label: "Blender",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/blender/index" },
            items: [
                "reference/addons/blender/pipeline",
                "reference/addons/blender/settings",
            ],
        },
        {
            type: "category",
            label: "CelAction",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/celaction/index" },
            items: [
                "reference/addons/celaction/pipeline",
                "reference/addons/celaction/settings",
            ],
        },
        {
            type: "category",
            label: "Cinema4D",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/cinema4d/index" },
            items: [
                "reference/addons/cinema4d/pipeline",
                "reference/addons/cinema4d/settings",
            ],
        },
        {
            type: "category",
            label: "Clockify",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/clockify/index" },
            items: [
                "reference/addons/clockify/settings",
            ],
        },
        {
            type: "category",
            label: "ComfyUI",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/comfyui/index" },
            items: [
                "reference/addons/comfyui/pipeline",
                "reference/addons/comfyui/settings",
            ],
        },
        {
            type: "category",
            label: "Core",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/core/index" },
            items: [
                "reference/addons/core/pipeline",
                "reference/addons/core/settings",
            ],
        },
        {
            type: "category",
            label: "DaVinci Resolve",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/resolve/index" },
            items: [
                "reference/addons/resolve/pipeline",
                "reference/addons/resolve/settings",
            ],
        },
        {
            type: "category",
            label: "Deadline",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/deadline/index" },
            items: [
                "reference/addons/deadline/settings",
            ],
        },
        {
            type: "category",
            label: "Deadline Cloud",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/deadline-cloud/index" },
            items: [
                "reference/addons/deadline-cloud/pipeline",
                "reference/addons/deadline-cloud/settings",
            ],
        },
        {
            type: "category",
            label: "DJV player",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/djv/index" },
            items: [
                "reference/addons/djv/settings",
            ],
        },
        {
            type: "category",
            label: "Flame",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/flame/index" },
            items: [
                "reference/addons/flame/pipeline",
                "reference/addons/flame/settings",
            ],
        },
        {
            type: "category",
            label: "Flow (ShotGrid)",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/flow-shotgrid/index" },
            items: [
                "reference/addons/flow-shotgrid/shotgrid-tab",
                "reference/addons/flow-shotgrid/settings",
            ],
        },
        {
            type: "category",
            label: "ftrack",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/ftrack/index" },
            items: [
                "reference/addons/ftrack/settings",
            ],
        },
        {
            type: "category",
            label: "Fusion",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/fusion/index" },
            items: [
                "reference/addons/fusion/pipeline",
                "reference/addons/fusion/settings",
            ],
        },
        {
            type: "category",
            label: "Harmony",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/harmony/index" },
            items: [
                "reference/addons/harmony/pipeline",
                "reference/addons/harmony/settings",
            ],
        },
        {
            type: "category",
            label: "HiBob",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/hibob/index" },
            items: [
                "reference/addons/hibob/settings",
            ],
        },
        {
            type: "category",
            label: "Hiero",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/hiero/index" },
            items: [
                "reference/addons/hiero/pipeline",
                "reference/addons/hiero/settings",
            ],
        },
        {
            type: "category",
            label: "Houdini",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/houdini/index" },
            items: [
                "reference/addons/houdini/pipeline",
                "reference/addons/houdini/settings",
            ],
        },
        { type: "doc", id: "reference/addons/jira/index", className: "addon-archived" },
        {
            type: "category",
            label: "Keycloak",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/keycloak/index" },
            items: [
                "reference/addons/keycloak/settings",
            ],
        },
        {
            type: "category",
            label: "Kitsu",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/kitsu/index" },
            items: [
                "reference/addons/kitsu/kitsu-tab",
                "reference/addons/kitsu/settings",
            ],
        },
        {
            type: "category",
            label: "Marvelous Designer",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/marvelous-designer/index" },
            items: [
                "reference/addons/marvelous-designer/pipeline",
                "reference/addons/marvelous-designer/settings",
            ],
        },
        {
            type: "category",
            label: "Maya",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/maya/index" },
            items: [
                "reference/addons/maya/pipeline",
                "reference/addons/maya/third-party-plugins",
                "reference/addons/maya/rendering",
                "reference/addons/maya/settings",
            ],
        },
        {
            type: "category",
            label: "MCP server",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/mcp/index" },
            items: [
                "reference/addons/mcp/tools",
            ],
        },
        {
            type: "category",
            label: "Mocha Pro",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/mocha-pro/index" },
            items: [
                "reference/addons/mocha-pro/pipeline",
                "reference/addons/mocha-pro/settings",
            ],
        },
        {
            type: "category",
            label: "Motionbuilder",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/motionbuilder/index" },
            items: [
                "reference/addons/motionbuilder/pipeline",
                "reference/addons/motionbuilder/settings",
            ],
        },
        {
            type: "category",
            label: "Node Graph",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/node-graph/index" },
            items: [
                "reference/addons/node-graph/node-graph-tab",
            ],
        },
        {
            type: "category",
            label: "Nuke",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/nuke/index" },
            items: [
                "reference/addons/nuke/pipeline",
                "reference/addons/nuke/settings",
            ],
        },
        "reference/addons/ocio/index",
        {
            type: "category",
            label: "Open RV",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/open-rv/index" },
            items: [
                "reference/addons/open-rv/pipeline",
                "reference/addons/open-rv/settings",
            ],
        },
        {
            type: "category",
            label: "Perforce",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/perforce/index" },
            items: [
                "reference/addons/perforce/settings",
            ],
        },
        {
            type: "category",
            label: "Photoshop",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/photoshop/index" },
            items: [
                "reference/addons/photoshop/pipeline",
                "reference/addons/photoshop/settings",
            ],
        },
        {
            type: "category",
            label: "Planner",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/planner/index" },
            items: [
                "reference/addons/planner/plan-tab",
                "reference/addons/planner/resources-tab",
                "reference/addons/planner/schedule-tab",
                "reference/addons/planner/subtasks",
                "reference/addons/planner/settings",
            ],
        },
        {
            type: "category",
            label: "Power Pack",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/power-pack/index" },
            items: [
                "reference/addons/power-pack/calculated-attributes",
                "reference/addons/power-pack/settings",
            ],
        },
        {
            type: "category",
            label: "Premiere Pro",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/premiere-pro/index" },
            items: [
                "reference/addons/premiere-pro/pipeline",
                "reference/addons/premiere-pro/settings",
            ],
        },
        {
            type: "category",
            label: "Premium burnins",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/premium-burnins/index" },
            items: [
                "reference/addons/premium-burnins/settings",
            ],
        },
        {
            type: "category",
            label: "PureRef",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/pureref/index" },
            items: [
                "reference/addons/pureref/pipeline",
                "reference/addons/pureref/settings",
            ],
        },
        {
            type: "category",
            label: "Reports",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/reports/index" },
            items: [
                "reference/addons/reports/reports-tab",
                "reference/addons/reports/settings",
            ],
        },
        {
            type: "category",
            label: "Review",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/review/index" },
            items: [
                "reference/addons/review/review-tab",
                "reference/addons/review/settings",
            ],
        },
        {
            type: "category",
            label: "Review Desktop",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/review-desktop/index" },
            items: [
                "reference/addons/review-desktop/settings",
            ],
        },
        {
            type: "category",
            label: "Royal Render",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/royal-render/index" },
            items: [
                "reference/addons/royal-render/settings",
            ],
        },
        {
            type: "category",
            label: "Silhouette",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/silhouette/index" },
            items: [
                "reference/addons/silhouette/pipeline",
                "reference/addons/silhouette/settings",
            ],
        },
        {
            type: "category",
            label: "SiteSync",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/sitesync/index" },
            items: [
                "reference/addons/sitesync/sitesync-tab",
                "reference/addons/sitesync/settings",
            ],
        },
        {
            type: "category",
            label: "Slack",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/slack/index" },
            items: [
                "reference/addons/slack/settings",
            ],
        },
        {
            type: "category",
            label: "Slater",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/slater/index" },
            items: [
                "reference/addons/slater/slate-editor",
                "reference/addons/slater/settings",
            ],
        },
        "reference/addons/soko/index",
        {
            type: "category",
            label: "SpeedTree",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/speedtree/index" },
            items: [
                "reference/addons/speedtree/pipeline",
                "reference/addons/speedtree/settings",
            ],
        },
        {
            type: "category",
            label: "SSO",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/sso/index" },
            items: [
                "reference/addons/sso/settings",
            ],
        },
        {
            type: "category",
            label: "Substance Designer",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/substance-designer/index" },
            items: [
                "reference/addons/substance-designer/pipeline",
                "reference/addons/substance-designer/settings",
            ],
        },
        {
            type: "category",
            label: "Substance Painter",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/substance-painter/index" },
            items: [
                "reference/addons/substance-painter/pipeline",
                "reference/addons/substance-painter/settings",
            ],
        },
        {
            type: "category",
            label: "SyncSketch",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/syncsketch/index" },
            items: [
                "reference/addons/syncsketch/settings",
            ],
        },
        {
            type: "category",
            label: "TimersManager",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/timers-manager/index" },
            items: [
                "reference/addons/timers-manager/settings",
            ],
        },
        {
            type: "category",
            label: "TrayPublisher",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/traypublisher/index" },
            items: [
                "reference/addons/traypublisher/pipeline",
                "reference/addons/traypublisher/settings",
            ],
        },
        {
            type: "category",
            label: "TVPaint",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/tvpaint/index" },
            items: [
                "reference/addons/tvpaint/pipeline",
                "reference/addons/tvpaint/settings",
            ],
        },
        {
            type: "category",
            label: "Unreal",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/unreal/index" },
            items: [
                "reference/addons/unreal/pipeline",
                "reference/addons/unreal/settings",
            ],
        },
        {
            type: "category",
            label: "USD",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/usd/index" },
            items: [
                "reference/addons/usd/settings",
            ],
        },
        { type: "doc", id: "reference/addons/version-control/index", className: "addon-archived" },
        {
            type: "category",
            label: "Web Publisher",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/web-publisher/index" },
            items: [
                "reference/addons/web-publisher/web-publisher-tab",
                "reference/addons/web-publisher/settings",
            ],
        },
        {
            type: "category",
            label: "Workflow",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/workflow/index" },
            items: [
                "reference/addons/workflow/workflow-editor",
                "reference/addons/workflow/nodes",
                "reference/addons/workflow/settings",
            ],
        },
        {
            type: "category",
            label: "Wrap",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/wrap/index" },
            items: [
                "reference/addons/wrap/pipeline",
                "reference/addons/wrap/settings",
            ],
        },
        {
            type: "category",
            label: "xStudio",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/xstudio/index" },
            items: [
                "reference/addons/xstudio/settings",
            ],
        },
        {
            type: "category",
            label: "Ynput Cloud",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/ynput-cloud/index" },
            items: [
                "reference/addons/ynput-cloud/settings",
            ],
        },
        {
            type: "category",
            label: "Zbrush",
            collapsed: true,
            link: { type: "doc", id: "reference/addons/zbrush/index" },
            items: [
                "reference/addons/zbrush/pipeline",
                "reference/addons/zbrush/settings",
            ],
        },
    ],
    Developer: [
        "developer/index",
        "developer/requirements",
        "developer/launcher/index",
        {
            type: "category",
            label: "APIs & Resources",
            items: [
                "developer/api/rest",
                "developer/api/graphql",
                "developer/api/python",
                "developer/api/cpp",
                "developer/api/usd-resolver",
                "developer/api/openassetio-manager",
                "developer/api/react-components",
            ],
        },
        {
            type: "category",
            label: "Server",
            items: [
                "developer/server/introduction",
                "developer/server/api-architecture",
                "developer/server/theme",
                "developer/server/testing",
                "developer/server/event-system",
            ],
        },
        "developer/developer-mode",
        "developer/pipeline-testing",
        "developer/contribute",
        {
            type: "category",
            label: "Addon Development",
            link: { type: "doc", id: "developer/addon-development/overview" },
            items: [
                "developer/addon-development/server",
                "developer/addon-development/client",
                "developer/addon-development/frontend",
                "developer/addon-development/web-app-slots",
                "developer/addon-development/services",
                "developer/addon-development/files",
                "developer/addon-development/host-integration",
                "developer/addon-development/traits",
            ],
        },
        {
            type: "category",
            label: "Addons",
            link: { type: "doc", id: "developer/addons/index" },
            items: [
                {
                    type: "category",
                    label: "Core",
                    items: [
                        "developer/addons/core-ui",
                        "developer/addons/core-ui-testing",
                    ],
                },
                "developer/addons/ftrack-event-handlers",
                {
                    type: "category",
                    label: "Workflow",
                    items: [
                        "developer/addons/workflow-scripting",
                        "developer/addons/workflow-events",
                    ],
                },
            ],
        },
    ],
};

module.exports = Object.fromEntries(Object.entries(sidebars).map(([name, items]) => [name, withIcons(items)]));
