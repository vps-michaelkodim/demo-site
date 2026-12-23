import { type Product, PRODUCTS, type Shape, type Size, type Wood, type WoodFamily } from "../data/products";

export interface Filters {
    use?: "einzelplatz" | "team";
    adjustable?: boolean;
    maxWidth?: number;
    wood?: WoodFamily;
    shape?: Shape;
    rent: boolean;
    sort: "auswahl" | "preis";
}

export const WIDTHS = [120, 140, 160, 180, 200, 220];
export const WOOD_FAMILIES: WoodFamily[] = ["Eiche", "Buche", "Esche", "Nussbaum", "Kirsche", "Ahorn", "Fichte", "Bambus"];
export const SHAPES: { value: Shape; label: string }[] = [
    { value: "gerade", label: "Gerade" },
    { value: "l", label: "L-Form" },
    { value: "quadratisch", label: "Quadratisch" },
];

export function parseFilters(params: URLSearchParams): Filters {
    const use = params.get("einsatz");
    const width = Number(params.get("breite"));
    const wood = WOOD_FAMILIES.find((w) => w.toLowerCase() === params.get("holz"));
    const shape = SHAPES.find((s) => s.value === params.get("form"))?.value;
    return {
        use: use === "einzelplatz" || use === "team" ? use : undefined,
        adjustable: params.get("hoehe") === "verstellbar" || undefined,
        maxWidth: Number.isFinite(width) && width > 0 ? width : undefined,
        wood,
        shape,
        rent: params.get("modus") === "mieten",
        sort: params.get("sortierung") === "preis" ? "preis" : "auswahl",
    };
}

export function toParams(filters: Filters): URLSearchParams {
    const p = new URLSearchParams();
    if (filters.use) p.set("einsatz", filters.use);
    if (filters.adjustable) p.set("hoehe", "verstellbar");
    if (filters.maxWidth) p.set("breite", String(filters.maxWidth));
    if (filters.wood) p.set("holz", filters.wood.toLowerCase());
    if (filters.shape) p.set("form", filters.shape);
    if (filters.rent) p.set("modus", "mieten");
    if (filters.sort === "preis") p.set("sortierung", "preis");
    return p;
}

export interface Match {
    product: Product;
    /** Sizes that fit the width filter. */
    sizes: Size[];
    wood?: Wood;
}

export function findProducts(filters: Filters): Match[] {
    const matches = PRODUCTS.flatMap((product): Match[] => {
        const sizes = product.sizes.filter((s) => !filters.maxWidth || s.width <= filters.maxWidth);
        const wood = filters.wood && product.woods.find((w) => w.family === filters.wood);
        const fits =
            sizes.length > 0 &&
            (!filters.use || product.group === filters.use) &&
            (!filters.adjustable || product.adjustable !== null) &&
            (!filters.shape || product.shape === filters.shape) &&
            (!filters.wood || wood);
        return fits ? [{ product, sizes, wood: wood || undefined }] : [];
    });
    return filters.sort === "preis" && !filters.rent ? matches.sort((a, b) => cardPrice(a) - cardPrice(b)) : matches;
}

export const cardPrice = ({ product, sizes }: Match) => sizes[0].price ?? product.priceFrom;

/** The two facts on a card. With a width filter, they describe only the sizes that fit. */
export function cardFacts({ product, sizes }: Match): [string, string] {
    if (sizes.length === 1) return [sizes[0].label, sizes[0].seats?.split(",")[0] ?? product.fact];
    const [first, last] = [sizes[0].width, sizes[sizes.length - 1].width];
    const widths = sizes.length === 2 ? `${first} oder ${last} cm` : `${first}–${last} cm`;
    return [product.shape === "l" ? `${widths} Hauptseite` : `${widths} breit`, product.fact];
}

/** Keeps the filtered size, wood, and rent mode when opening a model. */
export function modelSearch(match: Match, filters: Filters): string {
    const p = new URLSearchParams();
    if (filters.maxWidth && match.sizes.length < match.product.sizes.length) p.set("groesse", match.sizes[0].id);
    if (match.wood) p.set("holz", match.wood.id);
    if (filters.rent) p.set("modus", "mieten");
    return p.size ? `?${p}` : "";
}
