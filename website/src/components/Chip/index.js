import React from "react";
import styles from "./styles.module.css";

/**
 * A neutral chip, for a short label in a table cell, such as the group of a row:
 *
 *   | <Chip label="Core widgets" /> | `buttons.py` | ... |
 *
 * It carries data-chip, so <TableFilter /> filters the column by its label and shows
 * the chips themselves in the filter menu. Addon chips (what an addon adds, its
 * license) are <AddonChips />.
 */
export default function Chip({ label }) {
    return (
        <span data-chip={label} className={styles.chip}>
            {label}
        </span>
    );
}
