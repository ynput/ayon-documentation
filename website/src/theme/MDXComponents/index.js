import React from "react";
import MDXComponents from "@theme-original/MDXComponents";
import AddonInfo, { AddonChips } from "@site/src/components/AddonInfo";
import { AddonApiCard, AddonCard, AddonCards, GuideCard } from "@site/src/components/AddonCards";
import PageInfo from "@site/src/components/PageInfo";
import { Card, Cards } from "@site/src/components/Cards";
import Chip from "@site/src/components/Chip";
import Embed from "@site/src/components/Embed";
import FlowTrace from "@site/src/components/FlowTrace";
import Gallery from "@site/src/components/Gallery";
import TableFilter from "@site/src/components/TableFilter";
import TemplateExplorer from "@site/src/components/TemplateExplorer";
import ZoomableImage from "@site/src/components/ZoomableImage";
import Icon from "@site/src/components/Icon";
import { useDoc } from "@docusaurus/theme-common/internal";
import { Column, Columns } from "@site/src/components/Columns";
import { Setting, SettingLocation, Settings } from "@site/src/components/Setting";
import { Swatches, TypeScale } from "@site/src/components/ThemeSwatches";

// External links in page content open in a new tab; internal links are unchanged.
function Anchor(props) {
    const Original = MDXComponents.a;
    const external = /^https?:\/\//i.test(props.href || "");
    return external ? (
        <Original {...props} target="_blank" rel="noopener noreferrer" />
    ) : (
        <Original {...props} />
    );
}

// The page title draws the icon of the page's `icon:` front matter (see README > Icons),
// the same icon the sidebar shows. Outside the docs (no doc context) it draws none.
function H1({ children, ...props }) {
    let icon;
    try {
        icon = useDoc().frontMatter.icon;
    } catch {
        icon = undefined;
    }
    return (
        <MDXComponents.h1 {...props}>
            {icon && <Icon name={icon} />}
            {children}
        </MDXComponents.h1>
    );
}

// Components available in every .md page without an import.
export default {
    ...MDXComponents,
    a: Anchor,
    h1: H1,
    img: ZoomableImage,
    AddonCard,
    AddonCards,
    AddonApiCard,
    AddonChips,
    AddonInfo,
    Card,
    Cards,
    Chip,
    Column,
    Columns,
    Embed,
    FlowTrace,
    Gallery,
    GuideCard,
    Icon,
    PageInfo,
    Setting,
    SettingLocation,
    Settings,
    Swatches,
    TableFilter,
    TemplateExplorer,
    TypeScale,
};
