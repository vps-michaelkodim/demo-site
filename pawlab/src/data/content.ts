export interface Review {
    name: string;
    age: string;
    role: string;
    stars: number;
    quote: string;
    image: string;
    alt: string;
    background: string;
}

export const REVIEWS: Review[] = [
    {
        name: "Oskar",
        age: "4 Jahre",
        role: "Professioneller Kartontester",
        stars: 5,
        quote: "Habe die Verpackung geliebt. Das Spielzeug überraschenderweise auch.",
        image: "oskar",
        alt: "Oskar, eine grau-weiße Katze, sitzt in einem Karton",
        background: "var(--color-lime)",
    },
    {
        name: "Luna",
        age: "2 Jahre",
        role: "Nachtaktive Produkttesterin",
        stars: 5,
        quote: "Um 03:47 Uhr getestet. Hervorragende Akustik auf Parkett.",
        image: "luna",
        alt: "Luna, eine schwarze Katze mit weit geöffneten gelben Augen",
        background: "var(--color-lavender)",
    },
    {
        name: "Herbert",
        age: "7 Jahre",
        role: "Senior Product Manager",
        stars: 4,
        quote: "Ein Stern Abzug. Mein Mensch hat es unter dem Sofa hervorgeholt.",
        image: "herbert",
        alt: "Herbert, eine cremefarbene Katze mit Krawatte und halb geschlossenen Augen",
        background: "#FFB59F",
    },
];

export const FAQ = [
    {
        question: "Aus welchem Material besteht das Spielzeug?",
        answer: "Für die Entwürfe verwenden wir 3D-Druckfilament. Die genaue Materialauswahl ist noch offen.",
    },
    {
        question: "Wie wird das Spielzeug hergestellt?",
        answer: "Am Anfang steht ein digitales Modell. Der Drucker baut daraus Schicht für Schicht die fertige Form auf.",
    },
    {
        question: "Wie reinige ich die Produkte?",
        answer: "Die Pflege hängt vom Material ab. Für die gezeigten Prototypen gibt es noch keine geprüfte Pflegeanleitung.",
    },
    {
        question: "Was muss ich beim Spielen beachten?",
        answer: "Die gezeigten Produkte sind Entwürfe. Ihre Eignung als Katzenspielzeug wurde noch nicht geprüft.",
    },
    {
        question: "Wie lange dauert die Lieferung?",
        answer: "In diesem Demo-Shop kannst du den Bestellablauf ausprobieren. Es wird kein Paket verschickt.",
    },
    {
        question: "Kann ich mir eine eigene Farbe wünschen?",
        answer: "Im Shop kannst du zwischen fünf Farben wählen. Sonderfarben sind in der Demo nicht verfügbar.",
    },
];

export const INFO_PAGES = {
    contact: {
        label: "Kontakt",
        text: "PAWLAB ist ein erfundenes Studio. Deshalb gibt es hier weder Telefonnummer noch E-Mail-Adresse. Die Katzen wären ohnehin nicht rangegangen.",
    },
    social: {
        label: "Social Media",
        text: "In einem echten Shop stünden hier die Profile von PAWLAB. Für die Demo haben wir keine angelegt.",
    },
    imprint: {
        label: "Impressum",
        text: "Dieser Onepager ist eine Demo. Unternehmen, Produkte, Preise und Bewertungen sind erfunden. Vor einem echten Verkauf gehört hier ein vollständiges Impressum hin.",
    },
    privacy: {
        label: "Datenschutz",
        text: "Die Demo verschickt keine Eingaben. Dein Browser merkt sich lokal nur Produktvarianten, Mengen und den Gutscheincode, damit der Warenkorb ein Neuladen übersteht. Lieferdaten und E-Mail-Adresse werden nicht gespeichert.",
    },
    shipping: {
        label: "Versand",
        text: "In der Demo kostet der Versand innerhalb Österreichs 4,90 € und entfällt ab 35 € Warenwert nach Rabatt. Verschickt wird nichts.",
    },
    returns: {
        label: "Rückgabe",
        text: "Weil nichts bestellt wird, gibt es auch nichts zurückzugeben. In einem echten Shop stünden hier Widerrufsrecht und Rückgabebedingungen.",
    },
} as const;

export type InfoPageId = keyof typeof INFO_PAGES;
