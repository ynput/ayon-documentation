import { iconHtml } from "@site/src/components/Icon";

// An <Icon name="..." /> in a heading reaches the table of contents as raw text.
const ICON = /<icon\s+name=["']([^"']+)["'][^>]*?\/?>/gi;

/** The heading text of a table of contents entry, with its icons drawn. */
export function tocValue(value) {
    return value.replace(ICON, (_, name) => iconHtml(name)).replace(/<\/icon>/gi, "");
}

/**
 * The table of contents lists only the headings below the title, so the title and
 * the text before the first heading have no entry. This puts the page title first,
 * linked to the top of the page (`#`), and draws the icons of the headings.
 */
export default function tocWithTitle(toc, title, level = 2) {
    const entries = toc.map((t) => ({ ...t, value: tocValue(t.value) }));
    if (!entries.length || !title) {
        return entries;
    }
    return [{ value: title, id: "", level }, ...entries];
}
