import React from "react";
import { Discord, Github, XIcon } from "@site/src/components/Icons";
import styles from "./styles.module.css";

/**
 * Prototype: the left side of the top bar on wide screens, in place of the separate Ynput bar,
 * as the AYON web app's top bar has its controls on the left and the brand in the centre. On
 * narrow screens the Ynput bar stays above the navbar instead. The links are the Ynput bar's
 * (src/components/YnputNavbar): keep them in sync.
 */
const LINKS = [
    ["Visit website", "https://ayon.app/"],
    ["Ynput Cloud", "https://ynput.cloud/"],
    ["Try AYON", "https://playground.ayon.app/"],
    ["Feedback", "https://feedback.ayon.app/"],
    ["Community", "https://community.ynput.io/"],
];

const ICONS = [
    ["X", "https://x.com/ynput_io", XIcon],
    ["GitHub", "https://github.com/ynput", Github],
    ["Discord", "https://discord.gg/ynput", Discord],
];

export default function TopBarLinks() {
    return (
        <div className={styles.topBar}>
            <a href="https://ayon.app/" target="_blank" rel="noopener noreferrer" className={styles.ynput}>
                <img src="/img/ynput_logo_small_W.svg" alt="Ynput" className={styles.ynputLogo} id="brand-logo-topbar" />
            </a>
            {LINKS.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={styles.topLink}>
                    {label}
                </a>
            ))}
            {ICONS.map(([label, href, Svg]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.topIcon}>
                    <Svg />
                </a>
            ))}
        </div>
    );
}
