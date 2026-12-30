import React from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { useLocation } from "@docusaurus/router";
import styles from "./styles.module.css";

/**
 * A left sidebar like the one of the AYON web app's new navigation. Each item is a place; the
 * navbar shows only the tabs of the active place (navbar items carry `rail-tab rail-<place>`
 * classes, see docusaurus.config.js). The active place is set on <html data-rail="...">, so the
 * CSS hides the other tabs, also in the server-rendered page. The home page belongs to no place.
 */
const PLACES = [
    { id: "guides", label: "Guides", icon: "school", to: "/docs/guides" },
    { id: "reference", label: "Reference", icon: "book_2", to: "/docs/reference/ayon/how-ayon-works" },
    { id: "developer", label: "Developer", icon: "code", to: "/docs/developer" },
    { id: "api", label: "API", icon: "api", to: "/api/addons" },
];

export function railPlace(pathname) {
    if (pathname === "/") return "home";
    if (/^\/(api|graphql)(\/|$)/.test(pathname)) return "api";
    if (/^\/docs\/developer(\/|$)/.test(pathname)) return "developer";
    if (/^\/docs\/guides(\/|$)/.test(pathname)) return "guides";
    return "reference";
}

function Place({ id, label, icon, to, active }) {
    return (
        <Link
            to={useBaseUrl(to)}
            className={clsx(styles.item, active && styles.active)}
            aria-current={active ? "true" : undefined}
        >
            <span className={clsx("material-symbols-outlined", styles.icon)} aria-hidden="true">
                {icon}
            </span>
            <span className={styles.label}>{label}</span>
        </Link>
    );
}

/**
 * `drawer`: the same places as a row at the top of the navbar's menu on narrow screens, where
 * the sidebar is hidden (see theme/Navbar/MobileSidebar/Header).
 */
export default function NavRail({ drawer = false }) {
    const place = railPlace(useLocation().pathname);
    return (
        <>
            {!drawer && (
                <Head>
                    <html data-rail={place} />
                </Head>
            )}
            <nav className={drawer ? styles.drawerRow : styles.rail} aria-label="Sections">
                {PLACES.map((p) => (
                    <Place key={p.id} {...p} active={p.id === place} />
                ))}
            </nav>
        </>
    );
}
