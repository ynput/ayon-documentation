import React, { useEffect } from "react";
import Head from "@docusaurus/Head";

// The old /features page (the addon showcase on main). The client-redirects plugin only
// handles paths of this site, so this page sends readers to the integrations page.
const TARGET = "https://ayon.app/integrations";

export default function Features() {
    useEffect(() => {
        window.location.replace(TARGET);
    }, []);
    return (
        <>
            <Head>
                <meta httpEquiv="refresh" content={"0; url=" + TARGET} />
                <link rel="canonical" href={TARGET} />
            </Head>
            <p>
                Redirecting to <a href={TARGET}>{TARGET}</a>.
            </p>
        </>
    );
}
