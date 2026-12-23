export const SEATS_PER_ISLAND = 4;
export const MAX_SEATS = 400;

/** Rounds up to whole TeamBlock 4 islands. */
export function islandsFor(seats: number) {
    const wanted = Math.min(MAX_SEATS, Math.max(1, Math.round(seats)));
    const islands = Math.ceil(wanted / SEATS_PER_ISLAND);
    const offered = islands * SEATS_PER_ISLAND;
    return { islands, offered, free: offered - wanted };
}

export function describeCapacity(seats: number): string {
    const { islands, offered, free } = islandsFor(seats);
    return [
        `${islands} ${islands === 1 ? "Insel" : "Inseln"}`,
        `${offered} Plätze`,
        free > 0 && `${free} ${free === 1 ? "Platz" : "Plätze"} frei`,
    ]
        .filter(Boolean)
        .join(" · ");
}
