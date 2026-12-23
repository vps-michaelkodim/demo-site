import { ToastViewport, useToasts } from "@dextinity/ui";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";

import type { ProductId } from "../data/products";
import { type Config, configKey, isValidConfig } from "./config";

export interface SavedItem {
    config: Config;
    quantity: number;
}

export const MAX_COMPARE = 3;
export const MAX_QUANTITY = 99;

const SAVED = "muster-merkliste";
const COMPARE = "muster-vergleich";

const clamp = (n: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.round(n) || 1));

/** Adds an item, or raises the quantity if the same configuration is already there. */
export function addItem(items: SavedItem[], item: SavedItem): SavedItem[] {
    const key = configKey(item.config);
    const known = items.some((i) => configKey(i.config) === key);
    return known
        ? items.map((i) => (configKey(i.config) === key ? { ...i, quantity: clamp(i.quantity + item.quantity) } : i))
        : [...items, { ...item, quantity: clamp(item.quantity) }];
}

/** Replaces the item with the given key and merges it if the new configuration already exists. */
export function replaceItem(items: SavedItem[], key: string, item: SavedItem): SavedItem[] {
    const index = items.findIndex((i) => configKey(i.config) === key);
    if (index < 0) return addItem(items, item);
    const rest = items.filter((_, i) => i !== index);
    if (rest.some((i) => configKey(i.config) === configKey(item.config))) return addItem(rest, item);
    return items.map((i, n) => (n === index ? { ...item, quantity: clamp(item.quantity) } : i));
}

interface Store {
    items: SavedItem[];
    count: number;
    add: (item: SavedItem) => void;
    replace: (key: string, item: SavedItem) => void;
    setQuantity: (key: string, quantity: number) => void;
    remove: (key: string) => void;
    compare: ProductId[];
    toggleCompare: (id: ProductId) => void;
    clearCompare: () => void;
    notify: (message: string, action?: { label: string; onClick: () => void }) => void;
}

const Context = createContext<Store | null>(null);

function read<T>(key: string, valid: (v: unknown) => v is T): T[] {
    try {
        const data: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
        return Array.isArray(data) ? data.filter(valid) : [];
    } catch {
        return [];
    }
}

const isItem = (v: unknown): v is SavedItem => Boolean(v) && isValidConfig((v as SavedItem).config) && (v as SavedItem).quantity > 0;
const isId = (v: unknown): v is ProductId => typeof v === "string" && /^P0[1-6]$/.test(v);

function usePersisted<T>(key: string, initial: () => T[]) {
    const state = useState(initial);
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(state[0]));
        } catch {
            // The list then lives only as long as the page.
        }
    }, [key, state[0]]);
    return state;
}

export function StoreProvider({ children, initialItems, initialCompare }: { children: ReactNode; initialItems?: SavedItem[]; initialCompare?: ProductId[] }) {
    const [items, setItems] = usePersisted<SavedItem>(SAVED, () => initialItems ?? read(SAVED, isItem));
    const [compare, setCompare] = usePersisted<ProductId>(COMPARE, () => initialCompare ?? read(COMPARE, isId).slice(0, MAX_COMPARE));
    const { toasts, add: addToast, dismiss } = useToasts();

    const notify = useCallback<Store["notify"]>((message, action) => void addToast({ message, action, color: "success", duration: action ? 8000 : 5000 }), [addToast]);

    const store = useMemo<Store>(
        () => ({
            items,
            count: items.reduce((n, i) => n + i.quantity, 0),
            add: (item) => setItems((all) => addItem(all, item)),
            replace: (key, item) => setItems((all) => replaceItem(all, key, item)),
            setQuantity: (key, quantity) => setItems((all) => all.map((i) => (configKey(i.config) === key ? { ...i, quantity: clamp(quantity) } : i))),
            remove: (key) => {
                const index = items.findIndex((i) => configKey(i.config) === key);
                const removed = items[index];
                if (!removed) return;
                setItems((all) => all.filter((i) => configKey(i.config) !== key));
                notify("Tisch entfernt.", {
                    label: "Rückgängig",
                    onClick: () => setItems((all) => (all.some((i) => configKey(i.config) === key) ? all : [...all.slice(0, index), removed, ...all.slice(index)])),
                });
            },
            compare,
            toggleCompare: (id) => {
                if (compare.includes(id)) setCompare(compare.filter((c) => c !== id));
                else if (compare.length >= MAX_COMPARE) notify(`Sie vergleichen schon ${MAX_COMPARE} Modelle. Entfernen Sie zuerst eines.`);
                else setCompare([...compare, id]);
            },
            clearCompare: () => setCompare([]),
            notify,
        }),
        [items, compare, notify, setItems, setCompare],
    );

    return (
        <Context value={store}>
            {children}
            <ToastViewport toasts={toasts} onDismiss={dismiss} labels={{ region: "Meldungen" }} />
        </Context>
    );
}

export function useStore(): Store {
    const store = useContext(Context);
    if (!store) throw new Error("useStore needs a StoreProvider");
    return store;
}
