/**
 * App menu: a 9-dot button at the right end of the navbar that opens a list of links to the
 * other AYON places (website, cloud, playground, help center, feedback, community and the
 * social accounts), like the app menu of the AYON web app. It replaces the bar that sat above
 * the navbar. Plain links, so crawlers see them too.
 *
 * Navbar item type "custom-app-menu" (src/theme/NavbarItem/ComponentTypes.js).
 */
import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Discord, Github, XIcon } from "../Icons";
import styles from "./styles.module.css";

// groups, with a line between them, like the app menu of the web app
const GROUPS = [
    [
        { label: "AYON Home", href: "https://ayon.app/", icon: "language" },
        { label: "Ynput Cloud", href: "https://ynput.cloud/", icon: "cloud" },
        { label: "Try AYON", href: "https://playground.ayon.app/", icon: "play_circle" },
    ],
    [
        { label: "Help center", href: "https://help.ayon.app/", icon: "help" },
        { label: "Feedback", href: "https://feedback.ayon.app/", icon: "lightbulb" },
    ],
    [
        { label: "Community", href: "https://community.ynput.io/", icon: "forum" },
        { label: "Discord", href: "https://discord.gg/ynput", Svg: Discord },
        { label: "GitHub", href: "https://github.com/ynput", Svg: Github },
        { label: "X", href: "https://x.com/ynput_io", Svg: XIcon },
    ],
];

function Icon({ icon, Svg }) {
    if (Svg) return <Svg className={styles.svg} />;
    return (
        <span className="material-symbols-outlined" aria-hidden="true">
            {icon}
        </span>
    );
}

export default function AppMenu({ mobile }) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        const onPointerDown = (event) => {
            if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
        };
        const onKeyDown = (event) => {
            if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("mousedown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    // the button stays in the navbar at every width, so nothing in the mobile sidebar menu
    if (mobile) return null;

    return (
        <div ref={rootRef} className={styles.root}>
            <button
                type="button"
                className={clsx("clean-btn", styles.toggle)}
                aria-haspopup="true"
                aria-expanded={open}
                aria-label="AYON apps and links"
                title="AYON apps and links"
                onClick={() => setOpen((value) => !value)}
            >
                <span className="material-symbols-outlined" aria-hidden="true">
                    apps
                </span>
            </button>
            {/* always rendered, hidden when closed, so the links stay in the page */}
            <nav className={clsx(styles.menu, open && styles.open)} aria-label="AYON apps and links">
                {GROUPS.map((links, index) => (
                    <React.Fragment key={index}>
                        {index > 0 && <hr className={styles.divider} />}
                        {links.map(({ label, href, icon, Svg }) => (
                            <a
                                key={href}
                                className={styles.item}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={open ? 0 : -1}
                                onClick={() => setOpen(false)}
                            >
                                <Icon icon={icon} Svg={Svg} />
                                {label}
                            </a>
                        ))}
                    </React.Fragment>
                ))}
            </nav>
        </div>
    );
}
