import { Breadcrumbs } from "@dextinity/ui";
import { Link } from "react-router";

/** Path to the current page. The last entry is the page itself. */
export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
    const path = [{ label: "Startseite", to: "/" }, ...items];
    return (
        <Breadcrumbs
            separator="/"
            labels={{ breadcrumbs: "Brotkrumen", showCollapsed: "Weitere Ebenen anzeigen" }}
            items={path.map(({ label, to }) => ({ label, render: to ? <Link to={to} /> : undefined }))}
        />
    );
}
