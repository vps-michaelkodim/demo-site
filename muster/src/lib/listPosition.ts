const KEY = "muster-auswahl";

/** Remembers the filters and the scroll position of the list, for the way back from a model. */
export function saveListPosition(search: string) {
    try {
        sessionStorage.setItem(KEY, JSON.stringify({ search, y: window.scrollY }));
    } catch {
        // The way back then leads to the start of the full list.
    }
}

export function listPosition(): { search: string; y: number } {
    try {
        const p = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as { search: string; y: number } | null;
        if (p && typeof p.search === "string" && typeof p.y === "number") return p;
    } catch {
        // Fall through to the full list.
    }
    return { search: "", y: 0 };
}
