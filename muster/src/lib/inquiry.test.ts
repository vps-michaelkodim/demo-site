import { describe, expect, it } from "vitest";

import { productById } from "../data/products";
import { configKey, defaultConfig } from "./config";
import { EMPTY_VALUES, type InquiryValues, toPayload, validate } from "./inquiry";
import { addItem, replaceItem } from "./store";

const values = (v: Partial<InquiryValues>): InquiryValues => ({ ...EMPTY_VALUES, name: "Alex Beispiel", email: "alex@example.com", ...v });
const item = { config: defaultConfig(productById("P01")), quantity: 2 };

describe("validate", () => {
    it("accepts planning and questions without a product", () => {
        expect(validate(values({ topic: "planung", message: "Neues Büro" }), 0)).toEqual({});
        expect(validate(values({ topic: "frage", message: "Eine Frage" }), 0)).toEqual({});
    });

    it("accepts a purchase with a model or a description", () => {
        expect(validate(values({ topic: "kauf" }), 1)).toEqual({});
        expect(validate(values({ topic: "kauf", message: "Zwei Tische" }), 0)).toEqual({});
        expect(Object.keys(validate(values({ topic: "kauf" }), 0))).toEqual(["message"]);
    });

    it("requires a period for renting unless it is open", () => {
        const rent = { topic: "miete", company: "Beispiel GmbH", seats: 12 } as const;
        expect(Object.keys(validate(values(rent), 0))).toEqual(["start", "duration"]);
        expect(validate(values({ ...rent, open: true }), 0)).toEqual({});
    });

    it("requires a name and a valid e-mail address", () => {
        expect(Object.keys(validate(values({ topic: "frage", message: "?", name: " ", email: "alex@" }), 0))).toEqual(["name", "email"]);
    });
});

describe("toPayload", () => {
    it("leaves out fields that belong to another topic", () => {
        const all = values({ seats: 12, start: "2027-01", duration: "9 Monate", people: 5, area: 80, place: "Musterstadt" });
        expect(toPayload({ ...all, topic: "frage" }, [item])).not.toHaveProperty("items");
        expect(toPayload({ ...all, topic: "kauf" }, [item])).not.toHaveProperty("seats");
        expect(toPayload({ ...all, topic: "miete", open: true }, [item])).not.toHaveProperty("start");
        expect(toPayload({ ...all, topic: "planung" }, [item])).toMatchObject({ people: 5, area: 80, place: "Musterstadt" });
    });
});

describe("saved desks", () => {
    const other = { config: { ...item.config, size: "F130" }, quantity: 1 };

    it("adds up equal configurations and keeps different ones apart", () => {
        expect(addItem([item], item)).toEqual([{ ...item, quantity: 4 }]);
        expect(addItem([item], other)).toHaveLength(2);
        expect(addItem([item], { ...item, quantity: 500 })[0].quantity).toBe(99);
    });

    it("replaces an edited desk in place and merges it with an equal one", () => {
        const changed = { config: { ...item.config, wood: "buche" }, quantity: 3 };
        expect(replaceItem([item, other], configKey(item.config), changed)).toEqual([changed, other]);
        expect(replaceItem([item, other], configKey(item.config), { ...other, quantity: 2 })).toEqual([{ ...other, quantity: 3 }]);
    });
});
