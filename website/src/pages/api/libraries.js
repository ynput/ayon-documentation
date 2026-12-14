import React from "react";
import Layout from "@theme/Layout";
import data from "@site/src/data/library-api-docs.json";
import styles from "./addons.module.css";

/**
 * Prototype: the Libraries tab of the API rail item: the libraries maintained by Ynput that
 * addons use, each with its own API docs (src/data/library-api-docs.json, also listed in
 * llms.txt). The card is the addon card of the Addons tab (icon, name and repo), with the
 * description below them and a Material Symbol icon. A card opens the library's API site.
 */

const libraries = [...data.libraries].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

export default function Libraries() {
    return (
        <Layout title="Libraries" description="The libraries maintained by Ynput that addons use, each with its own API docs.">
            <main className={styles.page}>
                <h1>Libraries</h1>
                <p className={styles.intro}>Libraries maintained by Ynput that addons use, each with its own API docs.</p>
                <div className={`${styles.grid} ${styles.libraryGrid}`}>
                    {libraries.map((lib) => {
                        // the card is a link itself, so the addons that use the library are plain text
                        const usedBy = (lib.used_by || []).map((u) => u.label).join(", ");
                        return (
                            <a key={lib.repo} className={styles.card} href={lib.url}>
                                <span className={styles.libraryIcon}>
                                    <span className="material-symbols-outlined" aria-hidden="true">
                                        {lib.icon || "library_books"}
                                    </span>
                                </span>
                                <span className={styles.name}>{lib.name}</span>
                                <span className={styles.repo}>{lib.repo}</span>
                                <span className={styles.desc}>
                                    {lib.description}
                                    {usedBy && ` Used by ${usedBy}.`}
                                </span>
                            </a>
                        );
                    })}
                </div>
            </main>
        </Layout>
    );
}
