/**
 * The Markdown copies of the API pages of src/pages/api, for ./index.js. /api and /graphql have none:
 * llms.txt links the specification and the schema they are made from. These pages are not doc pages:
 * they show data files or an API site, so their text is written here from the same data.
 */
const catalogue = require("../../data/addon-api-catalogue.json");
const { libraries } = require("../../data/library-api-docs.json");

/** @returns {{path: string, title: string, description: string, body: string}[]} */
module.exports = function apiPages({ siteUrl, mdUrl }) {
    const guide = (name) => mdUrl(`/docs/developer/api/${name}`);
    const page = (path, title, description, lines) => ({ path, title, description, body: [`# ${title}`, "", ...lines].join("\n") });
    const byName = (a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase());

    return [
        page("/api/addons", "Addon API", "The API reference of every AYON addon that has one.", [
            "The API reference of each addon, generated from its code: the link of its name. What the addon does and how to set it up is on its addon page.",
            "",
            ...catalogue.map((e) => `- [${e.label}](${e.url}): repository \`${e.repo}\`${e.page ? `, [addon page](${mdUrl(e.page)})` : ""}`),
        ]),
        page("/api/libraries", "Libraries", "The libraries maintained by Ynput that addons use, each with its own API docs.", [
            "Libraries maintained by Ynput that addons use, each with its own API docs.",
            "",
            ...[...libraries].sort(byName).map((l) => {
                const used = (l.used_by || []).map((u) => u.label).join(", ");
                return `- [${l.name}](${l.url}): ${l.description}${used ? ` Used by ${used}.` : ""}`;
            }),
        ]),
        page("/api/python", "Python API", "The reference of ayon-python-api, the Python client of the AYON server.", [
            `- Reference: ${siteUrl}/ayon-python-api/`,
            `- How to use it: ${guide("python")}`,
        ]),
        page("/api/cpp", "C++ API", "The reference of the AYON C++ API.", [
            `- Reference: ${siteUrl}/ayon-cpp-api/`,
            `- How to use it: ${guide("cpp")}`,
        ]),
        page("/api/usd-resolver", "USD resolver", "The reference of the AYON USD resolver.", [
            `- Reference: ${siteUrl}/ayon-usd-resolver/`,
            `- How to use it: ${guide("usd-resolver")}`,
        ]),
        page("/api/react-components", "React components", "The React components of the AYON web app, in their Storybook.", [
            "- Storybook: https://components.ayon.dev/",
            `- How to use them: ${guide("react-components")}`,
        ]),
    ];
};
