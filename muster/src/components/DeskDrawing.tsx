import type { ReactNode } from "react";

import { type Product, productBySlug, type Size } from "../data/products";

/** 1 unit = 1 cm. The floor is at y = 0, up is negative. */
const T = 4;

function legs(slug: string, w: number, h: number): ReactNode {
    const top = -h + T;
    const s = [-1, 1];
    switch (slug) {
        case "focus-one":
            return s.map((k) => <path key={k} d={`M${k * (w / 2 - 13)} ${top}L${k * (w / 2 - 7)} 0`} strokeWidth="4" />);
        case "liftwork-pro":
            return (
                <>
                    {s.map((k) => (
                        <g key={k}>
                            <path d={`M${k * (w / 2 - 27)} ${top}V-34`} strokeWidth="5" />
                            <path d={`M${k * (w / 2 - 27)} -40V-3`} strokeWidth="8" />
                            <path d={`M${k * (w / 2 - 27) - 5} -1.5h10`} strokeWidth="3" />
                        </g>
                    ))}
                    <path d={`M${-w / 2 + 27} ${top + 3}H${w / 2 - 27}`} strokeWidth="4" />
                </>
            );
        case "cornerflow-studio":
            return (
                <>
                    <path d={`M${-w / 2 + 12} ${top}V0M${w / 2 - 62} ${top}V-40M${w / 2 - 6} ${top}V0`} strokeWidth="5" />
                    <path d={`M${-w / 2 + 25} ${-h}v-11M${w / 2 - 80} ${-h}v-11`} strokeWidth="2" />
                    <path d={`M${-w / 2 + 18} ${-h - 12}H${w / 2 - 73}`} strokeWidth="2.5" />
                    <path d={`M${w / 2 - 60} ${-h + 2}V${-h + 9}H${w / 2}V${-h + 2}`} strokeWidth="2.5" fill="none" />
                </>
            );
        case "teamblock-4":
            return (
                <>
                    <rect x="-40" y={top} width="80" height={h - T} fill="var(--sage)" strokeWidth="1.5" />
                    {s.map((k) => (
                        <path key={k} d={`M${k * (w / 2 - 5)} ${top}V0`} strokeWidth="3.5" />
                    ))}
                    <path d={`M0 ${-h}V${-h - 72}`} strokeWidth="5" />
                    {s.map((k) => (
                        <rect key={k} x={k < 0 ? -112 : 8} y={-h - 42} width="104" height="40" fill="var(--sage)" strokeWidth="1.5" />
                    ))}
                </>
            );
        case "manager-suite":
            return (
                <>
                    <path d={`M${-w / 2 + 9} ${top}V0M${w / 2 - 9} ${top}V0`} strokeWidth="5" />
                    <rect x={w / 2 - 58} y={top} width="42" height={h - T - 7} fill="var(--sage)" strokeWidth="1.5" />
                    <path d={`M${w / 2 - 58} ${top + 22}h42M${w / 2 - 58} ${top + 44}h42M${w / 2 - 44} ${top + 5}h14M${w / 2 - 44} ${top + 27}h14M${w / 2 - 44} ${top + 49}h14`} strokeWidth="1.5" />
                </>
            );
        default:
            return (
                <>
                    {s.map((k) => (
                        <path key={k} d={`M${k * (w / 2 - 18)} ${top}L${k * (w / 2 - 9)} 0L${k * (w / 2 - 6)} ${top}`} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
                    ))}
                    <path d={`M${-w / 2 + 25} ${-h - 5}H${w / 2 - 25}`} strokeWidth="9" opacity="0.9" />
                </>
            );
    }
}

interface Props {
    product: Product | string;
    size?: Size;
    tone?: string;
    /** Width of the drawing in cm. The same value for several desks keeps them at the same scale. */
    span?: number;
    title?: string;
    className?: string;
}

/** Schematic front view, true to scale in width. */
export function DeskDrawing({ product, size, tone, span, title, className }: Props) {
    const p = typeof product === "string" ? productBySlug(product) : product;
    if (!p) return null;
    const w = (size ?? p.sizes[0]).width;
    const h = 75;
    const view = span ?? w + 40;
    const up = p.slug === "teamblock-4" ? 155 : p.slug === "cornerflow-studio" || p.slug === "creative-bench" ? 92 : 80;
    return (
        <svg className={className} viewBox={`${-view / 2} ${-up} ${view} ${up + 2}`} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} stroke="var(--ink)" fill="none">
            {legs(p.slug, w, h)}
            <rect x={-w / 2} y={-h} width={w} height={T} fill={tone ?? p.woods.find((x) => x.id === p.picturedWood)?.tone} strokeWidth="1" />
            <path d={`M${-view / 2} 0.5H${view / 2}`} stroke="var(--control)" strokeWidth="1" />
        </svg>
    );
}
