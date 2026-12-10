import React from "react";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Embed from "@site/src/components/Embed";
import styles from "./styles.module.css";

/**
 * Prototype: an API reference that is a site of its own (mkdocs, Storybook), shown live in the
 * page panel under the API tabs, like the Try it sections. `path` is relative to the docs sites
 * (docs.ayon.dev), `url` a full address.
 */
export default function ApiSitePage({ title, description, path, url }) {
    const { siteConfig } = useDocusaurusContext();
    const src = url || `${siteConfig.customFields.apiSitesUrl}${path}`;
    return (
        <Layout title={title} description={description} noFooter>
            <main className={styles.apiSite}>
                <Embed src={src} title={title} height="100%" />
            </main>
        </Layout>
    );
}
