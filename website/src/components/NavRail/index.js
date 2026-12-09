import React from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { useLocation } from "@docusaurus/router";
import styles from "./styles.module.css";

/**
 * Prototype: a left rail like the sidebar of the AYON web app (ynput/ayon-frontend#2779), shared
 * with the mkdocs API sites. Each rail item is a place; the navbar then shows only the tabs of the
 * active place (navbar items carry `rail-tab rail-<group>` classes, see docusaurus.config.js).
 * The active place is set on <html data-rail="..."> so the CSS can hide the other tabs, also in
 * the server-rendered page.
 */
export function railGroup(pathname) {
    if (/^\/(api|graphql)(\/|$)/.test(pathname)) return "api";
    if (/^\/docs\/developer(\/|$)/.test(pathname)) return "dev";
    return "ayonpedia";
}

/**
 * `drawer`: the same places as a row at the top of the navbar's menu on narrow screens, where
 * the rail is hidden (see theme/Navbar/MobileSidebar/Header).
 */
export default function NavRail({ drawer = false }) {
    const { pathname } = useLocation();
    const group = railGroup(pathname);
    const items = [
        { id: "ayonpedia", label: "AYONpedia", icon: "book_2", to: useBaseUrl("/") },
        { id: "dev", label: "Dev Portal", icon: "code", to: useBaseUrl("/docs/developer") },
        { id: "api", label: "API", icon: "api", to: useBaseUrl("/api/addons") },
    ];

    return (
        <>
            {!drawer && (
                <Head>
                    <html data-rail={group} />
                </Head>
            )}
            <nav className={drawer ? styles.drawerRow : styles.rail} aria-label="Docs sites">
                {items.map((item) => {
                    const content = (
                        <>
                            <span className={clsx("material-symbols-outlined", styles.icon)} aria-hidden="true">
                                {item.icon}
                            </span>
                            <span className={styles.label}>{item.label}</span>
                        </>
                    );
                    const className = clsx(styles.item, item.id === group && styles.active);
                    return item.href ? (
                        <a key={item.id} href={item.href} className={className} title={item.label}>
                            {content}
                        </a>
                    ) : (
                        <Link
                            key={item.id}
                            to={item.to}
                            className={className}
                            title={item.label}
                            aria-current={item.id === group ? "page" : undefined}
                        >
                            {content}
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}
