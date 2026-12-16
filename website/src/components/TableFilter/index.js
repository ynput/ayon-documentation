import React, { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

/**
 * Adds a search box and column filters to the Markdown tables inside it.
 *
 *   <TableFilter columns={["Type", "License"]}>
 *
 *   | Addon | Type | License |
 *   |---|---|---|
 *   | ... |
 *
 *   </TableFilter>
 *
 * The tables are plain Markdown tables, so the page HTML always contains every row
 * (crawlers and readers without JavaScript see them). The filter only hides rows in
 * the browser. `columns` limits the filters to columns with those header names;
 * without it every column with a few distinct values gets a filter. A cell with chips
 * (elements with a data-chip attribute, such as <AddonChips />) has one value per chip,
 * so the filter "pipeline" matches a cell with the chips pipeline and server, and the filter menu
 * shows the chips themselves. Each filter takes several values: a row matches when its
 * cell has any of them, and it has to match every filter.
 *
 * Cards work the same way instead of tables: an element with data-filter-row is a row,
 * and its descendants with data-filter-col="<name>" are its cells (see <AddonCard />).
 *
 * With `combine="<label>"` the filters share one dropdown: its menu has one row of values
 * per column, a row matches when it has any chosen value of a column, and it has to
 * match every column with a chosen value.
 */

const ROWS = "table tbody tr, [data-filter-row]";

/** The cell of a row for a filter: the column of a table row, or the named cell of a card. */
function cellOf(row, f) {
    return row.matches("tr") ? row.children[f.index] : row.querySelector(`[data-filter-col="${f.name}"]`);
}

/** The values of a cell: its chips, or else its text. */
function cellValues(cell) {
    const chips = [...cell.querySelectorAll("[data-chip]")].map((el) => el.dataset.chip);
    return chips.length ? chips : [cell.textContent.trim()];
}

/** A value of a filter: the chip copied from the table, or its text. */
function Value({ filter, value, label }) {
    const html = filter.chips[value];
    return html ? <span className={styles.chipValue} dangerouslySetInnerHTML={{ __html: html }} /> : <span>{label}</span>;
}

/** Open state of a dropdown that closes on a click outside it or on Escape. */
function useDropdown() {
    const [open, setOpen] = useState(false);
    const box = useRef(null);
    useEffect(() => {
        if (!open) {
            return undefined;
        }
        const close = (e) => {
            if (!box.current.contains(e.target)) {
                setOpen(false);
            }
        };
        const escape = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", close);
        document.addEventListener("keydown", escape);
        return () => {
            document.removeEventListener("mousedown", close);
            document.removeEventListener("keydown", escape);
        };
    }, [open]);
    return [open, setOpen, box];
}

/** A dropdown with several values, like the multi-select of the AYON settings: the chosen
 *  values show in the button, and in the list with a cross that removes them again. */
function MultiSelect({ filter, label, selected, onChange, optionLabels }) {
    const [open, setOpen, box] = useDropdown();
    const toggle = (o) => onChange(selected.includes(o) ? selected.filter((v) => v !== o) : [...selected, o]);
    const all = selected.length === filter.options.length;
    return (
        <div className={styles.field} ref={box}>
            <span>{label}</span>
            <button
                type="button"
                className={styles.select}
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                <span className={styles.selected}>
                    {selected.length
                        ? filter.options
                              .filter((o) => selected.includes(o))
                              .map((o) => <Value key={o} filter={filter} value={o} label={optionLabels[o] || o} />)
                        : "All"}
                </span>
                <span className={`${styles.caret} ${open ? styles.caretOpen : ""}`} aria-hidden="true" />
            </button>
            {open && (
                <ul className={styles.menu} role="listbox" aria-multiselectable="true" aria-label={label}>
                    <li
                        role="option"
                        aria-selected={all}
                        className={styles.option}
                        onClick={() => onChange(all ? [] : [...filter.options])}
                    >
                        {all ? "Clear all" : "Select all"}
                    </li>
                    {filter.options.map((o) => {
                        const on = selected.includes(o);
                        return (
                            <li
                                key={o}
                                role="option"
                                aria-selected={on}
                                className={`${styles.option} ${on ? styles.on : ""}`}
                                onClick={() => toggle(o)}
                            >
                                <Value filter={filter} value={o} label={optionLabels[o] || o} />
                                {on && <span className={styles.remove} aria-hidden="true">{"\u2715"}</span>}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

/** One dropdown for all filters: the menu has a row of values per filter, and the button
 *  shows the chosen values of every filter. */
function CombinedSelect({ filters, label, labels, values, onChange, optionLabels }) {
    const [open, setOpen, box] = useDropdown();
    const chosen = filters.flatMap((f) => (values[f.name] || []).map((o) => [f, o]));
    const toggle = (f, o) => {
        const selected = values[f.name] || [];
        onChange(f.name, selected.includes(o) ? selected.filter((v) => v !== o) : [...selected, o]);
    };
    return (
        <div className={styles.field} ref={box}>
            <span>{label}</span>
            <button
                type="button"
                className={styles.select}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                <span className={styles.selected}>
                    {chosen.length
                        ? chosen.map(([f, o]) => (
                              <Value key={`${f.name}:${o}`} filter={f} value={o} label={optionLabels[o] || o} />
                          ))
                        : "All"}
                </span>
                <span className={`${styles.caret} ${open ? styles.caretOpen : ""}`} aria-hidden="true" />
            </button>
            {open && (
                <div className={`${styles.menu} ${styles.groups}`}>
                    {filters.map((f) => {
                        const selected = values[f.name] || [];
                        const name = labels[f.name] || f.name;
                        return (
                            <div key={f.name} className={styles.group}>
                                <span className={styles.groupName}>{name}</span>
                                <ul role="listbox" aria-multiselectable="true" aria-label={name} className={styles.groupValues}>
                                    {f.options.map((o) => {
                                        const on = selected.includes(o);
                                        return (
                                            <li
                                                key={o}
                                                role="option"
                                                aria-selected={on}
                                                className={`${styles.pill} ${on ? styles.on : ""}`}
                                                onClick={() => toggle(f, o)}
                                            >
                                                <Value filter={f} value={o} label={optionLabels[o] || o} />
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default function TableFilter({
    children,
    columns,
    placeholder = "Search the tables",
    labels = {},
    optionLabels = {},
    noun = "rows",
    combine,
}) {
    const root = useRef(null);
    const [filters, setFilters] = useState([]);
    const [query, setQuery] = useState("");
    const [values, setValues] = useState({});
    const [counts, setCounts] = useState({ shown: 0, total: 0 });

    // Read the tables once after the first render: build one filter per suitable column.
    useEffect(() => {
        const tables = [...root.current.querySelectorAll("table")];
        const cards = [...root.current.querySelectorAll("[data-filter-row]")];
        if (!tables.length && !cards.length) {
            return;
        }
        const headers = tables.length
            ? [...tables[0].querySelectorAll("thead th")].map((th) => th.textContent.trim())
            : [...new Set(cards.flatMap((c) => [...c.querySelectorAll("[data-filter-col]")].map((el) => el.dataset.filterCol)))];
        const found = [];
        headers.forEach((name, index) => {
            if (columns && !columns.includes(name)) {
                return;
            }
            // rank: the earliest place of a value in a cell, so license chips come before status chips
            const rank = new Map();
            const chips = {};
            [...root.current.querySelectorAll(ROWS)].forEach((tr) => {
                    const cell = cellOf(tr, { name, index });
                    if (cell) {
                        cellValues(cell).forEach((v, i) => rank.set(v, Math.min(i, rank.has(v) ? rank.get(v) : i)));
                        cell.querySelectorAll("[data-chip]").forEach((el) => {
                            chips[el.dataset.chip] = chips[el.dataset.chip] || el.outerHTML;
                        });
                    }
                });
            const list = [...rank.keys()].filter(Boolean).sort((a, b) => rank.get(a) - rank.get(b) || a.localeCompare(b));
            const short = list.every((v) => v.length < 40);
            if (list.length >= 2 && (columns || list.length <= 12) && short) {
                found.push({ name, index, options: list, chips });
            }
        });
        setFilters(found);
    }, [columns]);

    // Apply the search and the filters to the rows.
    useEffect(() => {
        if (!root.current) {
            return;
        }
        const needle = query.trim().toLowerCase();
        let shown = 0;
        let total = 0;
        root.current.querySelectorAll(ROWS).forEach((tr) => {
            total += 1;
            let ok = !needle || tr.textContent.toLowerCase().includes(needle);
            filters.forEach((f) => {
                const wanted = values[f.name] || [];
                if (ok && wanted.length) {
                    const cell = cellOf(tr, f);
                    ok = !!cell && cellValues(cell).some((v) => wanted.includes(v));
                }
            });
            tr.hidden = !ok;
            if (ok) {
                shown += 1;
            }
        });
        setCounts({ shown, total });

        // Hide tables without visible rows and the headings and paragraphs that only
        // introduce them; show everything again when no filter is active.
        const container = root.current;
        const blocks = [...container.children].filter((el) => !el.matches("[role=search]"));
        blocks.forEach((el) => {
            if (el.dataset.tfHidden) {
                el.style.display = "";
                delete el.dataset.tfHidden;
            }
        });
        if (needle || Object.values(values).some((v) => v.length)) {
            // display: none, because the theme sets a display value on tables that would
            // override the hidden attribute.
            const hide = (el) => {
                el.style.display = "none";
                el.dataset.tfHidden = "1";
            };
            const isTable = (el) => el.matches("table") || !!el.querySelector("table");
            const hasRows = (el) => !!el.querySelector("tbody tr:not([hidden])");
            blocks.forEach((el) => {
                if (isTable(el) && !hasRows(el)) {
                    hide(el);
                }
            });
            const level = (el) => (/^H[1-6]$/.test(el.tagName) ? Number(el.tagName[1]) : null);
            blocks.forEach((el, i) => {
                const lv = level(el);
                if (!lv) {
                    return;
                }
                const group = [];
                for (let j = i + 1; j < blocks.length; j++) {
                    const l2 = level(blocks[j]);
                    if (l2 && l2 <= lv) {
                        break;
                    }
                    group.push(blocks[j]);
                }
                const tables = group.filter(isTable);
                if (tables.length && tables.every((g) => g.dataset.tfHidden)) {
                    group.forEach(hide);
                    hide(el);
                }
            });
        }
    }, [query, values, filters]);

    const active = query || Object.values(values).some((v) => v.length);
    const clauses = [];
    if (query) {
        clauses.push(`that contain "${query}"`);
    }
    filters
        .filter((f) => (values[f.name] || []).length)
        .forEach((f) =>
            clauses.push(`where ${labels[f.name] || f.name} has ${values[f.name].map((v) => optionLabels[v] || v).join(" or ")}`)
        );
    const summaryText = `Showing the ${noun} ${clauses.join(" and ")}.`;

    return (
        <div ref={root}>
            {(
                <div className={styles.bar} role="search">
                    <input
                        type="search"
                        className={styles.search}
                        placeholder={placeholder}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        aria-label={placeholder}
                    />
                    {combine && filters.length > 0 && (
                        <CombinedSelect
                            filters={filters}
                            label={combine}
                            labels={labels}
                            values={values}
                            onChange={(name, list) => setValues({ ...values, [name]: list })}
                            optionLabels={optionLabels}
                        />
                    )}
                    {!combine && filters.map((f) => (
                        <MultiSelect
                            key={f.name}
                            filter={f}
                            label={labels[f.name] || f.name}
                            selected={values[f.name] || []}
                            onChange={(list) => setValues({ ...values, [f.name]: list })}
                            optionLabels={optionLabels}
                        />
                    ))}
                    {active && (
                        <button
                            type="button"
                            className={styles.clear}
                            onClick={() => {
                                setQuery("");
                                setValues({});
                            }}
                        >
                            Clear
                        </button>
                    )}
                    <span className={styles.count} aria-live="polite">
                        {counts.total ? `${counts.shown} of ${counts.total} ${noun}` : ""}
                    </span>
                    {active && (
                        <div className={styles.summary} aria-live="polite">
                            {summaryText}
                        </div>
                    )}
                </div>
            )}
            {children}
        </div>
    );
}
