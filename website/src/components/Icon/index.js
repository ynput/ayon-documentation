/**
 * An icon from the registry (./icons.js), sized to the text around it, so it works in
 * page titles, headings, tables and text:
 *
 *   ## <Icon name="power-pack" /> Power features
 *
 * In a heading the icon comes first; the anchor is made from the text after it
 * (src/remark/headingIcon.js), so it is the same as without the icon.
 * The table of contents shows the icon too (see iconHtml, used by
 * src/theme/DocItem/TOC/tocWithTitle.js).
 */
import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import icons from "./icons";
import styles from "./styles.module.css";

/** The global classes (src/css/custom.css) of an image icon on a theme. */
function themeClasses(icon, theme) {
    return (
        (theme ? ` icon-only-${theme}` : "") +
        (icon.invert ? ` icon-invert-${icon.invert}` : "") +
        (icon.outline ? ` icon-outline-${icon.outline}` : "")
    );
}

export default function Icon({ name, label }) {
    const icon = icons[name];
    const base = useBaseUrl("/img/icons/");
    if (!icon) {
        return <span className={styles.missing} title={`Unknown icon: ${name}`}>?</span>;
    }
    const img = (src, theme) => (
        <img
            className={styles.icon + themeClasses(icon, theme)}
            src={base + src}
            alt={theme === "dark" ? "" : label || ""}
            {...(label && theme !== "dark" ? {} : { "aria-hidden": true })}
        />
    );
    if (icon.dark) {
        return (
            <>
                {img(icon.src, "light")}
                {img(icon.dark, "dark")}
            </>
        );
    }
    return img(icon.src);
}

/** The icon as an HTML string, for the table of contents, which renders headings as HTML. */
export function iconHtml(name, baseUrl = "/") {
    const icon = icons[name];
    if (!icon) {
        return "";
    }
    const img = (src, theme) =>
        `<img class="toc-icon${themeClasses(icon, theme)}" src="${baseUrl}img/icons/${src}" alt="" aria-hidden="true">`;
    return icon.dark ? img(icon.src, "light") + img(icon.dark, "dark") : img(icon.src);
}
