import React from "react";
import Layout from "@theme-original/Layout";
import NavRail from "@site/src/components/NavRail";

// The left sidebar (Guides, Reference, Developer, API), on every page.
export default function LayoutWrapper(props) {
    return (
        <>
            <NavRail />
            <Layout {...props} />
        </>
    );
}
