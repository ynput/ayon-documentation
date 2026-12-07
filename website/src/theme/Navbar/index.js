import React from "react";
import Navbar from "@theme-original/Navbar";
import YnputNavbar from "../../components/YnputNavbar";

export default function NavbarWrapper(props) {
    return (
        <>
            {/* on wide screens the navbar's top bar carries these links (rail prototype) */}
            <div className="ynput-bar-standalone">
                <YnputNavbar />
            </div>
            <Navbar {...props} />
        </>
    );
}
