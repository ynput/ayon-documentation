import React, { createContext, useContext } from "react";
import styles from "./styles.module.css";

/**
 * Addon settings, one entry per setting. Readable as plain text in the source and in the built
 * page: the name, the default and the description are ordinary text in a definition list, so
 * search engines, AI tools and screen readers get the same content as a person.
 *
 *   <SettingLocation uri="ayon+settings://planner/event_access" scope="studio" />
 *
 *   <Settings>
 *   <Setting name="Studio event access" default="No rules">
 *
 *   Access to events without a project.
 *
 *   </Setting>
 *   </Settings>
 *
 * SettingLocation  the settings URI (pasted in the URI bar of the web app, it opens the setting)
 *   uri     ayon+settings:// URI. Without "studio" in the scope it ends with the query that
 *           opens it: ?project=<project_name> for "project", and
 *           ?project=<project_name>&site=<site_id> when the scope has "site".
 *           None for "studio-site": the site settings have no URI, the location reads
 *           Settings > Site settings.
 *   scope   where the settings are set, as scope words: "studio project" (studio settings with
 *           project overrides), "studio" (studio only), "project", "site" (overridden per machine
 *           in a project) and "studio-site" (the addon's site settings: per machine, for all
 *           projects, on the Site settings page). Shown as chips.
 *
 * Settings         a group of Setting entries (a <dl>). Settings can be nested inside a Setting
 *                  for the fields of a list item; they are indented with a guide line.
 *   prefix  optional start of the anchors of its settings, such as "baking-stream", to keep them
 *           unique when two groups on a page have settings with the same name
 *
 * Setting          one setting
 *   name      label as shown in the settings editor
 *   default   default value as text; omit when the setting has none worth naming
 *   id        anchor; defaults to the parent anchors plus the name, such as
 *             "baking-stream-reformat-nodes"
 *   scope     only when this setting's scope differs from its section, such as "studio" for a
 *             studio-only setting in a section with project overrides; shown as chips
 *   children  any Markdown (leave blank lines around it): text, lists, tables, admonitions
 */

const ParentId = createContext("");

/** The settings scopes of AYON, in their order, with what each means. */
const SCOPES = {
    studio: ["Studio", "Set in the studio settings"],
    project: ["Project", "Can be overridden per project"],
    site: ["Site", "Can be overridden per machine, per project (project settings, with a site chosen)"],
    "studio-site": ["Studio site", "Set per machine for all projects, on the Site settings page"],
};

/** Scope words ("studio project") as a list, or null for free text. */
function parseScope(scope) {
    const words = String(scope || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    return words.length && words.every((w) => w in SCOPES)
        ? Object.keys(SCOPES).filter((k) => words.includes(k))
        : null;
}

function ScopeChips({ scopes }) {
    return (
        <span className={styles.scopes}>
            {scopes.map((k) => (
                <span key={k} className={`${styles.chip} ${styles[k.replace("-", "_")]}`} title={SCOPES[k][1]}>
                    {SCOPES[k][0]}
                </span>
            ))}
        </span>
    );
}

const slug = (text) =>
    String(text)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

export function SettingLocation({ uri, scope }) {
    const scopes = parseScope(scope);
    return (
        <p className={styles.location}>
            <span className={styles.label}>Location:</span>{" "}
            {uri ? <code>{uri}</code> : <strong>Settings &gt; Site settings</strong>}
            {scopes ? (
                <>
                    {" · "}
                    <span className={styles.label}>Scope:</span> <ScopeChips scopes={scopes} />
                </>
            ) : null}
        </p>
    );
}

export function Settings({ children, prefix }) {
    const list = <dl className={styles.settings}>{children}</dl>;
    return prefix ? <ParentId.Provider value={slug(prefix)}>{list}</ParentId.Provider> : list;
}

export function Setting({ name, default: defaultValue, id, scope, children }) {
    const parent = useContext(ParentId);
    const scopes = parseScope(scope);
    const anchor = id || [parent, slug(name)].filter(Boolean).join("-");
    return (
        <ParentId.Provider value={anchor}>
            <div className={styles.setting}>
                <dt id={anchor} className={styles.term}>
                    <a href={`#${anchor}`} className={styles.name}>
                        {name}
                    </a>
                    {scopes ? <ScopeChips scopes={scopes} /> : null}
                    {defaultValue !== undefined ? (
                        <span className={styles.default}>
                            Default: <code>{defaultValue}</code>
                        </span>
                    ) : null}
                </dt>
                <dd className={styles.description}>{children}</dd>
            </div>
        </ParentId.Provider>
    );
}

export default Setting;
