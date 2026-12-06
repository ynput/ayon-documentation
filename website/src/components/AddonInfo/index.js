import React from "react";
import { useDoc } from "@docusaurus/theme-common/internal";
import styles from "./styles.module.css";
import apiDocs from "@site/src/data/addon-api-docs.json";

/**
 * Version and license badges of an addon page, like the AYON Market shows them.
 * Reads the page's front matter, so a page only needs to write <AddonInfo />
 * under its title:
 *
 *   addon: blender              name of the addon in the Market
 *   addon_repo: ayon-blender    GitHub repository (github.com/ynput/<repo>)
 *   addon_version: 1.1.11       addon version this page was written and checked for
 *   addon_flags: []             flags the Market shows: licensed, studio-only,
 *                               power-feature, beta, cloud-only; unreleased
 *                               shows no license unless licensed or studio-only is set;
 *                               power-feature gets no chip of its own: the Pro chip already says it;
 *                               licensed without power-feature adds "Paid on Pro"
 *   verified: 2026-10-15        date the page was last checked against the code
 *   addon_surfaces: [frontend, pipeline, services, server, settings]
 *                               what the addon adds, one chip per part; each chip
 *                               links to the page section of the same name
 *   addon_requires: {server: ">=1.1.2", core: ">=1.9.9"}
 *                               copied as is from package.py: ayon_server_version
 *                               (server), ayon_launcher_version (launcher) and
 *                               ayon_required_addons
 *   addon_compatible: {deadline: ">=0.7.0"}
 *                               ayon_compatible_addons from package.py
 *
 * Comparing addon_version with the latest release tells how far a page is
 * behind (see scripts/addon_docs_status.py).
 */
export function licenseChips(flags = []) {
    const chips = [];
    // An unreleased addon has no license yet, unless the page states one.
    if (flags.includes("unreleased") && !flags.includes("licensed") && !flags.includes("studio-only")) {
        return chips;
    }
    if (flags.includes("studio-only")) {
        chips.push("Studio");
    } else if (flags.includes("licensed")) {
        // Without power-feature a licensed addon is a paid add-on on Pro, included in Studio.
        chips.push("Pro", "Studio");
        if (!flags.includes("power-feature")) {
            chips.push("Paid on Pro");
        }
    } else {
        chips.push("Free");
    }
    return chips;
}

// Front matter dates (2026-10-15) are parsed to Date objects by the loader.
function formatDate(value) {
    return value instanceof Date
        ? value.toISOString().slice(0, 10)
        : String(value).slice(0, 10);
}

const EXTRA = {
    alpha: "Alpha",
    beta: "Beta",
    "cloud-only": "Cloud only",
    unreleased: "Unreleased",
};

const TYPES = {
    pipeline: {
        chips: ["pipeline"],
        hint: "Pipeline part on workstations. The server part holds the settings.",
    },
    "pipeline-server": {
        chips: ["pipeline", "server"],
        hint: "Pipeline part on workstations, plus services, pages or API endpoints on the server.",
    },
    server: {
        chips: ["server"],
        hint: "Runs on the AYON server only.",
    },
};

// The parts an addon can add, in the order of the page sections.
const SURFACES = {
    frontend: "Frontend",
    pipeline: "Pipeline",
    services: "Services",
    server: "Server",
    settings: "Settings",
};

const NAMES = {
    server: "AYON server",
    launcher: "AYON launcher",
    core: "Core",
    applications: "Applications",
    ayon_third_party: "Third party",
    ayon_ocio: "OCIO",
    openrv: "Open RV",
    traypublisher: "Tray Publisher",
};

// Package names to labels: a known name, else "review_desktop" -> "Review desktop".
function addonName(name) {
    if (NAMES[name]) return NAMES[name];
    const text = name.replace(/^ayon_/, "").replace(/_/g, " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
}

// ">=1.1.2" -> "1.1.2+", ">0.3.2" -> "0.3.3+", ">=1.14.0,<2.0.0" -> "1.14.0+, below 2.0.0", "==1.0.0" -> "1.0.0".
export function formatSpec(spec) {
    return String(spec)
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
            const m = part.match(/^(>=|<=|==|>|<|~=)?\s*(.+)$/);
            const [, op, ver] = m;
            if (op === ">=") return `${ver}+`;
            if (op === "<") return `below ${ver}`;
            if (op === "<=") return `up to ${ver}`;
            // ">0.3.2" is the next patch release and newer: "0.3.3+".
            if (op === ">") {
                const v = ver.match(/^(\d+)\.(\d+)\.(\d+)$/);
                return v ? `${v[1]}.${v[2]}.${Number(v[3]) + 1}+` : `above ${ver}`;
            }
            return ver;
        })
        .join(", ");
}

function requirementChips(map, cls) {
    return Object.entries(map).map(([name, spec]) => (
        <span key={name} className={`${styles.chip} ${cls}`}>
            {addonName(name)} {formatSpec(spec)}
        </span>
    ));
}

/** Chips of what an addon adds (addon_surfaces), or of its type (addon_scope) on older pages.
 *  On an addon page each surface chip links to its section; elsewhere (`linked` false) it is a label. */
function surfaceChips(surfaces, scope, linked) {
    if (surfaces && surfaces.length) {
        return Object.keys(SURFACES)
            .filter((key) => surfaces.includes(key))
            .map((key) =>
                linked ? (
                    <a key={key} href={`#${key}`} data-chip={SURFACES[key]} className={`${styles.chip} ${styles.surface}`}>
                        {SURFACES[key]}
                    </a>
                ) : (
                    <span key={key} data-chip={SURFACES[key]} className={`${styles.chip} ${styles.surface}`}>
                        {SURFACES[key]}
                    </span>
                )
            );
    }
    return scope
        ? TYPES[scope].chips.map((c) => {
              const text = c === "server" ? "Server" : "Pipeline";
              return (
                  <span key={c} data-chip={text} className={`${styles.chip} ${styles[c]}`}>
                      {text}
                  </span>
              );
          })
        : [];
}

/** License chips (Free, Pro, Studio), then the status chips: archived and the extra flags. */
function statusChips(flags, archived, license = true) {
    const chip = (key, text, cls) => (
        <span key={key} data-chip={text} className={`${styles.chip} ${cls}`}>
            {text}
        </span>
    );
    return [
        ...(license ? licenseChips(flags) : []).map((c) => chip(c, c, styles[c.toLowerCase().replace(/\s+/g, "-")])),
        ...(archived ? [chip("archived", "Archived", styles.archived)] : []),
        ...flags.filter((f) => EXTRA[f]).map((f) => chip(f, EXTRA[f], styles.flag)),
    ];
}

const words = (value) => (Array.isArray(value) ? value : String(value || "").split(/[\s,]+/).filter(Boolean));

/**
 * The same chips as the box under an addon page title, for tables such as the addon catalogue:
 *
 *   <AddonChips adds="frontend server" />            what the addon adds
 *   <AddonChips scope="pipeline" />                  older pages without addon_surfaces
 *   <AddonChips flags="licensed alpha" archived />   license and status
 *   <AddonChips flags="alpha" license={false} />     a status chip alone, as in a legend
 *   <AddonChips flags="licensed" only="Paid on Pro" />   one chip of the set, by its text
 */
export function AddonChips({ adds, scope, flags, archived, license = true, only }) {
    let chips = adds !== undefined || scope ? surfaceChips(words(adds), scope, false) : statusChips(words(flags), !!archived, license);
    if (only) {
        chips = chips.filter((c) => c.props["data-chip"] === only);
    }
    return <span className={styles.chips}>{chips}</span>;
}

export default function AddonInfo() {
    const { frontMatter } = useDoc();
    const {
        addon_version: version,
        addon_repo: repo,
        addon_flags: flags = [],
        verified,
        addon_unverified: unverified,
        addon_scope: scope,
        addon_private: isPrivate,
        addon_archived: archived,
        addon_last_push: lastPush,
        addon_surfaces: surfaces,
        addon_requires: requires,
        addon_compatible: compatible,
    } = frontMatter;
    if (!version) {
        return null;
    }
    // A reference elsewhere (`other`) is shown even for a private repository, because it
    // is a public site; the standard location only for public repositories.
    const apiDocsUrl =
        (apiDocs.other || {})[repo] ||
        (repo && !isPrivate && apiDocs.repos.includes(repo)
            ? `https://docs.ayon.dev/${repo}/latest/`
            : null);
    // package.py marks an incompatible addon with "<0.0.0": no version matches it.
    const worksWith = {};
    const conflicts = {};
    Object.entries(compatible || {}).forEach(([name, spec]) => {
        (/^\s*<\s*0\.0\.0\s*$/.test(String(spec)) ? conflicts : worksWith)[name] = spec;
    });
    return (
        <dl className={styles.info} data-archived={archived ? "true" : undefined}>
            <div>
                <dt>Documented version</dt>
                <dd>v{version}</dd>
            </div>
            {surfaces || scope ? (
                <div>
                    <dt>{surfaces ? "Adds" : "Type"}</dt>
                    <dd>{surfaceChips(surfaces, scope, true)}</dd>
                </div>
            ) : null}
            <div>
                <dt>License</dt>
                <dd>{statusChips(flags, archived)}</dd>
            </div>
            {requires && Object.keys(requires).length ? (
                <div>
                    <dt>Requires</dt>
                    <dd>{requirementChips(requires, styles.requirement)}</dd>
                </div>
            ) : null}
            {Object.keys(worksWith).length ? (
                <div>
                    <dt>Works with</dt>
                    <dd>{requirementChips(worksWith, styles.requirement)}</dd>
                </div>
            ) : null}
            {Object.keys(conflicts).length ? (
                <div>
                    <dt>Not compatible with</dt>
                    <dd>
                        {Object.keys(conflicts).map((name) => (
                            <span key={name} className={`${styles.chip} ${styles.flag}`}>
                                {addonName(name)}
                            </span>
                        ))}
                    </dd>
                </div>
            ) : null}
            {repo && repo !== "-" && !unverified && !isPrivate ? (
                <div>
                    <dt>Source</dt>
                    <dd>
                        <a href={`https://github.com/ynput/${repo}`} target="_blank" rel="noopener noreferrer">ynput/{repo}</a>
                    </dd>
                </div>
            ) : null}
            {archived ? (
                <div className={styles.grow}>
                    <dt>Status</dt>
                    <dd className={styles.note}>
                        Development of this addon has stopped: its repository is
                        archived{lastPush ? ` (last change ${formatDate(lastPush)})` : ""}.
                        It is still listed in the AYON Market.
                    </dd>
                </div>
            ) : null}
            {verified ? (
                <div>
                    <dt>Checked</dt>
                    <dd>{formatDate(verified)}</dd>
                </div>
            ) : null}
            {apiDocsUrl ? (
                <div className={styles.row}>
                    <dt>API docs</dt>
                    <dd>
                        <a href={apiDocsUrl} target="_blank" rel="noopener noreferrer">
                            {apiDocsUrl.replace(/^https:\/\//, "").replace(/\/$/, "")}
                        </a>
                    </dd>
                </div>
            ) : null}
            {scope && !surfaces ? (
                <div className={styles.grow}>
                    <dt>Note</dt>
                    <dd className={styles.hint}>{TYPES[scope].hint}</dd>
                </div>
            ) : null}
        </dl>
    );
}
