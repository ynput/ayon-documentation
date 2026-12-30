import React from "react";
import Head from "@docusaurus/Head";
import { useLocation } from "@docusaurus/router";
import Layout from "@theme-original/Layout";
import NavRail from "@site/src/components/NavRail";

// The API pages with a Markdown copy (src/plugins/llms/apiPages.js); doc pages: src/theme/DocItem/Footer.
const API_PAGE = /^\/api\/[^/]+$/;

// The left sidebar (Guides, Reference, Developer, API), on every page.
export default function LayoutWrapper(props) {
    const page = useLocation().pathname.replace(/\/$/, "");
    return (
        <>
            {API_PAGE.test(page) && (
                <Head>
                    <link rel="alternate" type="text/markdown" href={`${page}.md`} />
                </Head>
            )}
            <NavRail />
            <Layout {...props} />
        </>
    );
}
