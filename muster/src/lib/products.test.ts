import { describe, expect, it } from "vitest";

import { productById, PRODUCTS } from "../data/products";
import { describeCapacity } from "./capacity";
import { configKey, defaultConfig, describeConfig, isValidConfig, priceOf, sizeOf } from "./config";
import { cardFacts, cardPrice, findProducts, modelSearch, parseFilters, toParams } from "./filters";
import { formatPrice } from "./format";

const find = (query: string) => findProducts(parseFilters(new URLSearchParams(query)));
const ids = (query: string) => find(query).map((m) => m.product.id);

describe("filters", () => {
    it("shows all models in the chosen order without filters", () => {
        expect(ids("")).toEqual(["P01", "P02", "P04", "P03", "P06", "P05"]);
    });

    it("finds only the Focus One in 110 cm for a width of 120 cm", () => {
        const [match, ...others] = find("breite=120");
        expect(others).toEqual([]);
        expect(match.product.name).toBe("Focus One");
        expect(cardFacts(match)[0]).toBe("110 × 60 cm");
        expect(modelSearch(match, parseFilters(new URLSearchParams("breite=120")))).toBe("?groesse=F110");
    });

    it("shows size, persons, and price of the same bench size", () => {
        const bench = find("breite=180&einsatz=team").find((m) => m.product.id === "P06");
        expect(bench && [...cardFacts(bench), cardPrice(bench)]).toEqual(["180 × 90 cm", "1–2 Personen", 890]);
    });

    it("sorts by price only for buying", () => {
        expect(ids("sortierung=preis")).toEqual(["P01", "P06", "P02", "P03", "P05", "P04"]);
        expect(ids("sortierung=preis&modus=mieten")).toEqual(ids(""));
    });

    it("keeps the filters in the URL and ignores unknown values", () => {
        const query = "einsatz=team&hoehe=verstellbar&breite=200&holz=eiche&form=gerade&modus=mieten&sortierung=preis";
        expect(toParams(parseFilters(new URLSearchParams(query))).toString()).toBe(query);
        expect(toParams(parseFilters(new URLSearchParams("einsatz=x&breite=abc&holz=gold"))).toString()).toBe("");
    });
});

describe("configuration", () => {
    it("changes dimensions, persons, and price of the Creative Bench together", () => {
        const config = defaultConfig(productById("P06"));
        expect([sizeOf(config).label, sizeOf(config).seats, priceOf(config)]).toEqual(["180 × 90 cm", "1–2 Personen", 890]);
        const large = { ...config, size: "B240" };
        expect([sizeOf(large).label, sizeOf(large).seats, priceOf(large)]).toEqual(["240 × 120 cm", "2–4 Personen", 1390]);
    });

    it("keeps the starting price for sizes without their own price", () => {
        expect(priceOf(defaultConfig(productById("P01"), { size: "F130" }))).toBe(399);
    });

    it("describes extras per seat", () => {
        const config = { ...defaultConfig(productById("P04")), extras: { hoehe: [3, 1], schublade: [1, 2, 3, 4] } };
        expect(describeConfig(config)).toEqual(["240 × 240 cm", "Eiche furniert", "Höhenverstellung an Platz 1, 3", "Schublade an allen Plätzen"]);
    });

    it("treats equal configurations as equal", () => {
        const base = defaultConfig(productById("P02"));
        expect(configKey({ ...base, extras: { led: true, rollen: true, monitorleiste: false } })).toBe(configKey({ ...base, extras: { rollen: true, led: true } }));
    });

    it("rejects stored data that no longer matches a product", () => {
        const base = defaultConfig(productById("P02"));
        expect(isValidConfig(base)).toBe(true);
        expect(isValidConfig({ ...base, size: "X" })).toBe(false);
        expect(isValidConfig({ ...base, productId: "P99" })).toBe(false);
        expect(isValidConfig(null)).toBe(false);
    });

    it("offers a size, a wood, and the pictured wood for every product", () => {
        for (const p of PRODUCTS) {
            expect(isValidConfig(defaultConfig(p))).toBe(true);
            expect(p.woods.map((w) => w.id)).toContain(p.picturedWood);
        }
    });
});

describe("capacity", () => {
    it.each([
        [12, "3 Inseln · 12 Plätze"],
        [4, "1 Insel · 4 Plätze"],
        [7, "2 Inseln · 8 Plätze · 1 Platz frei"],
        [9, "3 Inseln · 12 Plätze · 3 Plätze frei"],
    ])("rounds %i seats up to whole islands", (seats, text) => expect(describeCapacity(seats)).toBe(text));
});

it("formats prices in Austrian notation", () => {
    expect([399, 1190, 3790].map(formatPrice)).toEqual(["€ 399,–", "€ 1.190,–", "€ 3.790,–"]);
});
