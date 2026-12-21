/**
 * A heading that starts with an icon gets the same anchor as without it:
 *
 *     ## <Icon name="power-pack" /> Power features      → #power-features
 *
 * Docusaurus leaves the <Icon> out of the anchor text but keeps the space after it, which
 * would give "#-power-features". This drops that space; the icon's own margin keeps the gap.
 * Runs before the Docusaurus heading plugin (beforeDefaultRemarkPlugins).
 */
const ICON = /^<Icon\b/;

function visit(node) {
    if (node.type === "heading") {
        const [first, second] = node.children;
        if (first?.type === "jsx" && ICON.test(first.value) && second?.type === "text") {
            second.value = second.value.replace(/^\s+/, "");
        }
        return;
    }
    (node.children || []).forEach(visit);
}

module.exports = () => (root) => visit(root);
