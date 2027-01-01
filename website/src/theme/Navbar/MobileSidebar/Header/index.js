import React from "react";
import Header from "@theme-original/Navbar/MobileSidebar/Header";
import NavRail from "@site/src/components/NavRail";

/**
 * On narrow screens the left sidebar is hidden, so its places (Guides, Reference, Developer, API)
 * come first in the navbar's menu, under its theme and close buttons.
 */
export default function MobileSidebarHeader(props) {
    return (
        <>
            <Header {...props} />
            <NavRail drawer />
        </>
    );
}
