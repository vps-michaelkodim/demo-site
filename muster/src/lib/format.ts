const euro = new Intl.NumberFormat("de-AT", { useGrouping: true });

/** Austrian price notation without cents, for example "€ 1.190,–". */
export function formatPrice(amount: number): string {
    // de-AT groups with a narrow space in newer ICU versions; the brand uses a dot.
    return `€ ${euro.format(amount).replace(/[\s\u00a0\u202f]/g, ".")},–`;
}
