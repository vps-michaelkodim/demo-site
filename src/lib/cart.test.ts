import { describe, expect, it } from "vitest";

import { type CartItem, cartReducer, EMPTY_CART, parseCart } from "./cart";
import { calculateTotals, formatPrice } from "./pricing";

const playbox = (quantity: number): CartItem => ({ productId: "playbox", color: "lime", quantity });

describe("calculateTotals", () => {
    it("matches the example from the briefing", () => {
        expect(calculateTotals([playbox(2)], "MEOW10")).toMatchObject({ subtotal: 3980, discount: 398, goods: 3582, shipping: 0, total: 3582 });
        expect(calculateTotals([playbox(1)], "MEOW10")).toMatchObject({ goods: 1791, shipping: 490, total: 2281 });
    });

    it("decides on free shipping by the value after the discount", () => {
        // 35,70 € before the discount, 32,13 € after it.
        const items: CartItem[] = [
            { productId: "snack", color: "lime", quantity: 1 },
            { productId: "bob", color: "lime", quantity: 1 },
            { productId: "roller", color: "lime", quantity: 1 },
        ];
        expect(calculateTotals(items, null)).toMatchObject({ subtotal: 3570, shipping: 0 });
        expect(calculateTotals(items, "MEOW10")).toMatchObject({ goods: 3213, shipping: 490, missingForFreeShipping: 287 });
    });

    it("rounds the discount to full cents", () => {
        const items: CartItem[] = [{ productId: "spring", color: "lime", quantity: 1 }];
        expect(calculateTotals(items, "MEOW10").discount).toBe(59);
    });

    it("charges nothing for an empty cart", () => {
        expect(calculateTotals([], "MEOW10").total).toBe(0);
    });
});

describe("cartReducer", () => {
    it("merges the same variant and keeps other colors apart", () => {
        let state = cartReducer(EMPTY_CART, { type: "add", item: playbox(1) });
        state = cartReducer(state, { type: "add", item: playbox(2) });
        state = cartReducer(state, { type: "add", item: { ...playbox(1), color: "ocean" } });
        expect(state.items).toEqual([playbox(3), { ...playbox(1), color: "ocean" }]);
    });

    it("removes only the given variant", () => {
        const state = { items: [playbox(1), { ...playbox(1), color: "ocean" as const }], coupon: null };
        expect(cartReducer(state, { type: "remove", productId: "playbox", color: "lime" }).items).toHaveLength(1);
    });
});

describe("parseCart", () => {
    it("restores valid items and drops everything else", () => {
        const json = JSON.stringify({
            items: [playbox(2), { productId: "laser", color: "lime", quantity: 1 }, { ...playbox(1), color: "toString" }, { ...playbox(1), quantity: -1 }, null],
            coupon: "FREE",
        });
        expect(parseCart(json)).toEqual({ items: [playbox(2)], coupon: null });
    });

    it("survives broken JSON", () => {
        expect(parseCart("{")).toEqual(EMPTY_CART);
    });
});

it("formats prices like the briefing", () => {
    expect(formatPrice(790)).toBe("7,90\u00a0€");
});
