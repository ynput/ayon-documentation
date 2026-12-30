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
                "guides/admin/update-the-server",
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
            items: [
                "guides/admin/applications/comfyui",
                "guides/admin/applications/resolve",
                "guides/admin/applications/flame",
                "guides/admin/applications/marvelous-designer",
                "guides/admin/applications/unreal",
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
            items: [
                "guides/admin/addons/archival-tool",
                "guides/admin/addons/batch-delivery",
                "guides/admin/addons/deadline",
                "guides/admin/addons/premium-burnins",
                "guides/admin/addons/site-sync",
                "guides/admin/addons/slack",
                "guides/admin/addons/slate-editor",
                "guides/admin/addons/usd-resolver",
                "guides/admin/addons/web-publisher",
                "guides/admin/addons/workflow",
            ],
        },
    ],
    Ayon: [
        "ayon/introduction",
        {
            type: "category",
            label: "Server deployment",
            collapsed: false,
            items: [
                "ayon/deployment/cloud",
                "ayon/deployment/on-premise",
                "ayon/deployment/ash",
            ],
        },
        "ayon/workstation-setup",
        {
            type: "category",
            label: "How AYON works",
            collapsed: true,
            link: { type: "doc", id: "ayon/how-ayon-works/index" },
            items: [
                "ayon/how-ayon-works/entities",
                "ayon/how-ayon-works/settings",
                "ayon/how-ayon-works/site-ids",
                "ayon/how-ayon-works/bundles",
                "ayon/how-ayon-works/services",
                "ayon/how-ayon-works/creating-a-project",
                "ayon/how-ayon-works/storage",
                "ayon/how-ayon-works/permissions",
            ],
        },
        // Web UI mirrors the web app 1:1: one page per tab, grouped as the app groups them,
        // labels exactly as the app shows them.
        {
            type: "category",
            label: "Web UI",
            collapsed: false,
            link: { type: "doc", id: "ayon/web-ui/index" },
            items: [
                { type: "doc", id: "ayon/web-ui/quick-navigation", label: "Quick navigation and server layout" },
                { type: "doc", id: "ayon/web-ui/app-header", label: "App header" },
                {
                    type: "category",
                    label: "Home",
                    collapsed: true,
                    link: { type: "doc", id: "ayon/web-ui/home/index" },
                    items: [
                        { type: "doc", id: "ayon/web-ui/home/tasks", label: "Tasks" },
                        { type: "doc", id: "ayon/web-ui/home/projects", label: "Projects" },
                    ],
                },
                {
                    type: "category",
                    label: "Project production tracking",
                    collapsed: true,
                    link: { type: "doc", id: "ayon/web-ui/production-tracking/index" },
                    items: [
                        { type: "doc", id: "ayon/web-ui/production-tracking/overview", label: "Overview" },
                        { type: "doc", id: "ayon/web-ui/production-tracking/task-progress", label: "Task progress" },
                        { type: "doc", id: "ayon/web-ui/production-tracking/products", label: "Products" },
                        { type: "doc", id: "ayon/web-ui/production-tracking/lists", label: "Lists" },
                        { type: "doc", id: "ayon/web-ui/production-tracking/workfiles", label: "Workfiles" },
                        { type: "doc", id: "ayon/web-ui/production-tracking/browser", label: "Browser (deprecated)", className: "addon-archived" },
                    ],
                },
                {
                    type: "category",
                    label: "Studio configuration",
                    collapsed: true,
                    link: { type: "doc", id: "ayon/web-ui/studio/index" },
                    items: [
                        { type: "doc", id: "ayon/web-ui/studio/global", label: "Global" },
                        { type: "doc", id: "ayon/web-ui/studio/addons", label: "Addons" },
                        { type: "doc", id: "ayon/web-ui/studio/bundles", label: "Bundles" },
                        { type: "doc", id: "ayon/web-ui/studio/studio-settings", label: "Studio settings" },
                        { type: "doc", id: "ayon/web-ui/studio/site-settings", label: "Site settings" },
                        { type: "doc", id: "ayon/web-ui/studio/anatomy-presets", label: "Anatomy presets" },
                        { type: "doc", id: "ayon/web-ui/studio/attributes", label: "Attributes" },
                        { type: "doc", id: "ayon/web-ui/studio/users", label: "Users" },
                        { type: "doc", id: "ayon/web-ui/studio/permissions", label: "Permissions" },
                        { type: "doc", id: "ayon/web-ui/studio/secrets", label: "Secrets" },
                    ],
                },
                {
                    type: "category",
                    label: "Project configuration",
                    collapsed: true,
                    link: { type: "doc", id: "ayon/web-ui/project/index" },
                    items: [
                        { type: "doc", id: "ayon/web-ui/project/anatomy", label: "Anatomy" },
                        { type: "doc", id: "ayon/web-ui/project/project-settings", label: "Project settings" },
                        { type: "doc", id: "ayon/web-ui/project/project-bundle", label: "Project bundle" },
                        { type: "doc", id: "ayon/web-ui/project/project-permissions", label: "Project permissions" },
                        { type: "doc", id: "ayon/web-ui/project/project-access", label: "Project access" },
                        { type: "doc", id: "ayon/web-ui/project/site-settings", label: "Site settings" },
                        { type: "doc", id: "ayon/web-ui/project/roots", label: "Roots" },
                        { type: "doc", id: "ayon/web-ui/project/teams", label: "Teams" },
                    ],
                },
                {
                    type: "category",
                    label: "Inbox",
                    collapsed: true,
                    link: { type: "doc", id: "ayon/web-ui/inbox/index" },
                    items: [
                        { type: "doc", id: "ayon/web-ui/inbox/important", label: "Important" },
                        { type: "doc", id: "ayon/web-ui/inbox/other", label: "Other" },
                        { type: "doc", id: "ayon/web-ui/inbox/cleared", label: "Cleared" },
                    ],
                },
                {
                    type: "category",
                    label: "Panels",
                    items: [
                        { type: "doc", id: "ayon/web-ui/details-panel", label: "Details panel" },
                        { type: "doc", id: "ayon/web-ui/project-list", label: "Project list" },
                        { type: "doc", id: "ayon/web-ui/slicer", label: "Slicer" },
                    ],
                },
                {
                    type: "category",
                    label: "Dialogs",
                    collapsed: true,
                    link: { type: "doc", id: "ayon/web-ui/dialogs/index" },
                    items: [
                        { type: "doc", id: "ayon/web-ui/dialogs/first-run-setup", label: "First-run setup (bootstrap)" },
                        { type: "doc", id: "ayon/web-ui/dialogs/install-pipeline-release", label: "Install pipeline release" },
                        { type: "doc", id: "ayon/web-ui/dialogs/copy-settings", label: "Copy settings" },
                        { type: "doc", id: "ayon/web-ui/dialogs/upload-version", label: "Upload version" },
                        { type: "doc", id: "ayon/web-ui/dialogs/import-csv", label: "Import CSV" },
                    ],
                },
                { type: "doc", id: "ayon/web-ui/web-viewer", label: "Web viewer" },
                { type: "doc", id: "ayon/web-ui/views", label: "Views" },
                { type: "doc", id: "ayon/web-ui/links-manager", label: "Links manager" },
                {
                    type: "category",
                    label: "Account",
                    collapsed: true,
                    link: { type: "doc", id: "ayon/web-ui/account/index" },
                    items: [
                        { type: "doc", id: "ayon/web-ui/account/profile", label: "Profile" },
                        { type: "doc", id: "ayon/web-ui/account/sessions", label: "Sessions" },
                        { type: "doc", id: "ayon/web-ui/account/launchers", label: "Launchers" },
                    ],
                },
                { type: "doc", id: "ayon/web-ui/market", label: "Market" },
                { type: "doc", id: "ayon/web-ui/services", label: "Services" },
                { type: "doc", id: "ayon/web-ui/event-viewer", label: "Event Viewer" },
                { type: "doc", id: "ayon/web-ui/graphql-explorer", label: "GraphQL Explorer" },
                { type: "doc", id: "ayon/web-ui/rest-api", label: "REST API" },
            ],
        },
        "ayon/glossary/index",
        { type: "doc", id: "ayon/migrating-openpype-projects", className: "addon-archived" },
    ],
    Pipeline: [
        "pipeline/index",
        "pipeline/for-production",
        {
            type: "category",
            label: "AYON launcher",
            link: { type: "doc", id: "pipeline/launcher" },
            items: ["pipeline/launcher-command-line"],
        },
        "pipeline/ayon-menu",
        {
            type: "category",
            label: "Pipeline tools",
            link: { type: "doc", id: "pipeline/pipeline-tools" },
            items: [
                "pipeline/tray-and-launcher-window",
                "pipeline/workfiles",
                "pipeline/loader",
                "pipeline/publisher",
                "pipeline/scene-inventory",
                "pipeline/look-assigner",
                "pipeline/process-monitor",
                "pipeline/experimental-tools",
            ],
        },
        {
            type: "category",
            label: "Publishing",
            link: { type: "doc", id: "pipeline/publishing" },
            items: ["pipeline/product-types"],
        },
        "pipeline/naming-conventions",
        {
            type: "category",
            label: "Color management",
            items: [
                "pipeline/color-management-on-launch",
                "pipeline/color-management-in-publishing",
            ],
        },
        {
            type: "category",
            label: "Workflows",
            items: [
                "pipeline/template-builder",
                "pipeline/review-generation",
                "pipeline/editorial-publishing",
                "pipeline/multi-shot-workflow",
                "pipeline/openusd",
                "pipeline/openassetio",
            ],
        },
        "pipeline/farm",
        "pipeline/automations",
        "pipeline/ai-assistants",
    ],
    YnputCloud: ["ynput-cloud/index"],
    // Labels and descriptions of the addon categories and addons are written only here;
    // scripts/build_addons_index.py reads them for the catalogue page.
    // A new addon is a new folder, with no change needed here.
    // Three groups by scope, so the kind of addon is visible at a glance: AYON's own
    // production tracking (server addons, mostly Pro and Studio), pipeline addons
    // (everything with a pipeline part, including the application integrations), and
    // third-party project management. Each addon category stays a folder of its own,
    // so a new addon is still just a new folder.
    Addons: [
        "addons/index",
        {
            type: "category",
            label: "3DEqualizer",
            collapsed: true,
            link: { type: "doc", id: "addons/3dequalizer/index" },
            items: [
                "addons/3dequalizer/pipeline",
                "addons/3dequalizer/settings",
            ],
        },
        {
            type: "category",
            label: "3ds Max",
            collapsed: true,
            link: { type: "doc", id: "addons/3dsmax/index" },
            items: [
                "addons/3dsmax/pipeline",
                "addons/3dsmax/settings",
            ],
        },
        {
            type: "category",
            label: "3rd party binaries",
            collapsed: true,
            link: { type: "doc", id: "addons/3rd-party-binaries/index" },
            items: [
                "addons/3rd-party-binaries/settings",
            ],
        },
        {
            type: "category",
            label: "After Effects",
            collapsed: true,
            link: { type: "doc", id: "addons/after-effects/index" },
            items: [
                "addons/after-effects/pipeline",
                "addons/after-effects/settings",
            ],
        },
        {
            type: "category",
            label: "Airtable",
            collapsed: true,
            link: { type: "doc", id: "addons/airtable/index" },
            items: [
                "addons/airtable/settings",
            ],
        },
        {
            type: "category",
            label: "Applications",
            collapsed: true,
            link: { type: "doc", id: "addons/applications/index" },
            items: [
                "addons/applications/settings",
            ],
        },
        {
            type: "category",
            label: "ArchivalTool",
            collapsed: true,
            link: { type: "doc", id: "addons/archival-tool/index" },
            items: [
                "addons/archival-tool/archival-tool-tab",
                "addons/archival-tool/settings",
            ],
        },
        {
            type: "category",
            label: "AYON MCP server",
            collapsed: true,
            link: { type: "doc", id: "addons/mcp/index" },
            items: [
                "addons/mcp/tools",
            ],
        },
        {
            type: "category",
            label: "Batch delivery",
            collapsed: true,
            link: { type: "doc", id: "addons/batch-delivery/index" },
            items: [
                "addons/batch-delivery/settings",
            ],
        },
        {
            type: "category",
            label: "BatchIngest",
            collapsed: true,
            link: { type: "doc", id: "addons/batch-ingest/index" },
            items: [
                "addons/batch-ingest/settings",
            ],
        },
        {
            type: "category",
            label: "Blender",
            collapsed: true,
            link: { type: "doc", id: "addons/blender/index" },
            items: [
                "addons/blender/pipeline",
                "addons/blender/settings",
            ],
        },
        {
            type: "category",
            label: "CelAction",
            collapsed: true,
            link: { type: "doc", id: "addons/celaction/index" },
            items: [
                "addons/celaction/pipeline",
                "addons/celaction/settings",
            ],
        },
        {
            type: "category",
            label: "Cinema4D",
            collapsed: true,
            link: { type: "doc", id: "addons/cinema4d/index" },
            items: [
                "addons/cinema4d/pipeline",
                "addons/cinema4d/settings",
            ],
        },
        {
            type: "category",
            label: "Clockify",
            collapsed: true,
            link: { type: "doc", id: "addons/clockify/index" },
            items: [
                "addons/clockify/settings",
            ],
        },
        {
            type: "category",
            label: "ComfyUI",
            collapsed: true,
            link: { type: "doc", id: "addons/comfyui/index" },
            items: [
                "addons/comfyui/pipeline",
                "addons/comfyui/settings",
            ],
        },
        {
            type: "category",
            label: "Core",
            collapsed: true,
            link: { type: "doc", id: "addons/core/index" },
            items: [
                "addons/core/pipeline",
                "addons/core/settings",
            ],
        },
        {
            type: "category",
            label: "DaVinci Resolve",
            collapsed: true,
            link: { type: "doc", id: "addons/resolve/index" },
            items: [
                "addons/resolve/pipeline",
                "addons/resolve/settings",
            ],
        },
        {
            type: "category",
            label: "Deadline",
            collapsed: true,
            link: { type: "doc", id: "addons/deadline/index" },
            items: [
                "addons/deadline/settings",
            ],
        },
        {
            type: "category",
            label: "Deadline Cloud",
            collapsed: true,
            link: { type: "doc", id: "addons/deadline-cloud/index" },
            items: [
                "addons/deadline-cloud/pipeline",
                "addons/deadline-cloud/settings",
            ],
        },
        {
            type: "category",
            label: "DJV player",
            collapsed: true,
            link: { type: "doc", id: "addons/djv/index" },
            items: [
                "addons/djv/settings",
            ],
        },
        {
            type: "category",
            label: "Flame",
            collapsed: true,
            link: { type: "doc", id: "addons/flame/index" },
            items: [
                "addons/flame/pipeline",
                "addons/flame/settings",
            ],
        },
        {
            type: "category",
            label: "Flow (ShotGrid)",
            collapsed: true,
            link: { type: "doc", id: "addons/flow-shotgrid/index" },
            items: [
                "addons/flow-shotgrid/shotgrid-tab",
                "addons/flow-shotgrid/settings",
            ],
        },
        {
            type: "category",
            label: "ftrack",
            collapsed: true,
            link: { type: "doc", id: "addons/ftrack/index" },
            items: [
                "addons/ftrack/settings",
            ],
        },
        {
            type: "category",
            label: "Fusion",
            collapsed: true,
            link: { type: "doc", id: "addons/fusion/index" },
            items: [
                "addons/fusion/pipeline",
                "addons/fusion/settings",
            ],
        },
        {
            type: "category",
            label: "Harmony",
            collapsed: true,
            link: { type: "doc", id: "addons/harmony/index" },
            items: [
                "addons/harmony/pipeline",
                "addons/harmony/settings",
            ],
        },
        {
            type: "category",
            label: "HiBob",
            collapsed: true,
            link: { type: "doc", id: "addons/hibob/index" },
            items: [
                "addons/hibob/settings",
            ],
        },
        {
            type: "category",
            label: "Hiero",
            collapsed: true,
            link: { type: "doc", id: "addons/hiero/index" },
            items: [
                "addons/hiero/pipeline",
                "addons/hiero/settings",
            ],
        },
        {
            type: "category",
            label: "Houdini",
            collapsed: true,
            link: { type: "doc", id: "addons/houdini/index" },
            items: [
                "addons/houdini/pipeline",
                "addons/houdini/settings",
            ],
        },
        { type: "doc", id: "addons/jira/index", className: "addon-archived" },
        {
            type: "category",
            label: "Keycloak",
            collapsed: true,
            link: { type: "doc", id: "addons/keycloak/index" },
            items: [
                "addons/keycloak/settings",
            ],
        },
        {
            type: "category",
            label: "Kitsu",
            collapsed: true,
            link: { type: "doc", id: "addons/kitsu/index" },
            items: [
                "addons/kitsu/kitsu-tab",
                "addons/kitsu/settings",
            ],
        },
        {
            type: "category",
            label: "Marvelous Designer",
            collapsed: true,
            link: { type: "doc", id: "addons/marvelous-designer/index" },
            items: [
                "addons/marvelous-designer/pipeline",
                "addons/marvelous-designer/settings",
            ],
        },
        {
            type: "category",
            label: "Maya",
            collapsed: true,
            link: { type: "doc", id: "addons/maya/index" },
            items: [
                "addons/maya/pipeline",
                "addons/maya/third-party-plugins",
                "addons/maya/rendering",
                "addons/maya/settings",
            ],
        },
        {
            type: "category",
            label: "Mocha Pro",
            collapsed: true,
            link: { type: "doc", id: "addons/mocha-pro/index" },
            items: [
                "addons/mocha-pro/pipeline",
                "addons/mocha-pro/settings",
            ],
        },
        {
            type: "category",
            label: "Motionbuilder",
            collapsed: true,
            link: { type: "doc", id: "addons/motionbuilder/index" },
            items: [
                "addons/motionbuilder/pipeline",
                "addons/motionbuilder/settings",
            ],
        },
        {
            type: "category",
            label: "Node Graph",
            collapsed: true,
            link: { type: "doc", id: "addons/node-graph/index" },
            items: [
                "addons/node-graph/node-graph-tab",
            ],
        },
        {
            type: "category",
            label: "Nuke",
            collapsed: true,
            link: { type: "doc", id: "addons/nuke/index" },
            items: [
                "addons/nuke/pipeline",
                "addons/nuke/settings",
            ],
        },
        "addons/ocio/index",
        {
            type: "category",
            label: "Open RV",
            collapsed: true,
            link: { type: "doc", id: "addons/open-rv/index" },
            items: [
                "addons/open-rv/pipeline",
                "addons/open-rv/settings",
            ],
        },
        {
            type: "category",
            label: "Perforce",
            collapsed: true,
            link: { type: "doc", id: "addons/perforce/index" },
            items: [
                "addons/perforce/settings",
            ],
        },
        {
            type: "category",
            label: "Photoshop",
            collapsed: true,
            link: { type: "doc", id: "addons/photoshop/index" },
            items: [
                "addons/photoshop/pipeline",
                "addons/photoshop/settings",
            ],
        },
        {
            type: "category",
            label: "Planner",
            collapsed: true,
            link: { type: "doc", id: "addons/planner/index" },
            items: [
                "addons/planner/plan-tab",
                "addons/planner/resources-tab",
                "addons/planner/schedule-tab",
                "addons/planner/subtasks",
                "addons/planner/settings",
            ],
        },
        {
            type: "category",
            label: "Power Pack",
            collapsed: true,
            link: { type: "doc", id: "addons/power-pack/index" },
            items: [
                "addons/power-pack/calculated-attributes",
                "addons/power-pack/settings",
            ],
        },
        {
            type: "category",
            label: "Premiere Pro",
            collapsed: true,
            link: { type: "doc", id: "addons/premiere-pro/index" },
            items: [
                "addons/premiere-pro/pipeline",
                "addons/premiere-pro/settings",
            ],
        },
        {
            type: "category",
            label: "Premium burnins",
            collapsed: true,
            link: { type: "doc", id: "addons/premium-burnins/index" },
            items: [
                "addons/premium-burnins/settings",
            ],
        },
        {
            type: "category",
            label: "PureRef",
            collapsed: true,
            link: { type: "doc", id: "addons/pureref/index" },
            items: [
                "addons/pureref/pipeline",
                "addons/pureref/settings",
            ],
        },
        {
            type: "category",
            label: "Reports",
            collapsed: true,
            link: { type: "doc", id: "addons/reports/index" },
            items: [
                "addons/reports/reports-tab",
                "addons/reports/settings",
            ],
        },
        {
            type: "category",
            label: "Review",
            collapsed: true,
            link: { type: "doc", id: "addons/review/index" },
            items: [
                "addons/review/review-tab",
                "addons/review/settings",
            ],
        },
        {
            type: "category",
            label: "Review Desktop",
            collapsed: true,
            link: { type: "doc", id: "addons/review-desktop/index" },
            items: [
                "addons/review-desktop/settings",
            ],
        },
        {
            type: "category",
            label: "Royal Render",
            collapsed: true,
            link: { type: "doc", id: "addons/royal-render/index" },
            items: [
                "addons/royal-render/settings",
            ],
        },
        {
            type: "category",
            label: "Silhouette",
            collapsed: true,
            link: { type: "doc", id: "addons/silhouette/index" },
            items: [
                "addons/silhouette/pipeline",
                "addons/silhouette/settings",
            ],
        },
        {
            type: "category",
            label: "SiteSync",
            collapsed: true,
            link: { type: "doc", id: "addons/sitesync/index" },
            items: [
                "addons/sitesync/sitesync-tab",
                "addons/sitesync/settings",
            ],
        },
        {
            type: "category",
            label: "Slack",
            collapsed: true,
            link: { type: "doc", id: "addons/slack/index" },
            items: [
                "addons/slack/settings",
            ],
        },
        {
            type: "category",
            label: "Slater",
            collapsed: true,
            link: { type: "doc", id: "addons/slater/index" },
            items: [
                "addons/slater/slate-editor",
                "addons/slater/settings",
            ],
        },
        "addons/soko/index",
        {
            type: "category",
            label: "SpeedTree",
            collapsed: true,
            link: { type: "doc", id: "addons/speedtree/index" },
            items: [
                "addons/speedtree/pipeline",
                "addons/speedtree/settings",
            ],
        },
        {
            type: "category",
            label: "SSO",
            collapsed: true,
            link: { type: "doc", id: "addons/sso/index" },
            items: [
                "addons/sso/settings",
            ],
        },
        {
            type: "category",
            label: "Substance Designer",
            collapsed: true,
            link: { type: "doc", id: "addons/substance-designer/index" },
            items: [
                "addons/substance-designer/pipeline",
                "addons/substance-designer/settings",
            ],
        },
        {
            type: "category",
            label: "Substance Painter",
            collapsed: true,
            link: { type: "doc", id: "addons/substance-painter/index" },
            items: [
                "addons/substance-painter/pipeline",
                "addons/substance-painter/settings",
            ],
        },
        {
            type: "category",
            label: "SyncSketch",
            collapsed: true,
            link: { type: "doc", id: "addons/syncsketch/index" },
            items: [
                "addons/syncsketch/settings",
            ],
        },
        {
            type: "category",
            label: "TimersManager",
            collapsed: true,
            link: { type: "doc", id: "addons/timers-manager/index" },
            items: [
                "addons/timers-manager/settings",
            ],
        },
        {
            type: "category",
            label: "TrayPublisher",
            collapsed: true,
            link: { type: "doc", id: "addons/traypublisher/index" },
            items: [
                "addons/traypublisher/pipeline",
                "addons/traypublisher/settings",
            ],
        },
        {
            type: "category",
            label: "TVPaint",
            collapsed: true,
            link: { type: "doc", id: "addons/tvpaint/index" },
            items: [
                "addons/tvpaint/pipeline",
                "addons/tvpaint/settings",
            ],
        },
        {
            type: "category",
            label: "Unreal",
            collapsed: true,
            link: { type: "doc", id: "addons/unreal/index" },
            items: [
                "addons/unreal/pipeline",
                "addons/unreal/settings",
            ],
        },
        {
            type: "category",
            label: "USD",
            collapsed: true,
            link: { type: "doc", id: "addons/usd/index" },
            items: [
                "addons/usd/settings",
            ],
        },
        { type: "doc", id: "addons/version-control/index", className: "addon-archived" },
        {
            type: "category",
            label: "Web Publisher",
            collapsed: true,
            link: { type: "doc", id: "addons/web-publisher/index" },
            items: [
                "addons/web-publisher/web-publisher-tab",
                "addons/web-publisher/settings",
            ],
        },
        {
            type: "category",
            label: "Workflow",
            collapsed: true,
            link: { type: "doc", id: "addons/workflow/index" },
            items: [
                "addons/workflow/workflow-editor",
                "addons/workflow/nodes",
                "addons/workflow/settings",
            ],
        },
        {
            type: "category",
            label: "Wrap",
            collapsed: true,
            link: { type: "doc", id: "addons/wrap/index" },
            items: [
                "addons/wrap/pipeline",
                "addons/wrap/settings",
            ],
        },
        {
            type: "category",
            label: "xStudio",
            collapsed: true,
            link: { type: "doc", id: "addons/xstudio/index" },
            items: [
                "addons/xstudio/settings",
            ],
        },
        {
            type: "category",
            label: "Ynput Cloud",
            collapsed: true,
            link: { type: "doc", id: "addons/ynput-cloud/index" },
            items: [
                "addons/ynput-cloud/settings",
            ],
        },
        {
            type: "category",
            label: "Zbrush",
            collapsed: true,
            link: { type: "doc", id: "addons/zbrush/index" },
            items: [
                "addons/zbrush/pipeline",
                "addons/zbrush/settings",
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
