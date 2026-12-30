import React from "react";
import DocBreadcrumbs from "@theme-original/DocBreadcrumbs";
import AddonDocs from "@site/src/components/AddonDocs";

// Wraps the breadcrumbs to add, between them and the title, the bar that switches between
// the docs of an addon. On other pages it draws nothing.
export default function DocBreadcrumbsWrapper(props) {
    return (
        <>
            <DocBreadcrumbs {...props} />
            <AddonDocs />
        </>
    );
}
