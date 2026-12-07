import React from "react";
import Content from "@theme-original/Navbar/Content";
import TopBarLinks from "@site/src/components/NavRail/TopBarLinks";

// Prototype: the top bar's left side (Ynput links) before the navbar's content, inside the
// sticky navbar, so the top bar and the tab row stay together while the page scrolls.
export default function ContentWrapper(props) {
    return (
        <>
            <TopBarLinks />
            <Content {...props} />
        </>
    );
}
