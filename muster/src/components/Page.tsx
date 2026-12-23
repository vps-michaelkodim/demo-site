import { type ReactNode, useEffect } from "react";
import { useLocation } from "react-router";

function meta(selector: string, create: () => HTMLElement, attribute: string, value: string) {
    let el = document.head.querySelector<HTMLElement>(selector);
    if (!el) {
        el = create();
        document.head.append(el);
    }
    el.setAttribute(attribute, value);
}

/** Sets the title, the description, and the canonical address. Filters are left out of the canonical address. */
export function Page({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    const { pathname } = useLocation();
    useEffect(() => {
        document.title = title;
        meta('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }), "content", description ?? "");
        const base = import.meta.env.BASE_URL.replace(/\/$/, "");
        meta('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", window.location.origin + base + pathname);
    }, [title, description, pathname]);
    return <>{children}</>;
}
