/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */
// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

/** @type {import('@docusaurus/types').Config} */
const config = {
    customFields: {
        // the other docs.ayon.dev sites (MkDocs API docs) behind the API tabs; for a local test,
        // e.g. DOCS_SITES_URL=http://localhost:8000/, or ADDON_DOCS_URL to open one site for every addon
        docsSitesUrl: process.env.DOCS_SITES_URL || "https://docs.ayon.dev/",
        apiSitesUrl: process.env.API_SITES_URL || "https://docs.ayon.dev/",
        addonDocsUrl: process.env.ADDON_DOCS_URL || "",
    },
    title: "AYON Docs",
    tagline:
        "Guides and reference for AYON, the production management and pipeline platform for creative studios",
    url: "https://docs.ayon.dev", // Your website URL
    baseUrl: "/",
    onBrokenLinks: "warn",
    onBrokenMarkdownLinks: "warn",
    favicon: "img/favicon.ico",

    // GitHub pages deployment config.
    // If you aren't using GitHub pages, you don't need these.
    organizationName: "ynput", // Usually your GitHub org/user name.
    projectName: "ayon-documentation", // Usually your repo name.
    stylesheets: [
        "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200",
    ],

    presets: [
        [
            "classic",
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: {
                    sidebarPath: require.resolve("./sidebars.js"),
                    // headings that start with an <Icon> keep the anchor of their text
                    beforeDefaultRemarkPlugins: [require("./src/remark/headingIcon")],
                    // Please change this to your repo.
                    // Remove this to remove the "edit this page" links.
                    editUrl:
                        "https://github.com/ynput/ayon-documentation/tree/main/website",
                },
                theme: {
                    customCss: [
                        require.resolve("@fontsource-variable/inter/index.css"),
                        require.resolve("@fontsource-variable/jost/index.css"),
                        // Nunito Sans, the font of the web app, for the type samples on the frontend theme page
                        require.resolve("@fontsource-variable/nunito-sans/index.css"),
                        require.resolve("./src/css/ayon-theme.css"),
                        require.resolve("./src/css/custom.css"),
                    ],
                },
            }),
        ],
        [
            "redocusaurus",
            {
                // Plugin Options for loading OpenAPI files
                specs: [
                    {
                        spec: "https://playground.ayon.app/openapi.json",
                        route: "/api",
                    },
                ],
                // Theme Options for modifying how redoc renders them
                theme: {
                    // links and buttons: the light and dark primary of the AYON theme
                    primaryColor: "#0b76ba",
                    primaryColorDark: "#8fceff",
                },
            },
        ],
    ],

    themeConfig:
        /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            navbar: {
                items: [
                    {
                        type: "custom-logo",
                        position: "left",
                        logo: "/img/AYON_docs_black.svg",
                        logoInverted: "/img/AYON_docs_white.svg",
                        to: "/",
                        logoStyle: {
                            height: "2.5rem",
                            top: -2,
                        },
                    },
                    // The tabs. Each belongs to a place of the left sidebar (src/components/NavRail), which
                    // shows only its own: the rail-<place> class (src/css/ayon-theme.css).
                    {
                        type: "docSidebar",
                        sidebarId: "GuidesStart",
                        label: "Get started",
                        position: "left",
                        className: "rail-tab rail-guides",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "GuidesArtists",
                        label: "Artists",
                        position: "left",
                        className: "rail-tab rail-guides",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "GuidesProduction",
                        label: "Production",
                        position: "left",
                        className: "rail-tab rail-guides",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "GuidesAdmin",
                        label: "Admin",
                        position: "left",
                        className: "rail-tab rail-guides",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "Ayon",
                        label: "AYON",
                        position: "left",
                        className: "rail-tab rail-reference",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "WebUi",
                        label: "Web UI",
                        position: "left",
                        className: "rail-tab rail-reference",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "Pipeline",
                        label: "Pipeline",
                        position: "left",
                        className: "rail-tab rail-reference",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "Addons",
                        label: "Addons",
                        position: "left",
                        className: "rail-tab rail-reference",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "YnputCloud",
                        label: "Ynput Cloud",
                        position: "left",
                        className: "rail-tab rail-reference",
                    },
                    {
                        type: "docSidebar",
                        sidebarId: "Developer",
                        label: "Developer",
                        position: "left",
                        className: "rail-tab rail-developer",
                    },
                    // the API docs of every addon (src/pages/api/addons.js)
                    {
                        to: "/api/addons",
                        label: "Addons",
                        position: "left",
                        className: "rail-tab rail-api",
                    },
                    {
                        to: "/api/libraries",
                        label: "Libraries",
                        position: "left",
                        className: "rail-tab rail-api",
                    },
                    // interactive REST API reference (redocusaurus); only /api itself, not the pages under it
                    {
                        to: "/api",
                        label: "REST API",
                        position: "left",
                        activeBaseRegex: "^/api/?$",
                        className: "rail-tab rail-api",
                    },
                    // generated docs, routeBasePath /graphql
                    {
                        to: "/graphql",
                        label: "GraphQL API",
                        position: "left",
                        className: "rail-tab rail-api",
                    },
                    // API references with a site of their own, shown in a page (src/pages/api)
                    {
                        to: "/api/python",
                        label: "Python API",
                        position: "left",
                        className: "rail-tab rail-api",
                    },
                    {
                        to: "/api/cpp",
                        label: "C++ API",
                        position: "left",
                        className: "rail-tab rail-api",
                    },
                    {
                        to: "/api/usd-resolver",
                        label: "USD resolver",
                        position: "left",
                        className: "rail-tab rail-api",
                    },
                    {
                        to: "/api/react-components",
                        label: "React components",
                        position: "left",
                        className: "rail-tab rail-api",
                    },
                    {
                        type: "search",
                        position: "right",
                    },
                    {
                        // 9-dot grid of links to the website, cloud, community...
                        // (src/components/AppMenu); shown last, after the theme picker
                        type: "custom-app-menu",
                        position: "right",
                    },
                ],
            },
            // Diagrams use the AYON theme colors. These are the dark ones; the light theme
            // overrides them in src/theme/Mermaid/index.js.
            mermaid: {
                theme: { light: "base", dark: "base" },
                options: {
                    // Room around the box labels, like the MkDocs API docs (Mermaid 11 there).
                    // Mermaid 9 adds the padding once to the width and the height, so 28 gives
                    // the same box height as MkDocs, whose boxes stay wider.
                    flowchart: { padding: 28 },
                    themeVariables: {
                        darkMode: true,
                        background: "#1c2026",
                        // System stack: Mermaid measures text before webfonts load,
                        // so a webfont would give boxes that clip their labels.
                        fontFamily: '-apple-system, "Segoe UI", Roboto, Arial, sans-serif',
                        primaryColor: "#353b46",
                        primaryTextColor: "#f4f5f5",
                        primaryBorderColor: "#8fceff",
                        secondaryColor: "#272d35",
                        secondaryTextColor: "#f4f5f5",
                        secondaryBorderColor: "#41474d",
                        tertiaryColor: "#272d35",
                        tertiaryTextColor: "#f4f5f5",
                        tertiaryBorderColor: "#41474d",
                        lineColor: "#8b9198",
                        textColor: "#f4f5f5",
                        mainBkg: "#353b46",
                        nodeBorder: "#8fceff",
                        clusterBkg: "#272d35",
                        clusterBorder: "#41474d",
                        edgeLabelBackground: "#1c2026",
                        cScale0: "#8fceff",
                        cScaleLabel0: "#16191d",
                        cScaleInv0: "#8fceff",
                        cScale1: "#23e0a9",
                        cScaleLabel1: "#16191d",
                        cScaleInv1: "#23e0a9",
                        cScale2: "#ffb400",
                        cScaleLabel2: "#16191d",
                        cScaleInv2: "#ffb400",
                        cScale3: "#ff6446",
                        cScaleLabel3: "#16191d",
                        cScaleInv3: "#ff6446",
                        cScale4: "#c78fff",
                        cScaleLabel4: "#16191d",
                        cScaleInv4: "#c78fff",
                        cScale5: "#b7c9d9",
                        cScaleLabel5: "#16191d",
                        cScaleInv5: "#b7c9d9",
                        cScale6: "#8fceff",
                        cScaleLabel6: "#16191d",
                        cScaleInv6: "#8fceff",
                        cScale7: "#23e0a9",
                        cScaleLabel7: "#16191d",
                        cScaleInv7: "#23e0a9",
                        cScale8: "#ffb400",
                        cScaleLabel8: "#16191d",
                        cScaleInv8: "#ffb400",
                        cScale9: "#ff6446",
                        cScaleLabel9: "#16191d",
                        cScaleInv9: "#ff6446",
                        cScale10: "#c78fff",
                        cScaleLabel10: "#16191d",
                        cScaleInv10: "#c78fff",
                        cScale11: "#b7c9d9",
                        cScaleLabel11: "#16191d",
                        cScaleInv11: "#b7c9d9",
                    },
                },
            },
            // Code blocks: palenight on the dark theme (as before), GitHub's light colors on the
            // light theme; the light background follows the AYON tokens (ayon-theme.css).
            prism: {
                theme: require("prism-react-renderer/themes/github"),
                darkTheme: require("prism-react-renderer/themes/palenight"),
            },
            colorMode: {
                // Dark by default, like the AYON web app. The navbar picker
                // (src/theme/Navbar/ColorModeToggle) offers Dark, Light and System.
                defaultMode: "dark",
                disableSwitch: false,
                respectPrefersColorScheme: false,
            },
        }),

    markdown: {
        mermaid: true,
    },
    themes: [
        "@docusaurus/theme-mermaid",
        /** @type {import("@docusaurus/types").PluginConfig} */
        ([
            // Local search: the index is built by `docusaurus build`, so it
            // always matches the deployed pages (no external crawler).
            require.resolve("@easyops-cn/docusaurus-search-local"),
            {
                hashed: true,
                indexDocs: true,
                indexBlog: false,
                indexPages: false,
                docsRouteBasePath: "/docs",
                highlightSearchTermsOnTargetPage: true,
                explicitSearchResultPath: true,
            },
        ]),
    ],
    plugins: [
        // llms.txt, llms-full.txt and a Markdown copy of every doc page, for AI agents (written after the build)
        require.resolve("./src/plugins/llms"),
        [
            // GraphQL API reference, generated into ./graphql by `docusaurus graphql-to-doc` (run before start and
            // build, see package.json) from the playground's /schema.graphql, read at build time like the REST API
            // reference reads /openapi.json.
            "@graphql-markdown/docusaurus",
            {
                schema: "https://playground.ayon.app/schema.graphql",
                rootPath: "./graphql",
                baseURL: ".",
                linkRoot: "/graphql",
                homepage: "./graphql-homepage.md",
                loaders: {
                    UrlLoader: "@graphql-tools/url-loader",
                },
                docOptions: {
                    index: true,
                },
            },
        ],
        [
            "@docusaurus/plugin-content-docs",
            {
                id: "graphql",
                path: "graphql",
                routeBasePath: "graphql",
                sidebarPath: require.resolve("./graphql-sidebars.js"),
            },
        ],
        [
            // Old URLs of pages on main, still linked from other sites: the flat dev docs, and the pages moved to the help center in 2025.
            "@docusaurus/plugin-client-redirects",
            {
                redirects: [
                        { from: "/docs/dev_introduction", to: "/docs/developer" },
                        { from: "/docs/dev_requirements", to: "/docs/developer/requirements" },
                        { from: "/docs/dev_dev_mode", to: "/docs/developer/developer-mode" },
                        { from: "/docs/dev_testing", to: "/docs/developer/pipeline-testing" },
                        { from: "/docs/dev_contribute", to: "/docs/developer/contribute" },
                        { from: "/docs/dev_colorspace", to: "/docs/reference/pipeline/color-management-in-publishing" },
                        { from: "/docs/dev_event_system", to: "/docs/developer/server/event-system" },
                        { from: "/docs/dev_launcher", to: "/docs/developer/launcher" },
                        { from: "/docs/dev_launcher_build_windows", to: "/docs/developer/launcher" },
                        { from: "/docs/dev_launcher_build_macos", to: "/docs/developer/launcher" },
                        { from: "/docs/dev_launcher_build_linux", to: "/docs/developer/launcher" },
                        { from: "/docs/dev_api_rest", to: "/docs/developer/api/rest" },
                        { from: "/docs/dev_api_graphql", to: "/docs/developer/api/graphql" },
                        { from: "/docs/dev_api_python", to: "/docs/developer/api/python" },
                        { from: "/docs/dev_api_cpp", to: "/docs/developer/api/cpp" },
                        { from: "/docs/dev_api_usd_resolver", to: "/docs/developer/api/usd-resolver" },
                        { from: "/docs/dev_components_react", to: "/docs/developer/api/react-components" },
                        { from: "/docs/server_introduction", to: "/docs/developer/server/introduction" },
                        { from: "/docs/server_api_architecture", to: "/docs/developer/server/api-architecture" },
                        { from: "/docs/server_theme", to: "/docs/developer/server/theme" },
                        { from: "/docs/server_testing", to: "/docs/developer/server/testing" },
                        { from: "/docs/dev_addon_intro", to: "/docs/developer/addon-development/overview" },
                        { from: "/docs/dev_addon_creation", to: "/docs/developer/addon-development/overview" },
                        { from: "/docs/dev_host_implementation", to: "/docs/developer/addon-development/host-integration" },
                        { from: "/docs/dev_publishing", to: "/docs/developer/addon-development/host-integration" },
                        { from: "/docs/dev_addon_workflow", to: "/docs/developer/addons/workflow-scripting" },
                        { from: "/docs/dev_addon_workflow_event", to: "/docs/developer/addons/workflow-events" },
                        { from: "/docs/dev_deadline", to: "/docs/reference/addons/deadline" },
                        // generated category pages of the old Dev sidebar on main
                        { from: "/docs/category/addon-development", to: "/docs/developer/addon-development/overview" },
                        { from: "/docs/category/apis--resources", to: "/docs/developer" },
                        // Pages removed from main in May and June 2025, when they moved to the help center
                        { from: "/docs/artist_getting_started", to: "/docs/guides/artists/a-task-from-start-to-finish" },
                        { from: "/docs/artist_concepts", to: "/docs/reference/ayon/glossary" },
                        { from: "/docs/artist_publish", to: "/docs/reference/pipeline/publishing" },
                        { from: "/docs/artist_tools", to: "/docs/reference/pipeline/pipeline-tools" },
                        { from: "/docs/artist_tools_creator", to: "/docs/reference/pipeline/publisher" },
                        { from: "/docs/artist_tools_loader", to: "/docs/reference/pipeline/loader" },
                        { from: "/docs/artist_tools_library_loader", to: "/docs/reference/pipeline/loader" },
                        { from: "/docs/artist_tools_publisher", to: "/docs/reference/pipeline/publisher" },
                        { from: "/docs/artist_tools_inventory", to: "/docs/reference/pipeline/scene-inventory" },
                        { from: "/docs/artist_tools_workfiles", to: "/docs/reference/pipeline/workfiles" },
                        { from: "/docs/artist_tools_look_assigner", to: "/docs/reference/pipeline/look-assigner" },
                        { from: "/docs/addon_3dsmax_artist", to: "/docs/reference/addons/3dsmax/pipeline" },
                        { from: "/docs/addon_3dequalizer_artist", to: "/docs/reference/addons/3dequalizer/pipeline" },
                        { from: "/docs/addon_aftereffects_artist", to: "/docs/reference/addons/after-effects/pipeline" },
                        { from: "/docs/addon_blender_artist", to: "/docs/reference/addons/blender/pipeline" },
                        { from: "/docs/addon_resolve_artist", to: "/docs/reference/addons/resolve/pipeline" },
                        { from: "/docs/addon_ftrack_artist", to: "/docs/reference/addons/ftrack" },
                        { from: "/docs/addon_ftrack_manager", to: "/docs/reference/addons/ftrack" },
                        { from: "/docs/addon_ftrack_actions", to: "/docs/reference/addons/ftrack" },
                        { from: "/docs/addon_harmony_artist", to: "/docs/reference/addons/harmony/pipeline" },
                        { from: "/docs/addon_hiero_artist", to: "/docs/reference/addons/hiero/pipeline" },
                        { from: "/docs/addon_flame_artist", to: "/docs/reference/addons/flame/pipeline" },
                        { from: "/docs/addon_houdini_artist", to: "/docs/reference/addons/houdini/pipeline" },
                        { from: "/docs/addon_houdini_artist_loader_hdas", to: "/docs/reference/addons/houdini/pipeline" },
                        { from: "/docs/addon_jira_artist", to: "/docs/reference/addons/jira" },
                        { from: "/docs/addon_kitsu_artist", to: "/docs/reference/addons/kitsu" },
                        { from: "/docs/addon_maya_artist", to: "/docs/reference/addons/maya/pipeline" },
                        { from: "/docs/addon_maya_multiverse_artist", to: "/docs/reference/addons/maya/third-party-plugins" },
                        { from: "/docs/addon_maya_yeti_artist", to: "/docs/reference/addons/maya/third-party-plugins" },
                        { from: "/docs/addon_maya_xgen_artist", to: "/docs/reference/addons/maya/third-party-plugins" },
                        { from: "/docs/addon_maya_ornatrix_artist", to: "/docs/reference/addons/maya/third-party-plugins" },
                        { from: "/docs/addon_maya_arnold_artist", to: "/docs/reference/addons/maya/rendering" },
                        { from: "/docs/addon_maya_vray_artist", to: "/docs/reference/addons/maya/rendering" },
                        { from: "/docs/addon_maya_redshift_artist", to: "/docs/reference/addons/maya/rendering" },
                        { from: "/docs/addon_motionbuilder_artist", to: "/docs/reference/addons/motionbuilder/pipeline" },
                        { from: "/docs/addon_nuke_artist", to: "/docs/reference/addons/nuke/pipeline" },
                        { from: "/docs/addon_photoshop_artist", to: "/docs/reference/addons/photoshop/pipeline" },
                        { from: "/docs/addon_premiere_artist", to: "/docs/reference/addons/premiere-pro/pipeline" },
                        { from: "/docs/addon_substancepainter_artist", to: "/docs/reference/addons/substance-painter/pipeline" },
                        { from: "/docs/addon_substancedesigner_artist", to: "/docs/reference/addons/substance-designer/pipeline" },
                        { from: "/docs/addon_traypublisher_artist", to: "/docs/reference/addons/traypublisher/pipeline" },
                        { from: "/docs/addon_traypublisher_artist_advanced", to: "/docs/reference/addons/traypublisher/pipeline" },
                        { from: "/docs/addon_tvpaint_artist", to: "/docs/reference/addons/tvpaint/pipeline" },
                        { from: "/docs/addon_unreal_artist", to: "/docs/reference/addons/unreal/pipeline" },
                        { from: "/docs/addon_version_control_artist", to: "/docs/reference/addons/version-control" },
                        { from: "/docs/addon_wrap_artist", to: "/docs/reference/addons/wrap/pipeline" },
                        { from: "/docs/addon_openrv_artist", to: "/docs/reference/addons/open-rv/pipeline" },
                        { from: "/docs/addon_cinema4d_artist", to: "/docs/reference/addons/cinema4d/pipeline" },
                        { from: "/docs/addon_zbrush_artist", to: "/docs/reference/addons/zbrush/pipeline" },
                        { from: "/docs/addon_mochapro_artist", to: "/docs/reference/addons/mocha-pro/pipeline" },
                        { from: "/docs/addon_silhouette_artist", to: "/docs/reference/addons/silhouette/pipeline" },
                        { from: "/docs/addon_speedtree_artist", to: "/docs/reference/addons/speedtree/pipeline" },
                        { from: "/docs/artist_my_tasks_page", to: "/docs/reference/web-ui/home/tasks" },
                        { from: "/docs/artist_details_panel", to: "/docs/reference/web-ui/details-panel" },
                        { from: "/docs/artist_activity_feed", to: "/docs/reference/web-ui/details-panel" },
                        { from: "/docs/production-tracking", to: "/docs/guides/production" },
                        { from: "/docs/production-tracking/setting-up-a-production", to: "/docs/guides/production/set-up-a-project" },
                        { from: "/docs/production-tracking/breaking-down-the-work", to: "/docs/guides/production/build-the-shots-and-assets" },
                        { from: "/docs/production-tracking/assigning-people", to: "/docs/guides/production/assign-people" },
                        { from: "/docs/production-tracking/planning", to: "/docs/guides/production/plan-the-studio" },
                        { from: "/docs/production-tracking/split-work-into-small-steps", to: "/docs/guides/production/schedule-the-tasks" },
                        { from: "/docs/production-tracking/tracking-progress", to: "/docs/guides/production/follow-the-progress" },
                        { from: "/docs/production-tracking/track-work-without-a-pipeline", to: "/docs/guides/production/work-without-the-pipeline" },
                        { from: "/docs/production-tracking/review-and-approve", to: "/docs/guides/production/review-and-approve" },
                        { from: "/docs/production-tracking/client-review", to: "/docs/guides/production/review-with-clients" },
                        { from: "/docs/production-tracking/conversations", to: "/docs/guides/production/keep-the-conversation" },
                        { from: "/docs/production-tracking/deliveries", to: "/docs/guides/production/deliver-the-work" },
                        { from: "/docs/production-tracking/reporting", to: "/docs/guides/production/report-on-the-production" },
                        { from: "/docs/production-tracking/pipeline", to: "/docs/reference/pipeline/for-production" },
                        { from: "/docs/production-tracking/access", to: "/docs/guides/admin/control-access" },
                        { from: "/docs/ayon/how-ayon-works/artist-workflow", to: "/docs/guides/artists/a-task-from-start-to-finish" },
                        { from: "/docs/ayon/how-ayon-works/production-workflow", to: "/docs/guides/production" },
                        { from: "/docs/artist_reviewables", to: "/docs/guides/production/review-and-approve" },
                        { from: "/docs/artist_inbox", to: "/docs/reference/web-ui/inbox" },
                        { from: "/docs/artist_task_progress_page", to: "/docs/reference/web-ui/production-tracking/task-progress" },
                        { from: "/docs/addon_planner", to: "/docs/reference/addons/planner" },
                        { from: "/docs/system_introduction", to: "/docs/guides/start/what-is-ayon" },
                        { from: "/docs/ayon/introduction", to: "/docs/guides/start/what-is-ayon" },
                        { from: "/docs/admin_import_openpype_project", to: "/docs/reference/ayon/migrating-openpype-projects" },
                        { from: "/docs/admin_server_deployment", to: "/docs/reference/ayon/deployment/on-premise" },
                        { from: "/docs/admin_server_configuration", to: "/docs/reference/ayon/deployment/on-premise" },
                        { from: "/docs/admin_server_installing_addons", to: "/docs/reference/web-ui/studio/addons" },
                        { from: "/docs/admin_server_provisioning", to: "/docs/reference/ayon/deployment/on-premise" },
                        { from: "/docs/admin_server_services", to: "/docs/reference/ayon/deployment/ash" },
                        { from: "/docs/admin_server_email", to: "/docs/reference/ayon/deployment/on-premise" },
                        { from: "/docs/admin_server_bundles_and_addons", to: "/docs/reference/ayon/how-ayon-works/bundles" },
                        { from: "/docs/admin_server_market", to: "/docs/reference/web-ui/market" },
                        { from: "/docs/admin_server_updating_pipeline", to: "/docs/reference/web-ui/dialogs/install-pipeline-release" },
                        { from: "/docs/admin_server_permissions", to: "/docs/reference/ayon/how-ayon-works/permissions" },
                        { from: "/docs/admin_server_power_features", to: "/docs/reference/addons/power-pack" },
                        { from: "/docs/admin_server_licenses", to: "/docs/reference/ynput-cloud" },
                        { from: "/docs/admin_environment", to: "/docs/reference/addons/applications" },
                        { from: "/docs/admin_settings", to: "/docs/reference/ayon/how-ayon-works/settings" },
                        { from: "/docs/admin_colorspace", to: "/docs/reference/pipeline/color-management-on-launch" },
                        { from: "/docs/admin_settings_project_anatomy", to: "/docs/reference/web-ui/project/anatomy" },
                        { from: "/docs/addon_core_settings", to: "/docs/reference/addons/core/settings" },
                        { from: "/docs/addon_applications_admin", to: "/docs/reference/addons/applications" },
                        { from: "/docs/addon_3dsmax_admin", to: "/docs/reference/addons/3dsmax/settings" },
                        { from: "/docs/addon_3dequalizer_admin", to: "/docs/reference/addons/3dequalizer" },
                        { from: "/docs/addon_aftereffects_admin", to: "/docs/reference/addons/after-effects/settings" },
                        { from: "/docs/addon_blender_admin", to: "/docs/reference/addons/blender" },
                        { from: "/docs/addon_resolve_admin", to: "/docs/reference/addons/resolve" },
                        { from: "/docs/addon_deadline_admin", to: "/docs/reference/addons/deadline" },
                        { from: "/docs/addon_ftrack_admin", to: "/docs/reference/addons/ftrack" },
                        { from: "/docs/addon_harmony_admin", to: "/docs/reference/addons/harmony/settings" },
                        { from: "/docs/addon_hiero_admin", to: "/docs/reference/addons/hiero" },
                        { from: "/docs/addon_houdini_admin", to: "/docs/reference/addons/houdini" },
                        { from: "/docs/addon_keycloak_admin", to: "/docs/reference/addons/keycloak" },
                        { from: "/docs/addon_maya_admin", to: "/docs/reference/addons/maya/settings" },
                        { from: "/docs/addon_maya_ornatrix_admin", to: "/docs/reference/addons/maya/third-party-plugins" },
                        { from: "/docs/addon_motionbuilder_admin", to: "/docs/reference/addons/motionbuilder" },
                        { from: "/docs/addon_nuke_admin", to: "/docs/reference/addons/nuke/settings" },
                        { from: "/docs/addon_photoshop_admin", to: "/docs/reference/addons/photoshop/settings" },
                        { from: "/docs/addon_premiere_admin", to: "/docs/reference/addons/premiere-pro/settings" },
                        { from: "/docs/addon_site_sync_admin", to: "/docs/reference/addons/sitesync" },
                        { from: "/docs/addon_slack_admin", to: "/docs/reference/addons/slack" },
                        { from: "/docs/addon_sso_admin", to: "/docs/reference/addons/sso" },
                        { from: "/docs/addon_substancepainter_admin", to: "/docs/reference/addons/substance-painter/settings" },
                        { from: "/docs/addon_substancedesigner_admin_tutorials", to: "/docs/reference/addons/substance-designer" },
                        { from: "/docs/addon_substancedesigner_admin_settings", to: "/docs/reference/addons/substance-designer/settings" },
                        { from: "/docs/addon_tvpaint_admin", to: "/docs/reference/addons/tvpaint/settings" },
                        { from: "/docs/addon_unreal_admin", to: "/docs/reference/addons/unreal/settings" },
                        { from: "/docs/addon_kitsu_admin", to: "/docs/reference/addons/kitsu/settings" },
                        { from: "/docs/addon_jira_admin", to: "/docs/reference/addons/jira" },
                        { from: "/docs/addon_clockify_admin", to: "/docs/reference/addons/clockify" },
                        { from: "/docs/addon_traypublisher_admin", to: "/docs/reference/addons/traypublisher/settings" },
                        { from: "/docs/addon_wrap_admin", to: "/docs/reference/addons/wrap/settings" },
                        { from: "/docs/addon_syncsketch_admin", to: "/docs/reference/addons/syncsketch" },
                        { from: "/docs/addon_flow_admin", to: "/docs/reference/addons/flow-shotgrid" },
                        { from: "/docs/addon_flame_admin_intro", to: "/docs/reference/addons/flame" },
                        { from: "/docs/addon_flame_admin_get_started", to: "/docs/reference/addons/flame" },
                        { from: "/docs/addon_flame_admin_settings", to: "/docs/reference/addons/flame/settings" },
                        { from: "/docs/addon_usd_admin", to: "/docs/reference/addons/usd/settings" },
                        { from: "/docs/addon_version_control_admin_intro", to: "/docs/reference/addons/version-control" },
                        { from: "/docs/addon_version_control_admin_get_started", to: "/docs/reference/addons/perforce" },
                        { from: "/docs/addon_version_control_admin_settings", to: "/docs/reference/addons/perforce/settings" },
                        { from: "/docs/addon_cinema4d_admin", to: "/docs/reference/addons/cinema4d" },
                        { from: "/docs/addon_zbrush_admin", to: "/docs/reference/addons/zbrush" },
                        { from: "/docs/addon_mochapro_admin", to: "/docs/reference/addons/mocha-pro/settings" },
                        { from: "/docs/addon_silhouette_admin", to: "/docs/reference/addons/silhouette/settings" },
                        { from: "/docs/addon_speedtree_admin", to: "/docs/reference/addons/speedtree" },
                        { from: "/docs/admin_launcher_distribute", to: "/docs/reference/ayon/workstation-setup" },
                        { from: "/docs/admin_launcher_run", to: "/docs/reference/pipeline/launcher-command-line" },
                        { from: "/docs/category/usd", to: "/docs/reference/pipeline/openusd" },
                        { from: "/docs/addon_usd_artist_contribution_workflow", to: "/docs/reference/pipeline/openusd" },
                        { from: "/docs/addon_usd_artist_faq", to: "/docs/reference/pipeline/openusd" },
                        { from: "/docs/addon_usd_artist_get_started", to: "/docs/reference/pipeline/openusd" },
                        { from: "/docs/addon_usd_artist_houdini_workflow", to: "/docs/reference/pipeline/openusd" },
                        { from: "/docs/addon_usd_artist_maya_workflow", to: "/docs/reference/pipeline/openusd" },
                        { from: "/docs/addon_usd_artist_usd_intro", to: "/docs/reference/pipeline/openusd" },
                        { from: "/docs/addon_substancedesigner_admin", to: "/docs/reference/addons/substance-designer" },
                        { from: "/docs/admin_webserver_for_webpublisher", to: "/docs/reference/addons/web-publisher" },
                        // No Aquarium addon page; /features goes to ayon.app/integrations (src/pages/features.js)
                        { from: "/docs/addon_aquarium_developer", to: "/docs/reference/addons" },
                ],
            },
        ],
        [
            "ideal-image",
            /** @type {import('@docusaurus/plugin-ideal-image').PluginOptions} */
            ({
                quality: 70,
                max: 1030,
                min: 640,
                steps: 2,
                // Use false to debug, but it incurs huge perf costs
                disableInDev: true,
            }),
        ],
        "docusaurus-plugin-sass",
    ],
    scripts: [
        {
            src: "https://plausible.io/js/script.js",
            defer: true,
            "data-domain": "docs.ayon.dev",
        },
    ],
};

module.exports = config;
