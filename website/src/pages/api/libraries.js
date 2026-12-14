import React from "react";
import Layout from "@theme/Layout";
import { Cards, Card } from "@site/src/components/Cards";
import data from "@site/src/data/library-api-docs.json";
import styles from "./addons.module.css";

/**
 * Prototype: the Libraries tab of the API rail item: the libraries maintained by Ynput that
 * addons use, each with its own API docs (src/data/library-api-docs.json, also listed in
 * llms.txt), as the same cards as on the doc pages, with a Material Symbol icon. A card opens
 * the library's API site.
 */

const libraries = [...data.libraries].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

export default function Libraries() {
    return (
        <Layout title="Libraries" description="The libraries maintained by Ynput that addons use, each with its own API docs.">
            <main className={styles.page}>
                <h1>Libraries</h1>
                <p className={styles.intro}>Libraries maintained by Ynput that addons use, each with its own API docs.</p>
                <div className={styles.libraries}>
                    <Cards variant="compact">
                        {libraries.map((lib) => {
                            // the card is a link itself, so the addons that use the library are plain text
                            const usedBy = (lib.used_by || []).map((u) => u.label).join(", ");
                            return (
                                <Card key={lib.repo} icon={lib.icon || "library_books"} title={lib.name} href={lib.url}>
                                    {lib.description}
                                    {usedBy && ` Used by ${usedBy}.`}
                                </Card>
                            );
                        })}
                    </Cards>
                </div>
            </main>
        </Layout>
    );
}
