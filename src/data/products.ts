export const COLORS = {
    tangerine: { name: "Tangerine", value: "#FF572F" },
    lavender: { name: "Lavender", value: "#B49CFF" },
    lime: { name: "Lime", value: "#C6EE3A" },
    ocean: { name: "Ocean", value: "#2F8FE8" },
    bubblegum: { name: "Bubblegum", value: "#FF86BE" },
} as const;

export type ColorId = keyof typeof COLORS;
export const COLOR_IDS = Object.keys(COLORS) as ColorId[];

export type ProductId = "roller" | "spring" | "ufo" | "snack" | "bob" | "playbox";

export interface Product {
    id: ProductId;
    number: string;
    name: string;
    teaser: string;
    description: string;
    priceInCents: number;
    defaultColor: ColorId;
    /** Pastel background of the product card. */
    tint: string;
    badge?: string;
    contains?: ProductId[];
}

export const PRODUCTS: Product[] = [
    {
        id: "roller",
        number: "01",
        name: "The Roller",
        teaser: "Ein Ball im Ball. Außen rollt das Gitter, innen kullert der zweite Ball mit.",
        description:
            "Das offene Gitter lässt sich gut mit der Pfote angeln, der innere Ball bleibt dabei immer knapp unerreichbar. Kullert auf Parkett hörbar, auf Teppich diskret.",
        priceInCents: 790,
        defaultColor: "lavender",
        tint: "#F0F9C4",
        badge: "Bestseller",
    },
    {
        id: "spring",
        number: "02",
        name: "Spring Thing",
        teaser: "Eine flexible Spirale zum Anstupsen, Jagen und Herumtragen.",
        description:
            "Springt nach jedem Stups in eine andere Richtung und ist leicht genug, um stolz durch die Wohnung getragen zu werden. Meistens dorthin, wo du gerade gehst.",
        priceInCents: 590,
        defaultColor: "ocean",
        tint: "#FFDFD3",
    },
    {
        id: "ufo",
        number: "03",
        name: "UFO",
        teaser: "Ein flacher Kreisel, der bei jedem Schubs die Richtung wechseln kann.",
        description:
            "Steht nie ganz still und nie ganz gerade. Ein Schubs am Rand reicht, dann dreht das UFO seine Runden und landet dort, wo niemand damit gerechnet hat.",
        priceInCents: 890,
        defaultColor: "lime",
        tint: "#E5DCFF",
    },
    {
        id: "snack",
        number: "04",
        name: "Snack Attack",
        teaser: "Ein rollender Spender, aus dem beim Spielen Leckerlis purzeln.",
        description:
            "Durch die große Öffnung befüllen, auf den Boden legen, Abstand halten. Beim Rollen fällt ab und zu ein Leckerli heraus. Wie oft, entscheidet der Ehrgeiz deiner Katze.",
        priceInCents: 1490,
        defaultColor: "tangerine",
        tint: "#D8EBFA",
    },
    {
        id: "bob",
        number: "05",
        name: "Wobble Bob",
        teaser: "Ein Stehaufmännchen mit Katzenohren. Ein Stups und Bob wackelt los.",
        description:
            "Bob gibt nie auf. Egal, wie oft er umgeworfen wird, er steht wieder da und schaut freundlich. Manche Katzen respektieren das. Die meisten versuchen es noch einmal.",
        priceInCents: 1290,
        defaultColor: "bubblegum",
        tint: "#DDF3DC",
    },
    {
        id: "playbox",
        number: "06",
        name: "The Playbox",
        teaser: "Drei Spielideen in einer Box. Mit The Roller, Spring Thing und UFO.",
        description:
            "Alles für den ersten Spieleabend in einer Lieferung. Die gewählte Farbe gilt für alle drei Teile. Der Karton gehört erfahrungsgemäß ohnehin zum Lieferumfang.",
        priceInCents: 1990,
        defaultColor: "tangerine",
        tint: "#FFEDBF",
        contains: ["roller", "spring", "ufo"],
    },
];

export const getProduct = (id: ProductId): Product => PRODUCTS.find((product) => product.id === id)!;

export type ProductView = "front" | "detail";

export const imageUrl = (name: string) => `${import.meta.env.BASE_URL}images/${name}.webp`;

export const productImageName = (id: ProductId, color: ColorId, view: ProductView = "front") =>
    `${id}-${color}${view === "detail" ? "-detail" : ""}`;

export const productAlt = (product: Product, color: ColorId, view: ProductView = "front") =>
    view === "detail" ? `${product.name} in ${COLORS[color].name}, Nahaufnahme der Druckschichten` : `${product.name} in ${COLORS[color].name}`;
