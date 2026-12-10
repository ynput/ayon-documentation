import React, { useEffect, useState } from "react";
import { useLocation } from "@docusaurus/router";
import styles from "./styles.module.css";

/**
 * "Was this page useful?" at the end of every doc page, answered with three faces.
 *
 * Each answer is sent to Plausible as its own custom event (`Rating: Yes`, `Rating: Partly`,
 * `Rating: No`). Plausible records the page path of every event, so the goals break down by
 * page on any plan, without custom properties. The answer is remembered per page in the browser,
 * so a visitor rates a page once. A click on the AYON Feedback link is sent as an event too.
 * Plausible ignores localhost, so nothing is sent from a local docs server.
 *
 * The faces are in the text colour at rest and take their brand swatch colour on hover, on
 * keyboard focus and once chosen: Error Red for No, UI Grey for Partly, Ynput Mint for Yes.
 */
// Material Symbols face (the icon font of the AYON web app), value sent to Plausible, label read
// by screen readers and shown on hover, and the class with its colour.
const ANSWERS = [
    ["sentiment_dissatisfied", "No", "No, not useful", "no"],
    ["sentiment_neutral", "Partly", "Partly useful", "partly"],
    ["sentiment_satisfied", "Yes", "Yes, useful", "yes"],
];
// Requests, the Questions board and the support chat (bottom right, after signing in).
const FEEDBACK_URL = "https://feedback.ayon.app/";

export function track(event) {
    if (typeof window === "undefined") return;
    window.plausible =
        window.plausible ||
        function () {
            (window.plausible.q = window.plausible.q || []).push(arguments);
        };
    window.plausible(event);
}

function Face({ icon, tone }) {
    return (
        <span className={`material-symbols-outlined ${styles.icon} ${styles[tone]}`} aria-hidden="true">
            {icon}
        </span>
    );
}

export default function PageRating() {
    const { pathname } = useLocation();
    const key = `ayonpedia-rating:${pathname}`;
    const [answer, setAnswer] = useState(null);

    useEffect(() => {
        try {
            setAnswer(window.localStorage.getItem(key));
        } catch (e) {
            setAnswer(null);
        }
    }, [key]);

    const rate = (value) => {
        setAnswer(value);
        track(`Rating: ${value}`);
        try {
            window.localStorage.setItem(key, value);
        } catch (e) {
            // storage blocked: the rating is still sent
        }
    };

    const chosen = ANSWERS.find(([, value]) => value === answer);

    return (
        <section className={styles.rating} aria-label="Page rating">
            {chosen ? (
                <div className={styles.thanks}>
                    <span className={styles.chosen}>
                        <Face icon={chosen[0]} tone={chosen[3]} />
                    </span>
                    <p className={styles.question}>Thanks for your rating.</p>
                </div>
            ) : (
                <>
                    <p className={styles.question}>Was this page useful?</p>
                    <div className={styles.buttons}>
                        {ANSWERS.map(([icon, value, label, tone]) => (
                            <button
                                key={value}
                                type="button"
                                className={`${styles.answer} ${styles[tone]}`}
                                aria-label={label}
                                title={label}
                                onClick={() => rate(value)}
                            >
                                <Face icon={icon} tone={tone} />
                            </button>
                        ))}
                    </div>
                </>
            )}
            <p className={styles.more}>
                Suggest a change, ask a question or send us a message on{" "}
                <a
                    href={FEEDBACK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("AYON Feedback")}
                >
                    AYON Feedback
                </a>
            </p>
        </section>
    );
}
