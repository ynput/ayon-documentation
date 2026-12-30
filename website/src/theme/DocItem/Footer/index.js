import React from "react";
import Head from "@docusaurus/Head";
import Footer from "@theme-original/DocItem/Footer";
import { useDoc } from "@docusaurus/theme-common/internal";
import PageRating from "@site/src/components/PageRating";

// Wraps the doc footer to add the page rating under every doc page, and a link in the page's
// <head> to its Markdown copy for AI agents (written by src/plugins/llms at build time). The pages of
// the GraphQL reference use this footer too and have no copy.
export default function FooterWrapper(props) {
    const { permalink } = useDoc().metadata;
    return (
        <>
            {permalink.startsWith("/docs") && (
                <Head>
                    <link rel="alternate" type="text/markdown" href={`${permalink.replace(/\/$/, "")}.md`} />
                </Head>
            )}
            <PageRating />
            <Footer {...props} />
        </>
    );
}
