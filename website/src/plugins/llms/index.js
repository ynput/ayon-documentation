/**
 * Files for AI agents, written into the build after `docusaurus build` (the llmstxt.org format):
 *
 *   /llms.txt         every doc page by section, in sidebar order: title, link, description; then the
 *                     API references, with the llms.txt of each addon's API site
 *   /llms-full.txt    the text of every doc page in one file, same order
 *   /docs/<page>.md   a Markdown copy of each doc page: the page URL plus ".md"
 *
 * Nothing is committed: the files are made from the docs on every build, so they always match the
 * pages. The pages' <head> links their .md copy (src/theme/DocItem/Footer). GitHub Pages serves
 * static files only, so there is no content negotiation (Accept: text/markdown).
 */
const fs = require("fs");
const path = require("path");
const { toMarkdown } = require("./markdown");

module.exports = function llmsPlugin(context) {
    const { siteDir, siteConfig } = context;
    const siteUrl = siteConfig.url.replace(/\/$/, "");
    return {
        name: "ayon-llms",
        async postBuild({ outDir, plugins }) {
            const docsPlugin = plugins.find(
                (p) => p.name === "docusaurus-plugin-content-docs" && (p.options.id || "default") === "default"
            );
            const version = docsPlugin.content.loadedVersions[0];
            const docs = version.docs.filter((d) => !d.unlisted && !d.draft);
            const byId = new Map(docs.map((d) => [d.id, d]));
            const sourceOf = (d) => path.resolve(siteDir, d.source.replace(/^@site\//, ""));
            const byFile = new Map(docs.map((d) => [sourceOf(d), d]));

            const mdUrl = (permalink) => `${siteUrl}${permalink.replace(/\/$/, "")}.md`;
            const ctx = {
                siteUrl,
                mdUrl,
                permalinkOf: (file) => (byFile.get(path.resolve(file)) || {}).permalink || null,
            };

            // the .md copy of every page
            const bodies = new Map();
            for (const d of docs) {
                const { body } = toMarkdown(sourceOf(d), ctx);
                bodies.set(d.id, body);
                const out = path.join(outDir, `${d.permalink.replace(/\/$/, "")}.md`);
                fs.mkdirSync(path.dirname(out), { recursive: true });
                fs.writeFileSync(out, `${body}\n`, "utf8");
            }

            // the sections of the navbar, in its order, with their sidebars
            const sections = siteConfig.themeConfig.navbar.items
                .filter((i) => i.type === "docSidebar" && version.sidebars[i.sidebarId])
                .map((i) => ({
                    // "Artists" alone says little in a flat list: the tabs of the Guides place are "Guides: Artists"
                    label: /\brail-guides\b/.test(i.className || "") ? `Guides: ${i.label}` : i.label,
                    items: version.sidebars[i.sidebarId],
                }));

            const order = [];
            const entry = (d) => {
                order.push(d);
                const desc = (d.frontMatter.description || d.description || "").replace(/\s+/g, " ").trim();
                return `- [${d.title}](${mdUrl(d.permalink)})${desc ? `: ${desc}` : ""}`;
            };
            // the docs of a sidebar part in order: a category's own page, then its items
            const flatten = (items) =>
                items.flatMap((it) => {
                    if (it.type === "doc" || it.type === "ref") return byId.has(it.id) ? [byId.get(it.id)] : [];
                    if (it.type === "category") {
                        const own = it.link && it.link.type === "doc" && byId.has(it.link.id) ? [byId.get(it.link.id)] : [];
                        return [...own, ...flatten(it.items)];
                    }
                    return [];
                });

            const seen = new Set();
            const unique = (list) => list.filter((d) => !seen.has(d.id) && seen.add(d.id));
            const lines = [
                `# ${siteConfig.title}`,
                "",
                `> ${siteConfig.tagline}`,
                "",
                "Each link is the Markdown copy of a page; the page itself is the same URL without `.md`. " +
                    `The text of every page in one file: ${siteUrl}/llms-full.txt`,
            ];
            for (const s of sections) {
                lines.push("", `## ${s.label}`);
                // top-level docs first, then a heading per top-level category
                const loose = [];
                const groups = [];
                for (const it of s.items) {
                    if (it.type === "category") groups.push(it);
                    else loose.push(...flatten([it]));
                }
                const top = unique(loose);
                if (top.length) lines.push("", ...top.map(entry));
                for (const g of groups) {
                    const list = unique(flatten([g]));
                    if (list.length) lines.push("", `### ${g.label}`, "", ...list.map(entry));
                }
            }
            const rest = unique(docs.filter((d) => !d.id.startsWith("_")));
            if (rest.length) lines.push("", "## Other pages", "", ...rest.map(entry));
            lines.push(
                "",
                "## API references",
                "",
                `- [REST API](${siteUrl}/api): the AYON server REST API, generated from its OpenAPI schema`,
                `- [GraphQL API](${siteUrl}/graphql): the AYON server GraphQL schema`,
                `- [Python API](${siteUrl}/ayon-python-api/): ayon-python-api, the Python client of the server`
            );
            // the API sites of the addons (mkdocs, ops-repo-automation), each with its own llms.txt
            const apiDocs = require(path.join(siteDir, "src/data/addon-api-docs.json"));
            const addonTitle = (repo) => {
                const d = docs.find((x) => x.frontMatter.addon_repo === repo && /\/index$/.test(x.id));
                return d ? d.title : repo;
            };
            const apiSites = [
                ...apiDocs.repos.map((repo) => [repo, `${siteUrl}/${repo}/latest/llms.txt`]),
                ...Object.entries(apiDocs.other || {}),
            ].sort((a, b) => addonTitle(a[0]).localeCompare(addonTitle(b[0])));
            lines.push(
                "",
                "## Addon API references",
                "",
                "The API reference of each addon, generated from its code. Each link is the llms.txt of the addon's API site, or the site itself when it has none.",
                "",
                ...apiSites.map(([repo, url]) => `- [${addonTitle(repo)}: ${repo}](${url})`),
                ""
            );
            // libraries of Ynput that addons use, each with its own API docs
            const libraries = require(path.join(siteDir, "src/data/library-api-docs.json")).libraries;
            lines.push(
                "## Libraries",
                "",
                "Libraries maintained by Ynput that addons use, each with its own API docs.",
                "",
                ...libraries.map((l) => {
                    const used = (l.used_by || []).map((u) => u.label).join(", ");
                    return `- [${l.name}](${l.url}): ${l.description}${used ? ` Used by ${used}.` : ""}`;
                }),
                ""
            );
            fs.writeFileSync(path.join(outDir, "llms.txt"), lines.join("\n"), "utf8");

            const full = [`# ${siteConfig.title}`, "", `> ${siteConfig.tagline}`];
            for (const d of order) {
                full.push("", "---", "", `Source: ${siteUrl}${d.permalink}`, "", bodies.get(d.id));
            }
            fs.writeFileSync(path.join(outDir, "llms-full.txt"), `${full.join("\n")}\n`, "utf8");
            console.log(`[ayon-llms] ${docs.length} .md copies, llms.txt (${order.length} pages), llms-full.txt`);
        },
    };
};
