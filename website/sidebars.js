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
    Ayon: [
        "ayon/introduction",
        "ayon/plans",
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
                "ayon/how-ayon-works/artist-workflow",
                "ayon/how-ayon-works/production-workflow",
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
    ProductionTracking: [
        "production-tracking/index",
        {
            type: "category",
            label: "Plan",
            collapsed: false,
            items: [
                "production-tracking/setting-up-a-production",
                "production-tracking/breaking-down-the-work",
                "production-tracking/assigning-people",
                "production-tracking/planning",
            ],
        },
        {
            type: "category",
            label: "Create",
            collapsed: false,
            items: [
                "production-tracking/tracking-progress",
                "production-tracking/split-work-into-small-steps",
                "production-tracking/track-work-without-a-pipeline",
            ],
        },
        {
            type: "category",
            label: "Review",
            collapsed: false,
            items: [
                "production-tracking/review-and-approve",
                "production-tracking/client-review",
                "production-tracking/conversations",
            ],
        },
        {
            type: "category",
            label: "Deliver",
            collapsed: false,
            items: ["production-tracking/deliveries"],
        },
        {
            type: "category",
            label: "Report",
            collapsed: false,
            items: [
                "production-tracking/reporting",
                "production-tracking/time-tracking",
            ],
        },
        "production-tracking/pipeline",
        "production-tracking/access",
    ],
    Pipeline: [
        "pipeline/index",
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
            label: "Production tracking",
            className: "addons-server",
            collapsed: false,
            items: [
                {
                    type: "category",
                    label: "Node Graph",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/node-graph/index" },
                    items: [
                        "addons/production-tracking/node-graph/node-graph-tab",
                    ],
                },
                {
                    type: "category",
                    label: "Planner",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/planner/index" },
                    items: [
                        "addons/production-tracking/planner/plan-tab",
                        "addons/production-tracking/planner/resources-tab",
                        "addons/production-tracking/planner/schedule-tab",
                        "addons/production-tracking/planner/subtasks",
                        "addons/production-tracking/planner/settings",
                    ],
                },
                {
                    type: "category",
                    label: "Power Pack",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/power-pack/index" },
                    items: [
                        "addons/production-tracking/power-pack/calculated-attributes",
                        "addons/production-tracking/power-pack/settings",
                    ],
                },
                {
                    type: "category",
                    label: "Reports",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/reports/index" },
                    items: [
                        "addons/production-tracking/reports/reports-tab",
                        "addons/production-tracking/reports/settings",
                    ],
                },
                {
                    type: "category",
                    label: "Review",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/review/index" },
                    items: [
                        "addons/production-tracking/review/review-tab",
                        "addons/production-tracking/review/settings",
                    ],
                },
                {
                    type: "category",
                    label: "Review Desktop",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/review-desktop/index" },
                    items: [
                        "addons/production-tracking/review-desktop/settings",
                    ],
                },
                {
                    type: "category",
                    label: "Time Tracker",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/time-tracker/index" },
                    items: [
                        "addons/production-tracking/time-tracker/settings",
                    ],
                },
                {
                    type: "category",
                    label: "AYON MCP server",
                    collapsed: true,
                    link: { type: "doc", id: "addons/production-tracking/mcp/index" },
                    items: [
                        "addons/production-tracking/mcp/tools",
                    ],
                },
                {
                    type: "category",
                    label: "Access and support",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/access-and-support",
                        title: "Access and support",
                        description: "Server addons for signing in and getting help: single sign-on with an identity provider, Keycloak, and the Ynput Cloud login and remote support. They run on the AYON server only.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "Keycloak",
                            collapsed: true,
                            link: { type: "doc", id: "addons/server-features/keycloak/index" },
                            items: [
                                "addons/server-features/keycloak/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "SSO",
                            collapsed: true,
                            link: { type: "doc", id: "addons/server-features/sso/index" },
                            items: [
                                "addons/server-features/sso/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Ynput Cloud",
                            collapsed: true,
                            link: { type: "doc", id: "addons/server-features/ynput-cloud/index" },
                            items: [
                                "addons/server-features/ynput-cloud/settings",
                            ],
                        },
                    ],
                },
            ],
        },
        {
            type: "category",
            label: "Pipeline addons",
            className: "addons-pipeline",
            collapsed: false,
            items: [
                {
                    type: "category",
                    label: "Essentials",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/essentials",
                        title: "Essentials",
                        description: "The addons every pipeline bundle starts from. Core is the base of the pipeline, and the application integrations and most other pipeline addons build on it. Applications defines the applications and tools the launcher starts. 3rd party binaries provides FFmpeg and OpenImageIO, and OCIO configs the built-in color configs, which publishing and color management use. TrayPublisher publishes files from outside an application.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "3rd party binaries",
                            collapsed: true,
                            link: { type: "doc", id: "addons/essentials/3rd-party-binaries/index" },
                            items: [
                                "addons/essentials/3rd-party-binaries/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Applications",
                            collapsed: true,
                            link: { type: "doc", id: "addons/essentials/applications/index" },
                            items: [
                                "addons/essentials/applications/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Core",
                            collapsed: true,
                            link: { type: "doc", id: "addons/essentials/core/index" },
                            items: [
                                "addons/essentials/core/pipeline",
                                "addons/essentials/core/settings",
                            ],
                        },
                        "addons/essentials/ocio/index",
                        {
                            type: "category",
                            label: "TrayPublisher",
                            collapsed: true,
                            link: { type: "doc", id: "addons/essentials/traypublisher/index" },
                            items: [
                                "addons/essentials/traypublisher/pipeline",
                                "addons/essentials/traypublisher/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "Pipeline features",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/pipeline-features",
                        title: "Pipeline features",
                        description: "Pipeline addons that add publishing, delivery, storage and format features: site sync, USD, burn-ins, slates, batch ingest and delivery, archival and version control.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "ArchivalTool",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/archival-tool/index" },
                            items: [
                                "addons/pipeline-features/archival-tool/archival-tool-tab",
                                "addons/pipeline-features/archival-tool/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Batch delivery",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/batch-delivery/index" },
                            items: [
                                "addons/pipeline-features/batch-delivery/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "BatchIngest",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/batch-ingest/index" },
                            items: [
                                "addons/pipeline-features/batch-ingest/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Perforce",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/perforce/index" },
                            items: [
                                "addons/pipeline-features/perforce/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Premium burnins",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/premium-burnins/index" },
                            items: [
                                "addons/pipeline-features/premium-burnins/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "SiteSync",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/sitesync/index" },
                            items: [
                                "addons/pipeline-features/sitesync/sitesync-tab",
                                "addons/pipeline-features/sitesync/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Slater",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/slater/index" },
                            items: [
                                "addons/pipeline-features/slater/slate-editor",
                                "addons/pipeline-features/slater/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "USD",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/usd/index" },
                            items: [
                                "addons/pipeline-features/usd/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Web Publisher",
                            collapsed: true,
                            link: { type: "doc", id: "addons/pipeline-features/web-publisher/index" },
                            items: [
                                "addons/pipeline-features/web-publisher/web-publisher-tab",
                                "addons/pipeline-features/web-publisher/settings",
                            ],
                        },
                        { type: "doc", id: "addons/pipeline-features/version-control/index", className: "addon-archived" },
                    ],
                },
                {
                    type: "category",
                    label: "3D applications",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/3d-applications",
                        title: "3D applications",
                        description: "AYON addons that integrate 3D applications such as Blender, Houdini and Maya: modeling, animation, rigging, lookdev, FX and game engines.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "3DEqualizer",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/3dequalizer/index" },
                            items: [
                                "addons/3d-applications/3dequalizer/pipeline",
                                "addons/3d-applications/3dequalizer/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "3ds Max",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/3dsmax/index" },
                            items: [
                                "addons/3d-applications/3dsmax/pipeline",
                                "addons/3d-applications/3dsmax/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Blender",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/blender/index" },
                            items: [
                                "addons/3d-applications/blender/pipeline",
                                "addons/3d-applications/blender/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Cinema4D",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/cinema4d/index" },
                            items: [
                                "addons/3d-applications/cinema4d/pipeline",
                                "addons/3d-applications/cinema4d/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Houdini",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/houdini/index" },
                            items: [
                                "addons/3d-applications/houdini/pipeline",
                                "addons/3d-applications/houdini/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Marvelous Designer",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/marvelous-designer/index" },
                            items: [
                                "addons/3d-applications/marvelous-designer/pipeline",
                                "addons/3d-applications/marvelous-designer/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Maya",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/maya/index" },
                            items: [
                                "addons/3d-applications/maya/pipeline",
                                "addons/3d-applications/maya/third-party-plugins",
                                "addons/3d-applications/maya/rendering",
                                "addons/3d-applications/maya/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Motionbuilder",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/motionbuilder/index" },
                            items: [
                                "addons/3d-applications/motionbuilder/pipeline",
                                "addons/3d-applications/motionbuilder/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "PureRef",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/pureref/index" },
                            items: [
                                "addons/3d-applications/pureref/pipeline",
                                "addons/3d-applications/pureref/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "SpeedTree",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/speedtree/index" },
                            items: [
                                "addons/3d-applications/speedtree/pipeline",
                                "addons/3d-applications/speedtree/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Substance Designer",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/substance-designer/index" },
                            items: [
                                "addons/3d-applications/substance-designer/pipeline",
                                "addons/3d-applications/substance-designer/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Substance Painter",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/substance-painter/index" },
                            items: [
                                "addons/3d-applications/substance-painter/pipeline",
                                "addons/3d-applications/substance-painter/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Unreal",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/unreal/index" },
                            items: [
                                "addons/3d-applications/unreal/pipeline",
                                "addons/3d-applications/unreal/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Wrap",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/wrap/index" },
                            items: [
                                "addons/3d-applications/wrap/pipeline",
                                "addons/3d-applications/wrap/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Zbrush",
                            collapsed: true,
                            link: { type: "doc", id: "addons/3d-applications/zbrush/index" },
                            items: [
                                "addons/3d-applications/zbrush/pipeline",
                                "addons/3d-applications/zbrush/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "2D drawing applications",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/2d-drawing-applications",
                        title: "2D drawing applications",
                        description: "AYON addons that integrate 2D drawing and painting applications such as Photoshop, Harmony and TVPaint.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "CelAction",
                            collapsed: true,
                            link: { type: "doc", id: "addons/2d-drawing-applications/celaction/index" },
                            items: [
                                "addons/2d-drawing-applications/celaction/pipeline",
                                "addons/2d-drawing-applications/celaction/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Harmony",
                            collapsed: true,
                            link: { type: "doc", id: "addons/2d-drawing-applications/harmony/index" },
                            items: [
                                "addons/2d-drawing-applications/harmony/pipeline",
                                "addons/2d-drawing-applications/harmony/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Photoshop",
                            collapsed: true,
                            link: { type: "doc", id: "addons/2d-drawing-applications/photoshop/index" },
                            items: [
                                "addons/2d-drawing-applications/photoshop/pipeline",
                                "addons/2d-drawing-applications/photoshop/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "TVPaint",
                            collapsed: true,
                            link: { type: "doc", id: "addons/2d-drawing-applications/tvpaint/index" },
                            items: [
                                "addons/2d-drawing-applications/tvpaint/pipeline",
                                "addons/2d-drawing-applications/tvpaint/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "Compositing and editorial applications",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/compositing-and-editorial-applications",
                        title: "Compositing and editorial applications",
                        description: "AYON addons that integrate compositing, editorial and finishing applications such as Nuke, After Effects, Premiere and DaVinci Resolve.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "After Effects",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/after-effects/index" },
                            items: [
                                "addons/compositing-editorial-applications/after-effects/pipeline",
                                "addons/compositing-editorial-applications/after-effects/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Flame",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/flame/index" },
                            items: [
                                "addons/compositing-editorial-applications/flame/pipeline",
                                "addons/compositing-editorial-applications/flame/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Fusion",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/fusion/index" },
                            items: [
                                "addons/compositing-editorial-applications/fusion/pipeline",
                                "addons/compositing-editorial-applications/fusion/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Hiero",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/hiero/index" },
                            items: [
                                "addons/compositing-editorial-applications/hiero/pipeline",
                                "addons/compositing-editorial-applications/hiero/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Mocha Pro",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/mocha-pro/index" },
                            items: [
                                "addons/compositing-editorial-applications/mocha-pro/pipeline",
                                "addons/compositing-editorial-applications/mocha-pro/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Nuke",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/nuke/index" },
                            items: [
                                "addons/compositing-editorial-applications/nuke/pipeline",
                                "addons/compositing-editorial-applications/nuke/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Premiere Pro",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/premiere-pro/index" },
                            items: [
                                "addons/compositing-editorial-applications/premiere-pro/pipeline",
                                "addons/compositing-editorial-applications/premiere-pro/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "DaVinci Resolve",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/resolve/index" },
                            items: [
                                "addons/compositing-editorial-applications/resolve/pipeline",
                                "addons/compositing-editorial-applications/resolve/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Silhouette",
                            collapsed: true,
                            link: { type: "doc", id: "addons/compositing-editorial-applications/silhouette/index" },
                            items: [
                                "addons/compositing-editorial-applications/silhouette/pipeline",
                                "addons/compositing-editorial-applications/silhouette/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "Review and media players",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/review-and-media-players",
                        title: "Review and media players",
                        description: "AYON addons for reviewing media: media players and review tools.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "DJV player",
                            collapsed: true,
                            link: { type: "doc", id: "addons/review-and-media-players/djv/index" },
                            items: [
                                "addons/review-and-media-players/djv/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Open RV",
                            collapsed: true,
                            link: { type: "doc", id: "addons/review-and-media-players/open-rv/index" },
                            items: [
                                "addons/review-and-media-players/open-rv/pipeline",
                                "addons/review-and-media-players/open-rv/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "SyncSketch",
                            collapsed: true,
                            link: { type: "doc", id: "addons/review-and-media-players/syncsketch/index" },
                            items: [
                                "addons/review-and-media-players/syncsketch/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "xStudio",
                            collapsed: true,
                            link: { type: "doc", id: "addons/review-and-media-players/xstudio/index" },
                            items: [
                                "addons/review-and-media-players/xstudio/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "Farm managers",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/farm-managers",
                        title: "Farm managers",
                        description: "AYON addons that submit publish and render jobs to render farm managers.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "Deadline",
                            collapsed: true,
                            link: { type: "doc", id: "addons/farm-managers/deadline/index" },
                            items: [
                                "addons/farm-managers/deadline/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Deadline Cloud",
                            collapsed: true,
                            link: { type: "doc", id: "addons/farm-managers/deadline-cloud/index" },
                            items: [
                                "addons/farm-managers/deadline-cloud/pipeline",
                                "addons/farm-managers/deadline-cloud/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Royal Render",
                            collapsed: true,
                            link: { type: "doc", id: "addons/farm-managers/royal-render/index" },
                            items: [
                                "addons/farm-managers/royal-render/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "Automation",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/automation",
                        title: "Automation",
                        description: "Addons for automating AYON with node-based workflows.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "Workflow",
                            collapsed: true,
                            link: { type: "doc", id: "addons/automation/workflow/index" },
                            items: [
                                "addons/automation/workflow/workflow-editor",
                                "addons/automation/workflow/nodes",
                                "addons/automation/workflow/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "AI",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/ai",
                        title: "AI",
                        description: "Addons that connect AYON to AI tooling.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "ComfyUI",
                            collapsed: true,
                            link: { type: "doc", id: "addons/ai/comfyui/index" },
                            items: [
                                "addons/ai/comfyui/pipeline",
                                "addons/ai/comfyui/settings",
                            ],
                        },
                    ],
                },
            ],
        },
        {
            type: "category",
            label: "Third-party project management",
            className: "addons-thirdparty",
            collapsed: false,
            items: [
                {
                    type: "category",
                    label: "Production trackers",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/production-trackers",
                        title: "Production trackers",
                        description: "AYON addons that connect AYON to third-party production trackers.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "Airtable",
                            collapsed: true,
                            link: { type: "doc", id: "addons/third-party-trackers/airtable/index" },
                            items: [
                                "addons/third-party-trackers/airtable/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Flow (ShotGrid)",
                            collapsed: true,
                            link: { type: "doc", id: "addons/third-party-trackers/flow-shotgrid/index" },
                            items: [
                                "addons/third-party-trackers/flow-shotgrid/shotgrid-tab",
                                "addons/third-party-trackers/flow-shotgrid/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "ftrack",
                            collapsed: true,
                            link: { type: "doc", id: "addons/third-party-trackers/ftrack/index" },
                            items: [
                                "addons/third-party-trackers/ftrack/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Kitsu",
                            collapsed: true,
                            link: { type: "doc", id: "addons/third-party-trackers/kitsu/index" },
                            items: [
                                "addons/third-party-trackers/kitsu/kitsu-tab",
                                "addons/third-party-trackers/kitsu/settings",
                            ],
                        },
                    ],
                },
                {
                    type: "category",
                    label: "Other integrations",
                    collapsed: true,
                    link: {
                        type: "generated-index",
                        slug: "/category/other-integrations",
                        title: "Other integrations",
                        description: "Addons that connect AYON to other third-party tools (time tracking, chat, issue tracking, HR) and the timers manager.",
                    },
                    items: [
                        {
                            type: "category",
                            label: "Clockify",
                            collapsed: true,
                            link: { type: "doc", id: "addons/integrations/clockify/index" },
                            items: [
                                "addons/integrations/clockify/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "HiBob",
                            collapsed: true,
                            link: { type: "doc", id: "addons/integrations/hibob/index" },
                            items: [
                                "addons/integrations/hibob/settings",
                            ],
                        },
                        {
                            type: "category",
                            label: "Slack",
                            collapsed: true,
                            link: { type: "doc", id: "addons/integrations/slack/index" },
                            items: [
                                "addons/integrations/slack/settings",
                            ],
                        },
                        "addons/integrations/soko/index",
                        {
                            type: "category",
                            label: "TimersManager",
                            collapsed: true,
                            link: { type: "doc", id: "addons/integrations/timers-manager/index" },
                            items: [
                                "addons/integrations/timers-manager/settings",
                            ],
                        },
                        { type: "doc", id: "addons/integrations/jira/index", className: "addon-archived" },
                    ],
                },
            ],
        },
    ],
    Developer: [
        "developer/index",
        "developer/requirements",
        {
            type: "category",
            collapsed: true,
            label: "AYON launcher",
            link: { type: "doc", id: "developer/launcher/index" },
            items: [
                "developer/launcher/build-windows",
                "developer/launcher/build-macos",
                "developer/launcher/build-linux",
            ],
        },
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
