import { getProduct } from "../data/products";
import type { CartItem } from "./cart";

export const SHIPPING_IN_CENTS = 490;
export const FREE_SHIPPING_FROM_IN_CENTS = 3500;
export const COUPON_CODE = "MEOW10";
const COUPON_PERCENT = 10;

export interface Totals {
    subtotal: number;
    discount: number;
    /** Value of the goods after the discount. */
    goods: number;
    shipping: number;
    total: number;
    missingForFreeShipping: number;
}

export function calculateTotals(items: CartItem[], coupon: string | null): Totals {
    const subtotal = items.reduce((sum, item) => sum + getProduct(item.productId).priceInCents * item.quantity, 0);
    const discount = coupon === COUPON_CODE ? Math.round((subtotal * COUPON_PERCENT) / 100) : 0;
    const goods = subtotal - discount;
    const missingForFreeShipping = Math.max(0, FREE_SHIPPING_FROM_IN_CENTS - goods);
    const shipping = items.length === 0 || missingForFreeShipping === 0 ? 0 : SHIPPING_IN_CENTS;

    return { subtotal, discount, goods, shipping, total: goods + shipping, missingForFreeShipping };
}

export const normalizeCoupon = (input: string) => input.trim().toUpperCase();

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

export const formatPrice = (cents: number) => euro.format(cents / 100);
