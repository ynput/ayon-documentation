import React from "react";
import Footer from "@theme-original/DocItem/Footer";
import PageRating from "@site/src/components/PageRating";

// Wraps the doc footer to add the page rating under every doc page.
export default function FooterWrapper(props) {
    return (
        <>
            <PageRating />
            <Footer {...props} />
        </>
    );
}
