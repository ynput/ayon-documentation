/**
 * Turns the MDX source of a doc page into plain Markdown for AI agents (the .md copy of
 * every page and llms-full.txt, see ./index.js): the site's components become text, links
 * become absolute URLs of the .md copies, and code blocks are kept as they are.
 */
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

// the guides of each addon, by its folder in docs/reference/addons/ (scripts/build_addon_guides.py)
const ADDON_GUIDES = require("../../data/addon-guides.json").addons;
const GUIDE_LABELS = { use: "Use it", manage: "Manage it", setup: "Set it up" };

// website/, where "@site/..." paths start
const SITE_DIR = path.resolve(__dirname, "../../..");

// ---------- addon chips, as src/components/AddonInfo shows them ----------

const SURFACES = { frontend: "Frontend", pipeline: "Pipeline", services: "Services", server: "Server", settings: "Settings" };
const TYPES = { pipeline: ["Pipeline"], "pipeline-server": ["Pipeline", "Server"], server: ["Server"] };
const EXTRA = { alpha: "Alpha", beta: "Beta", "cloud-only": "Cloud only", unreleased: "Unreleased" };
const NAMES = {
    server: "AYON server",
    launcher: "AYON launcher",
    core: "Core",
    applications: "Applications",
    ayon_third_party: "Third party",
    ayon_ocio: "OCIO",
    openrv: "Open RV",
    traypublisher: "Tray Publisher",
};

// inline code; a value with backticks gets double ones
const code = (v) => (v.includes("`") ? `\`\` ${v} \`\`` : `\`${v}\``);

const words = (v) => (Array.isArray(v) ? v : String(v || "").split(/[\s,]+/).filter(Boolean));

function licenseChips(flags) {
    if (flags.includes("unreleased") && !flags.includes("licensed") && !flags.includes("studio-only")) return [];
    return flags.includes("studio-only") || flags.includes("licensed") ? ["Subscription"] : ["Free"];
}

function surfaceText(surfaces, scope) {
    const list = words(surfaces);
    if (list.length) return Object.keys(SURFACES).filter((k) => list.includes(k)).map((k) => SURFACES[k]);
    return scope ? TYPES[scope] || [] : [];
}

function statusText(flags, archived, license = true) {
    const f = words(flags);
    return [...(license ? licenseChips(f) : []), ...(archived ? ["Archived"] : []), ...f.filter((x) => EXTRA[x]).map((x) => EXTRA[x])];
}

/** "License: Free" and "Status: Alpha, Unreleased", each only when the addon has one. */
function licenseAndStatus(flags, archived) {
    const license = licenseChips(words(flags));
    const status = statusText(flags, archived, false);
    return [...(license.length ? [`License: ${license.join(", ")}`] : []), ...(status.length ? [`Status: ${status.join(", ")}`] : [])];
}

function addonName(name) {
    if (NAMES[name]) return NAMES[name];
    const t = name.replace(/^ayon_/, "").replace(/_/g, " ");
    return t.charAt(0).toUpperCase() + t.slice(1);
}

const specs = (map) =>
    Object.entries(map || {})
        .map(([n, s]) => `${addonName(n)} ${s}`)
        .join(", ");

function addonInfo(fm) {
    if (!fm.addon_version) return "";
    const lines = [`- Documented version: ${fm.addon_version}`];
    const adds = surfaceText(fm.addon_surfaces, fm.addon_scope);
    if (adds.length) lines.push(`- Adds: ${adds.join(", ")}`);
    lines.push(...licenseAndStatus(fm.addon_flags, fm.addon_archived).map((l) => `- ${l}`));
    if (fm.addon_requires && Object.keys(fm.addon_requires).length) lines.push(`- Requires: ${specs(fm.addon_requires)}`);
    if (fm.addon_compatible && Object.keys(fm.addon_compatible).length) lines.push(`- Works with: ${specs(fm.addon_compatible)}`);
    if (fm.addon_repo && fm.addon_repo !== "-" && !fm.addon_private) lines.push(`- Source: https://github.com/ynput/${fm.addon_repo}`);
    return lines.join("\n");
}

function pageInfo(fm) {
    const lines = [];
    if (fm.ui_location) lines.push(`- Location: ${fm.ui_location}`);
    if (fm.ui_url) lines.push(`- URL path: \`${fm.ui_url}\``);
    if (fm.ui_shortcut) lines.push(`- Shortcut: ${fm.ui_shortcut}`);
    if (fm.ui_access) lines.push(`- Access: ${fm.ui_access}`);
    return lines.join("\n");
}

// ---------- FlowTrace, as the plain-text version under its chart ----------

const FLOW_STATUSES = { ok: "matches spec", warn: "needs cleanup", gap: "wrong or missing", pass: "read or pass-through", info: "note" };

/** The steps of every scenario (and variant) of a FlowTrace data file as numbered lists. */
function flowTrace(data) {
    const statuses = { ...FLOW_STATUSES, ...(data.statuses || {}) };
    const lanes = data.lanes || [];
    const variants = data.variants && data.variants.length ? data.variants : [{ id: null, label: "" }];
    const pick = (item, v) => (v && item.variants && item.variants[v] ? item.variants[v] : null);
    const out = [];
    for (const sc of data.scenarios || []) {
        for (const v of variants) {
            out.push(`**${sc.label}${v.label ? `, ${v.label}` : ""}**`, "");
            let n = 0;
            for (const raw of sc.steps) {
                if (raw.phase) {
                    out.push(`${raw.phase}`, "");
                    continue;
                }
                const s = { ...raw, ...(pick(raw, v.id) || {}) };
                n += 1;
                out.push(`${n}. **${s.title}**${s.subtitle ? ` (${s.subtitle})` : ""}`);
                if (lanes.length > 1) out.push(`   - Where: ${lanes[s.lane || 0].label}`);
                if (s.now) out.push(`   - ${data.nowLabel || "Now"}: ${s.now}`);
                if (s.expected) out.push(`   - ${data.expectedLabel || "Expected"}: ${s.expected}`);
                if (s.note) out.push(`   - ${s.note}`);
                out.push(`   - Status: ${statuses[s.status || "info"]}`, "");
            }
        }
    }
    if (data.keys && data.keys.length) {
        out.push(`**${data.keysLabel || "Keys"}**`, "");
        for (const k of data.keys) {
            const last = variants[variants.length - 1].id;
            out.push(`- \`${k.name}\`: ${pick(k, last) || k.text}`);
        }
        out.push("");
    }
    return out.join("\n");
}

// ---------- JSX tags ----------

/** Reads the attributes of a tag: name="text", name={expression} or a bare name (true). */
function parseAttrs(text) {
    const attrs = {};
    let i = 0;
    while (i < text.length) {
        const m = /^\s*([A-Za-z_][\w-]*)/.exec(text.slice(i));
        if (!m) break;
        const name = m[1];
        i += m[0].length;
        if (text[i] === "=") {
            i += 1;
            const q = text[i];
            if (q === '"' || q === "'") {
                const end = text.indexOf(q, i + 1);
                attrs[name] = text.slice(i + 1, end);
                i = end + 1;
            } else if (q === "{") {
                let depth = 0;
                let j = i;
                for (; j < text.length; j++) {
                    if (text[j] === "{") depth++;
                    else if (text[j] === "}" && --depth === 0) break;
                }
                const expr = text.slice(i + 1, j).trim();
                attrs[name] = expr === "false" ? false : expr === "true" ? true : expr.replace(/^["'`]|["'`]$/g, "");
                i = j + 1;
            }
        } else {
            attrs[name] = true;
        }
    }
    return attrs;
}

/**
 * Replaces the opening, closing and self-closing tags of the given components in a piece of
 * text without code. `render(name, attrs, kind)` returns the replacement; kind is "open",
 * "close" or "self". Attribute values may contain ">" and line breaks.
 */
function replaceTags(text, names, render) {
    if (!names.length) return text;
    const re = new RegExp(`<(/?)(${names.join("|")})(?=[\\s/>])`, "g");
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(text))) {
        let j = m.index + m[0].length;
        let quote = null;
        let depth = 0;
        for (; j < text.length; j++) {
            const c = text[j];
            if (quote) {
                if (c === quote) quote = null;
            } else if (c === '"' || c === "'") quote = c;
            else if (c === "{") depth++;
            else if (c === "}") depth--;
            else if (c === ">" && depth === 0) break;
        }
        const inner = text.slice(m.index + m[0].length, j);
        const self = inner.trimEnd().endsWith("/");
        const kind = m[1] ? "close" : self ? "self" : "open";
        out += text.slice(last, m.index) + render(m[2], parseAttrs(self ? inner.trimEnd().slice(0, -1) : inner), kind);
        last = j + 1;
        re.lastIndex = last;
    }
    return out + text.slice(last);
}

// ---------- the page ----------

/** Splits text into fenced code blocks and prose, so only prose is changed. Inline code is not
 *  protected: no page writes a component tag in it, and setting defaults in tag attributes
 *  contain backticks. */
function mapProse(text, fn) {
    const parts = text.split(/(^ {0,3}(```|~~~)[^\n]*\n[\s\S]*?^ {0,3}\2[^\n]*$)/m);
    let out = "";
    for (let i = 0; i < parts.length; i++) {
        if (i % 3 === 1) out += parts[i];
        else if (i % 3 === 0) out += fn(parts[i]);
    }
    return out;
}

/** Changes the text outside inline code, which starts and ends with the same number of backticks. */
function mapOutsideCode(text, fn) {
    const re = /(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;
    let out = "";
    let last = 0;
    for (const m of text.matchAll(re)) {
        out += fn(text.slice(last, m.index)) + m[0];
        last = m.index + m[0].length;
    }
    return out + fn(text.slice(last));
}

/** Removes the HTML that only lays out or colors a page: icon spans with their name, then the tags
 *  of div, span and p, keeping their text. Inline code is left alone. */
function dropLayoutTags(text) {
    return mapOutsideCode(text, (part) =>
        part
            .replace(/<span\b[^>]*material-symbols[^>]*>[^<]*<\/span>/g, "")
            .replace(/<\/?(div|span|p)(\s[^>]*)?>/g, "")
            .replace(/<\/?em>/g, "*")
    );
}

/** What a page should not have after the conversion: a missing value or a component without a rule. */
function leftovers(body) {
    const found = new Set();
    mapProse(body, (t) =>
        mapOutsideCode(t, (part) => {
            for (const m of part.matchAll(/\bundefined\b|\[object Object\]|<[A-Z]\w*/g)) found.add(m[0]);
            return part;
        })
    );
    return [...found];
}

const DROP = ["Swatches", "TypeScale", "TemplateExplorer", "Icon"];
const UNWRAP = ["Settings", "Columns", "Column", "Tabs", "Cards", "Gallery", "TableFilter", "AddonCards", "details"];

/**
 * @param {string} file    absolute path of the .md source
 * @param {object} ctx     { siteUrl, docsDir, permalinkOf(absPath) -> permalink or null,
 *                         descriptionOf(permalink) -> text, mdUrl(permalink) }
 */
function toMarkdown(file, ctx, seen = new Set()) {
    // the checkout may have Windows line ends
    const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const { content, data: fm } = matter(raw);
    const dir = path.dirname(file);

    // shared snippets: import X from '../_shared/x.md' ... <X />
    const snippets = {};
    let body = content.replace(/^import\s+(\w+)\s+from\s+["']([^"']+\.mdx?)["'];?\s*$/gm, (_, name, rel) => {
        snippets[name] = path.resolve(dir, rel);
        return "";
    });
    // data files of the page: import trace from "@site/src/data/flows/x.json" for <FlowTrace data={trace} />
    const data = {};
    body = body.replace(/^import\s+(\w+)\s+from\s+["']@site\/([^"']+\.json)["'];?\s*$/gm, (_, name, rel) => {
        data[name] = JSON.parse(fs.readFileSync(path.join(SITE_DIR, rel), "utf8"));
        return "";
    });
    // other imports and exports (components), outside code blocks
    body = mapProse(body, (t) => t.replace(/^(import|export)\s[^\n]*$/gm, ""));

    const link = (href) => {
        if (/^(https?:|mailto:|#)/.test(href)) return href;
        const [p, hash] = href.split("#");
        const anchor = hash ? `#${hash}` : "";
        if (/\.mdx?$/.test(p)) {
            const permalink = ctx.permalinkOf(path.resolve(dir, p));
            return permalink ? ctx.mdUrl(permalink) + anchor : href;
        }
        if (p.startsWith("/docs/")) return ctx.mdUrl(p) + anchor;
        if (p.startsWith("/")) return ctx.siteUrl + p + anchor;
        return href;
    };

    body = mapProse(body, (t) => {
        t = t.replace(/<!--[\s\S]*?-->/g, "");
        // images: the alt text describes them
        t = t.replace(/!\[([^\]]*)\]\([^)]*\)/g, (_, alt) => (alt ? `[Image: ${alt}]` : ""));
        t = t.replace(/<img\b[^>]*?alt="([^"]*)"[^>]*>/g, (_, alt) => (alt ? `[Image: ${alt}]` : ""));
        t = t.replace(/<img\b[^>]*>/g, "");
        // links
        t = t.replace(/\]\(([^)\s]+)\)/g, (_, href) => `](${link(href)})`);

        t = replaceTags(t, Object.keys(snippets), (name, _a, kind) => {
            if (kind === "close") return "";
            const target = snippets[name];
            if (seen.has(target)) return "";
            return "\n" + toMarkdown(target, ctx, new Set([...seen, target])).body + "\n";
        });
        t = replaceTags(t, DROP, () => "");
        t = replaceTags(t, ["FlowTrace"], (_n, a) => (data[a.data] ? `\n${flowTrace(data[a.data])}\n` : ""));
        t = replaceTags(t, UNWRAP, (name, a, kind) => (name === "details" ? (kind === "open" ? "<details>" : "</details>") : ""));
        t = replaceTags(t, ["AddonInfo"], () => {
            const info = addonInfo(fm);
            const guides = ADDON_GUIDES[(file.replace(/\\/g, "/").match(/\/docs\/reference\/addons\/([^/]+)\//) || [])[1]]?.guides || [];
            if (!info || !guides.length) return info;
            return `${info}\n- Guides: ${guides.map((g) => `[${GUIDE_LABELS[g.kind]}](${link(g.url)})`).join(", ")}`;
        });
        t = replaceTags(t, ["PageInfo"], () => pageInfo(fm));
        t = replaceTags(t, ["SettingLocation"], (_n, a) => {
            const scope = a.scope ? ` (${words(a.scope).join(", ")})` : "";
            return a.uri ? `Location: \`${a.uri}\`${scope}` : "";
        });
        t = replaceTags(t, ["Setting"], (_n, a, kind) => {
            if (kind === "close") return "";
            const def = a.default !== undefined && a.default !== true ? `, default ${code(String(a.default))}` : "";
            const scope = a.scope ? ` (${words(a.scope).join(", ")})` : "";
            return `- **${a.name}**${def}${scope}${kind === "self" ? "" : ":"}`;
        });
        // a tab label written as HTML: label=<span ...>Windows</span>
        t = t.replace(
            /(<TabItem\b[^\n]*?\slabel=)(<[^\n]*>)(\s*(?:default\s*)?>)$/gm,
            (_, start, html, end) => `${start}"${html.replace(/<[^>]*>/g, "")}"${end}`
        );
        t = replaceTags(t, ["TabItem"], (_n, a, kind) => (kind === "close" ? "" : `**${typeof a.label === "string" ? a.label : a.value}:**`));
        t = replaceTags(t, ["Card"], (_n, a, kind) => (kind === "close" ? "" : `**[${a.title}](${link(a.href || "")})**`));
        t = replaceTags(t, ["Embed"], (_n, a) => (a.src ? `[${a.title || a.src}](${a.src})` : ""));
        t = replaceTags(t, ["Chip"], (_n, a) => (a.label ? `**${a.label}**` : ""));
        t = replaceTags(t, ["AddonChips"], (_n, a) => {
            const list =
                a.adds !== undefined || a.scope
                    ? surfaceText(a.adds, a.scope)
                    : statusText(a.flags, !!a.archived, a.license !== false).filter((c) => !a.only || c === a.only);
            // used in the legend of the catalogue, where the meaning follows the chip
            return list.map((c) => `**${c}:**`).join(" ");
        });
        t = replaceTags(t, ["GuideCard"], (_n, a) => {
            const docs = (ADDON_GUIDES[a.addon]?.guides || []).map((g) => `[${GUIDE_LABELS[g.kind]}](${link(g.url)})`);
            return `- ${a.name} (${a.text}): ${[...docs, `[Reference](${link(`/docs/reference/addons/${a.addon}`)})`].join(", ")}`;
        });
        t = replaceTags(t, ["AddonCard"], (_n, a) => {
            const adds = surfaceText(a.adds, a.scope).join(", ");
            // what the addon does, from its page: the card itself shows only the chips
            const about = ctx.descriptionOf(a.to).replace(/\.$/, "");
            const parts = [...(about ? [about] : []), ...(adds ? [`Adds: ${adds}`] : []), ...licenseAndStatus(a.flags, !!a.archived)];
            return `- [${a.name}](${link(a.to)})${parts.length ? `: ${parts.join(". ")}.` : ""}`;
        });
        return dropLayoutTags(t);
    });

    // the title as the first heading when the page has none
    if (!/^\s*# /m.test(body.split("\n").find((l) => l.trim()) || "")) {
        const title = fm.title || "";
        if (title) body = `# ${title}\n\n${body}`;
    }
    // blank lines: at most one in a row, none at the ends; spaces left by removed icons
    body = body
        .replace(/^(#+) +/gm, "$1 ")
        .replace(/[ \t]+$/gm, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    return { body, fm };
}

module.exports = { toMarkdown, leftovers };
