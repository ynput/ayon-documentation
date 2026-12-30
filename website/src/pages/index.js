import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./styles.module.scss";
import SearchBar from "@theme/SearchBar";

const links = [
    {
        title: "Guides",
        bio: "How to do something in AYON, step by step: for artists, production and admins",
        to: "docs/guides",
        button: "All guides",
    },
    {
        title: "AYON",
        bio: "How AYON works, and how to deploy the server and set up workstations",
        to: "docs/reference/ayon/how-ayon-works",
        button: "How AYON works",
    },
    {
        title: "Web UI",
        bio: "Every page, button and setting of the web app, in the order of the app",
        to: "docs/reference/web-ui",
        button: "Overview",
    },
    {
        title: "Pipeline",
        bio: "How the pipeline works from launch to publish, and how to configure it",
        to: "docs/reference/pipeline",
        button: "Introduction",
    },
    {
        title: "Ynput Cloud",
        bio: "AYON subscriptions and servers hosted by Ynput",
        to: "docs/reference/ynput-cloud",
        button: "Ynput Cloud",
    },
    {
        title: "Addons",
        bio: "Every addon: what it adds to AYON, how to set it up, and its settings",
        to: "docs/reference/addons",
        button: "All addons",
    },
    {
        title: "Developer",
        bio: "API references and guides for building and extending AYON",
        to: "docs/developer",
        button: "Introduction",
    },
    {
        title: "API",
        bio: "The REST, GraphQL, Python and C++ APIs, and the API docs of the addons",
        to: "api/addons",
        button: "API references",
    },
];

const LinkModal = ({ link }) => {
    const { title, bio, to, button } = link;
    return (
        <div className={styles.link}>
            <header>
                <h3>{title}</h3>
            </header>
            <p>{bio}</p>
            <Link
                className={clsx(
                    "button button--secondary button--md",
                    "pagination-nav__link",
                    styles.button
                )}
                to={useBaseUrl(to)}
            >
                {button}
            </Link>
        </div>
    );
};

export default function Home() {
    const context = useDocusaurusContext();
    const { siteConfig = {} } = context;

    return (
        <Layout>
            <header className={clsx(styles.header)}>
                <div className={clsx(styles.hero)}>
                    <div className={styles.title}>
                        <img
                            src="img/AYON_blackG_dot.svg"
                            alt="AYON logo"
                            width="100"
                            height="100"
                            className={styles.logo}
                        />
                        <img
                            src="img/AYON_whiteG_dot.svg"
                            alt="AYON logo"
                            width="100"
                            height="100"
                            className={styles.logo}
                        />
                    </div>
                    <p className="hero__subtitle">{siteConfig.tagline}</p>
                    <div className="searchBarBox home">
                        <SearchBar avoidKeyboardShortcuts />
                    </div>
                </div>
                <div className={styles.linksWrapper}>
                    <h2 className={clsx("hero__subtitle", styles.getStarted)}>
                        Explore the docs
                    </h2>
                    <div className={styles.links}>
                        {links.map((link, i) => (
                            <LinkModal key={i} link={link} />
                        ))}
                    </div>
                </div>
            </header>
        </Layout>
    );
}
