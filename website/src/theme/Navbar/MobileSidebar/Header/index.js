import React from "react";
import Header from "@theme-original/Navbar/MobileSidebar/Header";
import NavRail from "@site/src/components/NavRail";

/**
 * Prototype: on narrow screens the rail is hidden, so its places (AYONpedia, Dev Portal, API)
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
