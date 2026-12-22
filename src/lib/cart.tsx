import { createContext, type ReactNode, useContext, useEffect, useMemo, useReducer } from "react";

import { type ColorId, COLORS, getProduct, type ProductId, PRODUCTS } from "../data/products";
import { calculateTotals, COUPON_CODE, type Totals } from "./pricing";

export const MAX_QUANTITY = 99;
const STORAGE_KEY = "pawlab-cart";

export interface CartItem {
    productId: ProductId;
    color: ColorId;
    quantity: number;
}

export interface CartState {
    items: CartItem[];
    coupon: string | null;
}

export type CartAction =
    | { type: "add"; item: CartItem }
    | { type: "setQuantity"; productId: ProductId; color: ColorId; quantity: number }
    | { type: "remove"; productId: ProductId; color: ColorId }
    | { type: "setCoupon"; coupon: string | null }
    | { type: "clear" };

export const EMPTY_CART: CartState = { items: [], coupon: null };

const isSame = (a: Pick<CartItem, "productId" | "color">, b: Pick<CartItem, "productId" | "color">) =>
    a.productId === b.productId && a.color === b.color;

const clampQuantity = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)));

export function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "add": {
            const existing = state.items.find((item) => isSame(item, action.item));
            if (!existing) {
                return { ...state, items: [...state.items, { ...action.item, quantity: clampQuantity(action.item.quantity) }] };
            }
            const quantity = clampQuantity(existing.quantity + action.item.quantity);
            return { ...state, items: state.items.map((item) => (item === existing ? { ...item, quantity } : item)) };
        }
        case "setQuantity":
            return {
                ...state,
                items: state.items.map((item) => (isSame(item, action) ? { ...item, quantity: clampQuantity(action.quantity) } : item)),
            };
        case "remove":
            return { ...state, items: state.items.filter((item) => !isSame(item, action)) };
        case "setCoupon":
            return { ...state, coupon: action.coupon };
        case "clear":
            return EMPTY_CART;
    }
}

/** Reads a stored cart and drops everything that doesn't match the current range. */
export function parseCart(json: string | null): CartState {
    if (!json) return EMPTY_CART;
    try {
        const data = JSON.parse(json);
        const stored: CartItem[] = Array.isArray(data?.items) ? data.items : [];
        const items = stored
            .filter(
                (item) =>
                    PRODUCTS.some((product) => product.id === item?.productId) &&
                    Object.hasOwn(COLORS, item.color) &&
                    Number.isInteger(item.quantity) &&
                    item.quantity > 0,
            )
            .map(({ productId, color, quantity }) => ({ productId, color, quantity: clampQuantity(quantity) }));
        return { items, coupon: data?.coupon === COUPON_CODE ? COUPON_CODE : null };
    } catch {
        return EMPTY_CART;
    }
}

function loadCart(): CartState {
    try {
        return parseCart(localStorage.getItem(STORAGE_KEY));
    } catch {
        // Browsers can block storage, for example in private windows.
        return EMPTY_CART;
    }
}

interface CartContextValue extends CartState {
    count: number;
    totals: Totals;
    dispatch: (action: CartAction) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

interface CartProviderProps {
    children: ReactNode;
    /** Starts with this cart and doesn't touch the local storage. Used by the stories. */
    initialState?: CartState;
}

export function CartProvider({ children, initialState }: CartProviderProps) {
    const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => initial ?? loadCart());
    const persist = initialState === undefined;

    useEffect(() => {
        if (!persist) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // The cart still works without storage, it only doesn't survive a reload.
        }
    }, [state, persist]);

    const value = useMemo(
        () => ({
            ...state,
            dispatch,
            count: state.items.reduce((sum, item) => sum + item.quantity, 0),
            totals: calculateTotals(state.items, state.coupon),
        }),
        [state],
    );

    return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart needs a CartProvider");
    return context;
}

export const itemLabel = (item: Pick<CartItem, "productId" | "color">) => `${getProduct(item.productId).name} in ${COLORS[item.color].name}`;
