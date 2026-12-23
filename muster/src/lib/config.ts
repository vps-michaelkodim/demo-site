import { type Extra, type Product, productById, type ProductId } from "../data/products";

/** One configured desk. Extras hold a flag, a count, or the seats (1 to 4) that get the extra. */
export interface Config {
    productId: ProductId;
    size: string;
    wood: string;
    frame?: string;
    extras: Record<string, boolean | number | number[]>;
}

export function defaultConfig(product: Product, overrides: { size?: string | null; wood?: string | null } = {}): Config {
    return {
        productId: product.id,
        size: product.sizes.find((s) => s.id === overrides.size)?.id ?? product.sizes[0].id,
        wood: product.woods.find((w) => w.id === overrides.wood)?.id ?? product.woods[0].id,
        frame: product.frames?.[0].id,
        extras: {},
    };
}

export const sizeOf = (config: Config) => {
    const { sizes } = productById(config.productId);
    return sizes.find((s) => s.id === config.size) ?? sizes[0];
};

export const woodOf = (config: Config) => {
    const { woods } = productById(config.productId);
    return woods.find((w) => w.id === config.wood) ?? woods[0];
};

/**
 * The known "from" price of the configuration. It changes with the size only if that size has its own price;
 * surcharges are unknown and never added up.
 */
export const priceOf = (config: Config) => sizeOf(config).price ?? productById(config.productId).priceFrom;

function describeExtra(extra: Extra, value: boolean | number | number[] | undefined): string | null {
    if (extra.kind === "toggle") return value ? extra.label : null;
    if (extra.kind === "count") return typeof value === "number" && value > 0 ? `${value} × ${extra.label}` : null;
    if (!Array.isArray(value) || value.length === 0) return null;
    return value.length === extra.seats ? `${extra.label} an allen Plätzen` : `${extra.label} an Platz ${[...value].sort().join(", ")}`;
}

export function describeConfig(config: Config): string[] {
    const product = productById(config.productId);
    return [
        sizeOf(config).label,
        woodOf(config).name,
        product.frames && `Gestell ${product.frames.find((f) => f.id === config.frame)?.name}`,
        ...product.extras.map((e) => describeExtra(e, config.extras[e.id])),
    ].filter((v): v is string => Boolean(v));
}

/** Equal configurations have equal keys, no matter in which order the extras were chosen. */
export function configKey(config: Config): string {
    const extras = Object.entries(config.extras)
        .filter(([, v]) => (Array.isArray(v) ? v.length > 0 : Boolean(v)))
        .map(([k, v]) => `${k}=${Array.isArray(v) ? [...v].sort().join("+") : v}`)
        .sort();
    return [config.productId, config.size, config.wood, config.frame ?? "", ...extras].join("|");
}

/** Drops anything from stored data that no longer matches a product. */
export function isValidConfig(value: unknown): value is Config {
    if (!value || typeof value !== "object") return false;
    const c = value as Config;
    try {
        const p = productById(c.productId);
        return p.sizes.some((s) => s.id === c.size) && p.woods.some((w) => w.id === c.wood) && Boolean(c.extras) && typeof c.extras === "object";
    } catch {
        return false;
    }
}
