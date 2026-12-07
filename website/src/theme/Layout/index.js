import React from "react";
import Layout from "@theme-original/Layout";
import NavRail from "@site/src/components/NavRail";

// Prototype: the left rail of the docs sites, on every page.
export default function LayoutWrapper(props) {
    return (
        <>
            <NavRail />
            <Layout {...props} />
        </>
    );
}
