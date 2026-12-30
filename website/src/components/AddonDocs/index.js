import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import data from "@site/src/data/addon-guides.json";
import styles from "./styles.module.css";

/** The docs an addon can have, by what the reader wants to do. */
export const KINDS = {
    use: { label: "Use it", icon: "play_arrow" },
    manage: { label: "Manage it", icon: "view_timeline" },
    setup: { label: "Set it up", icon: "settings" },
    reference: { label: "Reference", icon: "menu_book" },
};

/** The docs of an addon, by its folder in docs/reference/addons/: its guides, then its reference. */
export function addonDocs(addon) {
    const entry = data.addons[addon];
    return entry ? [...entry.guides, { kind: "reference", audience: "Every option", url: `/docs/reference/addons/${addon}` }] : [];
}

function currentPage(pathname) {
    const reference = pathname.match(/^\/docs\/reference\/addons\/([^/]+)/);
    return reference ? { addon: reference[1], kind: "reference" } : data.pages[pathname.replace(/\/$/, "")];
}

/**
 * The bar above the title of every page about an addon, guides and reference alike, to
 * switch between its docs. The API docs are a site of their own, with the
 * same bar (ynput/ops-repo-automation, mkdocs/); after a line comes the repository. Drawn with the breadcrumbs
 * (src/theme/DocBreadcrumbs), so pages don't write it. Which guides belong to which addon:
 * scripts/build_addon_guides.py.
 */
export default function AddonDocs() {
    const page = currentPage(useLocation().pathname);
    const docs = page ? addonDocs(page.addon) : [];
    const { repo, api } = docs.length ? data.addons[page.addon] : {};
    // nothing to switch to: only the reference, and a private repository
    if (docs.length < 2 && !repo && !api) {
        return null;
    }
    return (
        <nav className={styles.bar} aria-label="Docs of this addon">
            {docs.map(({ kind, url }) => (
                <Link key={kind} to={url} className={clsx(styles.item, kind === page.kind && styles.current)} aria-current={kind === page.kind ? "true" : undefined}>
                    <span className="material-symbols-outlined" aria-hidden="true">{KINDS[kind].icon}</span>
                    {KINDS[kind].label}
                </Link>
            ))}
            {api && (
                // the API site has the same bar, so it opens in this tab
                <a href={api} className={styles.item}>
                    <span className="material-symbols-outlined" aria-hidden="true">api</span>
                    API docs
                </a>
            )}
            {repo && <span className={styles.divider} aria-hidden="true" />}
            {repo && (
                <a href={`https://github.com/ynput/${repo}`} target="_blank" rel="noopener noreferrer" className={styles.item}>
                    <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.github}>
                        <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                    </svg>
                    GitHub
                </a>
            )}
        </nav>
    );
}
