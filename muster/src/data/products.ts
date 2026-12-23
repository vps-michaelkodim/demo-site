export type ProductId = "P01" | "P02" | "P03" | "P04" | "P05" | "P06";
export type WoodFamily = "Eiche" | "Buche" | "Esche" | "Nussbaum" | "Kirsche" | "Ahorn" | "Fichte" | "Bambus";
export type Shape = "gerade" | "l" | "quadratisch";

export interface Size {
    id: string;
    /** Outer width in cm; for the L shape, the main side. */
    width: number;
    depth: number;
    /** Dimensions as shown to the customer. */
    label: string;
    height: string;
    /** Set only if a purchase price is known for exactly this size. */
    price?: number;
    seats?: string;
    seatCount?: number;
}

export interface Wood {
    id: string;
    name: string;
    family: WoodFamily;
    /** Tone for the placeholder of the wood sample. */
    tone: string;
}

export type Extra =
    | { id: string; label: string; kind: "toggle" }
    | { id: string; label: string; kind: "count"; max: number }
    | { id: string; label: string; kind: "seat"; seats: number };

export interface Product {
    id: ProductId;
    slug: string;
    name: string;
    title: string;
    cardText: string;
    benefit: string;
    lead: string;
    priceFrom: number;
    group: "einzelplatz" | "team";
    /** Seats per piece; for a range, the smallest and the largest number. */
    seats: [number, number];
    adjustable: "inklusive" | "optional" | null;
    shape: Shape;
    shapeLabel: string;
    sizes: Size[];
    woods: Wood[];
    finish: string;
    frame: string;
    frames?: { id: string; name: string }[];
    extras: Extra[];
    included: string[];
    excluded: string;
    audience: string;
    /** Second fact on the card; the first one is the width. */
    fact: string;
    storage: string;
    power: string;
    heightNote?: string;
    details: { title: string; text: string }[];
    alternative: { id: ProductId; text: string };
    inquiryLabel: string;
    /** Wood shown in the pictures. */
    picturedWood: string;
    /** Optional equipment that the pictures show. */
    picturedExtra?: string;
    metaTitle: string;
    metaDescription: string;
}

const EICHE = "#CFA873";
const BUCHE = "#D9AF86";
const ESCHE = "#E6DDCD";

export const PRODUCTS: Product[] = [
    {
        id: "P01",
        slug: "focus-one",
        name: "Focus One",
        title: "Kompakter Massivholz-Schreibtisch für Homeoffice und Einzelarbeitsplätze",
        cardText: "Kompakter Massivholztisch für kleine Räume.",
        benefit: "Für kleine Räume",
        lead: "Mit 60 cm Tiefe passt der Focus One auch in kleine Arbeitszimmer. Das A-Gestell aus Holz trägt die massive Platte. Kabel verschwinden im Kanal, Stifte und Notizen auf Wunsch in einer flachen Schublade.",
        priceFrom: 399,
        group: "einzelplatz",
        seats: [1, 1],
        adjustable: null,
        shape: "gerade",
        shapeLabel: "Gerade",
        sizes: [
            { id: "F110", width: 110, depth: 60, label: "110 × 60 cm", height: "75 cm" },
            { id: "F130", width: 130, depth: 60, label: "130 × 60 cm", height: "75 cm" },
        ],
        woods: [
            { id: "eiche", name: "Eiche massiv naturgeölt", family: "Eiche", tone: EICHE },
            { id: "buche", name: "Buche naturbelassen", family: "Buche", tone: BUCHE },
            { id: "esche", name: "Esche weiß lasiert", family: "Esche", tone: ESCHE },
        ],
        finish: "Geölt oder natur, Esche weiß lasiert",
        frame: "A-Frame aus Holz",
        extras: [{ id: "schublade", label: "Flache Schreibschublade", kind: "toggle" }],
        included: ["Integrierte Steckerleiste", "Kabelkanal"],
        excluded: "Ohne Höhenverstellung, Monitorleiste, Rollen oder Beleuchtung.",
        audience: "Backoffice, HR, Verwaltung, Homeoffice, Studium und Selbstständige",
        fact: "60 cm tief",
        storage: "Schublade optional",
        power: "Integrierte Steckerleiste, Kabelkanal",
        details: [
            { title: "Kabel im Kanal", text: "Steckerleiste und Kabel liegen unter der Platte." },
            { title: "Schublade auf Wunsch", text: "Stifte und Notizen liegen griffbereit unter der Platte." },
        ],
        alternative: { id: "P02", text: "Im Sitzen und Stehen arbeiten? Der LiftWork Pro verstellt sich elektrisch." },
        inquiryLabel: "Tisch anfragen",
        picturedWood: "eiche",
        picturedExtra: "optionaler Schublade",
        metaTitle: "Focus One – Schreibtisch ab 110 cm Breite – Muster",
        metaDescription: "60 cm tief, 110 oder 130 cm breit. Wählen Sie Eiche, Buche oder Esche und fragen Sie den Focus One bei Muster an.",
    },
    {
        id: "P02",
        slug: "liftwork-pro",
        name: "LiftWork Pro",
        title: "Elektrischer Sitz-Steh-Schreibtisch für moderne Büroteams",
        cardText: "Elektrisch vom Sitzen zum Stehen wechseln.",
        benefit: "Im Sitzen und Stehen arbeiten",
        lead: "Sitzen beim Schreiben, stehen beim Telefonieren. Zwei Motoren bringen die Platte in die gewünschte Höhe. Strom und USB erreichen Sie direkt am Tisch.",
        priceFrom: 1190,
        group: "einzelplatz",
        seats: [1, 1],
        adjustable: "inklusive",
        shape: "gerade",
        shapeLabel: "Gerade",
        sizes: [
            { id: "L140", width: 140, depth: 70, label: "140 × 70 cm", height: "62–124 cm, elektrisch verstellbar" },
            { id: "L160", width: 160, depth: 80, label: "160 × 80 cm", height: "Elektrisch verstellbar" },
            { id: "L180", width: 180, depth: 80, label: "180 × 80 cm", height: "Elektrisch verstellbar" },
        ],
        woods: [
            { id: "eiche", name: "Eiche massiv geölt", family: "Eiche", tone: EICHE },
            { id: "nussbaum", name: "Nussbaum Premium", family: "Nussbaum", tone: "#7A523A" },
            { id: "kirsche", name: "Kirschholz furniert", family: "Kirsche", tone: "#AE6B42" },
        ],
        finish: "Geölt oder furniert",
        frame: "T-Frame aus Metall",
        frames: [
            { id: "schwarz", name: "Schwarz" },
            { id: "weiss", name: "Weiß" },
        ],
        extras: [
            { id: "monitorleiste", label: "Monitorleiste", kind: "toggle" },
            { id: "rollen", label: "Rollen", kind: "toggle" },
            { id: "led", label: "Unterkanten-LED", kind: "toggle" },
        ],
        included: ["Elektrische Höhenverstellung mit Dual-Motor", "Verdeckte Steckerleiste", "Induktive Ladefläche", "USB-Hub"],
        excluded: "Ohne Schubladen.",
        audience: "Projektmanagement, Entwicklung, Design und Consulting",
        fact: "elektrisch",
        storage: "Keine Schubladen",
        power: "Verdeckte Steckerleiste, USB-Hub, induktive Ladefläche",
        details: [
            { title: "Strom unter der Platte", text: "Die Steckerleiste liegt verdeckt, die Kabel bleiben aus dem Blickfeld." },
            { title: "Laden ohne Kabel", text: "Das Telefon liegt auf der induktiven Fläche, der USB-Hub ist daneben." },
        ],
        alternative: { id: "P01", text: "Weniger Platz? Der Focus One ist nur 60 cm tief." },
        inquiryLabel: "Tisch anfragen",
        picturedWood: "eiche",
        metaTitle: "LiftWork Pro – Elektrischer Sitz-Steh-Schreibtisch – Muster",
        metaDescription: "140 bis 180 cm breit, elektrisch verstellbar, mit USB und induktiver Ladefläche. Fragen Sie den LiftWork Pro bei Muster an.",
    },
    {
        id: "P04",
        slug: "teamblock-4",
        name: "TeamBlock 4",
        title: "Modulare Viererinsel für offene Büros",
        cardText: "Vier Plätze mit Strom und Netzwerk in der Mitte.",
        benefit: "Vier eigene Plätze an einer Insel",
        lead: "Vier Arbeitsplätze teilen sich einen Mittelblock mit Strom, USB und Netzwerk. Akustikpaneele gliedern die Plätze. Für einzelne Teammitglieder können Sie eine Höhenverstellung ergänzen.",
        priceFrom: 3790,
        group: "team",
        seats: [4, 4],
        adjustable: "optional",
        shape: "quadratisch",
        shapeLabel: "Quadratisch",
        sizes: [{ id: "T240", width: 240, depth: 240, label: "240 × 240 cm", height: "Auf Anfrage", seats: "4 Plätze, je 120 × 80 cm", seatCount: 4 }],
        woods: [
            { id: "eiche", name: "Eiche furniert", family: "Eiche", tone: EICHE },
            { id: "buche", name: "Buche natur", family: "Buche", tone: BUCHE },
            { id: "esche", name: "Esche weiß lackiert", family: "Esche", tone: "#EFEAE0" },
        ],
        finish: "Furniert, natur oder lackiert",
        frame: "Mittelblock-Stütze",
        extras: [
            { id: "hoehe", label: "Höhenverstellung", kind: "seat", seats: 4 },
            { id: "schublade", label: "Schublade", kind: "seat", seats: 4 },
        ],
        included: ["Steckerleisten am Mittelblock mit USB", "LED-Säule und Ambientebeleuchtung", "Akustikpaneele", "Kabelkanäle", "LAN-Hub"],
        excluded: "Ohne Monitorleisten oder Rollen.",
        audience: "Scrum-Teams, Agenturen, Callcenter, Marketing, Buchhaltung und Support",
        fact: "4 Plätze",
        storage: "Schublade je Platz optional",
        power: "Steckerleisten mit USB, LAN-Hub im Mittelblock",
        details: [
            { title: "Anschlüsse in der Mitte", text: "Strom, USB und Netzwerk kommen aus dem gemeinsamen Mittelblock." },
            { title: "Paneele zwischen den Plätzen", text: "Akustikpaneele gliedern die Insel in vier eigene Plätze." },
        ],
        alternative: { id: "P06", text: "Lieber eine offene Fläche? An der Creative Bench arbeiten bis zu vier Personen gemeinsam." },
        inquiryLabel: "Insel anfragen",
        picturedWood: "eiche",
        metaTitle: "TeamBlock 4 – Arbeitsinsel für vier Personen – Muster",
        metaDescription: "Vier Plätze auf 240 × 240 cm, mit Strom, USB und Netzwerk in der Mitte. Fragen Sie den TeamBlock 4 bei Muster an.",
    },
    {
        id: "P03",
        slug: "cornerflow-studio",
        name: "CornerFlow Studio",
        title: "L-förmiger Eckschreibtisch für mehrere Geräte",
        cardText: "Zwei Arbeitsbereiche über Eck.",
        benefit: "Arbeitsfläche über Eck",
        lead: "Auf der Hauptseite stehen die Monitore. Die zweite Fläche hält Unterlagen und Telefon in Reichweite. Für mehr Platz lässt sich die Hauptseite auf 240 cm erweitern.",
        priceFrom: 1590,
        group: "einzelplatz",
        seats: [1, 1],
        adjustable: null,
        shape: "l",
        shapeLabel: "L-Form",
        sizes: [
            { id: "C200", width: 200, depth: 160, label: "200 × 160 cm", height: "75 cm" },
            { id: "C240", width: 240, depth: 160, label: "240 × 160 cm", height: "75 cm" },
        ],
        woods: [
            { id: "ahorn", name: "Ahorn klar lackiert", family: "Ahorn", tone: "#E3CBA2" },
            { id: "fichte", name: "Fichte naturbelassen (Budgetvariante)", family: "Fichte", tone: "#E0BD82" },
            { id: "eiche", name: "Eiche geölt", family: "Eiche", tone: EICHE },
        ],
        finish: "Lackiert, natur oder geölt",
        frame: "C-Frame aus Holz",
        extras: [
            { id: "container", label: "Container", kind: "count", max: 3 },
            { id: "led", label: "LED-Ambientebeleuchtung", kind: "toggle" },
        ],
        included: ["Monitorleiste", "Integrierte 6-fach-Steckerleiste", "Whiteboard-Pad", "Kabelwanne"],
        excluded: "Ohne Höhenverstellung oder Rollen.",
        audience: "Teamleitung, Design mit zwei Monitoren, Buchhaltung, Vertrieb und Assistenz",
        fact: "L-Form",
        storage: "1 bis 3 Container optional",
        power: "Integrierte 6-fach-Steckerleiste, Kabelwanne",
        details: [
            { title: "Monitore erhöht", text: "Die Monitorleiste hält die Fläche davor frei." },
            { title: "Notizen auf dem Pad", text: "Das Whiteboard-Pad liegt auf der zweiten Fläche bereit." },
        ],
        alternative: { id: "P05", text: "Lieber eine gerade Platte? Die Manager Suite ist 90 cm tief." },
        inquiryLabel: "Tisch anfragen",
        picturedWood: "ahorn",
        metaTitle: "CornerFlow Studio – Eckschreibtisch in L-Form – Muster",
        metaDescription: "Hauptseite mit 200 oder 240 cm, zweite Seite mit 160 cm. Fragen Sie den CornerFlow Studio in Ahorn, Fichte oder Eiche an.",
    },
    {
        id: "P06",
        slug: "creative-bench",
        name: "Creative Bench",
        title: "Offene Studio-Arbeitsbank für eine bis vier Personen",
        cardText: "Eine gemeinsame Fläche für Skizzen, Modelle und Geräte.",
        benefit: "Eine Fläche fürs ganze Studio",
        lead: "Breiten Sie Moodboards, Skizzen und Geräte nebeneinander aus. Die offene Fläche bleibt frei von Schubladen. Magnetisches Zubehör und mobile Ablagen lassen sich versetzen, wenn die nächste Aufgabe mehr Platz braucht.",
        priceFrom: 890,
        group: "team",
        seats: [1, 4],
        adjustable: "optional",
        shape: "gerade",
        shapeLabel: "Gerade",
        sizes: [
            { id: "B180", width: 180, depth: 90, label: "180 × 90 cm", height: "75 cm", price: 890, seats: "1–2 Personen", seatCount: 2 },
            { id: "B240", width: 240, depth: 120, label: "240 × 120 cm", height: "75 cm", price: 1390, seats: "2–4 Personen", seatCount: 4 },
        ],
        woods: [
            { id: "bambus", name: "Bambus hell", family: "Bambus", tone: "#DDBD85" },
            { id: "eiche", name: "Eiche natur geölt", family: "Eiche", tone: EICHE },
            { id: "esche", name: "Esche lichtgrau furniert", family: "Esche", tone: "#C2BEB5" },
        ],
        finish: "Natur, geölt oder furniert",
        frame: "Hairpin- oder Studio-Frame",
        frames: [
            { id: "hairpin", name: "Hairpin" },
            { id: "studio", name: "Studio-Frame" },
        ],
        extras: [
            { id: "hoehe", label: "Manuelle Höhenverstellung", kind: "toggle" },
            { id: "strom", label: "Seitliche Steckerleisten", kind: "toggle" },
            { id: "rollen", label: "Rollen", kind: "toggle" },
            { id: "led", label: "LED-Panels", kind: "toggle" },
        ],
        included: ["Magnetisches Zubehörsystem", "Mobile Ablageboards"],
        excluded: "Ohne Monitorleiste oder Schubladen.",
        audience: "Designstudios, Agenturen, Kreativteams, Prototyping und Co-Working",
        fact: "1–4 Personen",
        storage: "Mobile Ablageboards, keine Schubladen",
        power: "Seitliche Steckerleisten optional",
        heightNote: "Mit Höhenverstellung sind 75 cm das Basismaß. Den Verstellbereich klären wir mit Ihnen.",
        details: [
            { title: "Magnetisch befestigt", text: "Stifte, Notizen und Halter hängen dort, wo Sie sie gerade brauchen." },
            { title: "Ablagen zum Versetzen", text: "Mobile Boards nehmen Material auf und machen die Fläche schnell frei." },
        ],
        alternative: { id: "P04", text: "Vier getrennte Plätze? Der TeamBlock 4 gibt jedem Teammitglied eine eigene Fläche." },
        inquiryLabel: "Tisch anfragen",
        picturedWood: "bambus",
        metaTitle: "Creative Bench – Arbeitsbank für 1 bis 4 Personen – Muster",
        metaDescription: "Offene Arbeitsfläche mit 180 oder 240 cm Breite und magnetischem Zubehör. Fragen Sie die Creative Bench bei Muster an.",
    },
    {
        id: "P05",
        slug: "manager-suite",
        name: "Manager Suite",
        title: "Großformatiger Schreibtisch für Führungskräfte",
        cardText: "Großzügiger Schreibtisch mit abschließbarem Stauraum.",
        benefit: "Platz für vertrauliche Unterlagen",
        lead: "Die 90 cm tiefe Platte bietet Platz für Bildschirm und offene Unterlagen. Dokumente verstauen Sie im abschließbaren Dreierblock. Eine verdeckte Durchführung führt die Kabel aus dem Blickfeld.",
        priceFrom: 2590,
        group: "einzelplatz",
        seats: [1, 1],
        adjustable: null,
        shape: "gerade",
        shapeLabel: "Gerade",
        sizes: [
            { id: "M200", width: 200, depth: 90, label: "200 × 90 cm", height: "75 cm" },
            { id: "M220", width: 220, depth: 90, label: "220 × 90 cm", height: "75 cm" },
        ],
        woods: [
            { id: "nussbaum", name: "Nussbaum massiv geölt", family: "Nussbaum", tone: "#7A523A" },
            { id: "raeuchereiche", name: "Räuchereiche", family: "Eiche", tone: "#5C4536" },
            { id: "esche", name: "Esche schwarz lackiert", family: "Esche", tone: "#2B2927" },
        ],
        finish: "Geölt oder lackiert, Räuchereiche auf Anfrage",
        frame: "U-Gestell aus Holz und Metall",
        extras: [{ id: "sideboard", label: "Sideboard", kind: "toggle" }],
        included: ["Abschließbarer Dreier-Schubladenblock", "Steckerleiste", "Versteckte Kabeldurchführung", "Dokumentenklappe"],
        excluded: "Ohne Höhenverstellung, Monitorleiste, Rollen oder Beleuchtung.",
        audience: "Geschäftsführung, Bereichsleitung, Consulting und Senior Management",
        fact: "abschließbar",
        storage: "Abschließbarer Dreier-Schubladenblock",
        power: "Steckerleiste, versteckte Kabeldurchführung",
        details: [
            { title: "Unterlagen unter Verschluss", text: "Der Block mit drei Schubladen lässt sich abschließen." },
            { title: "Kabel aus dem Blickfeld", text: "Die Durchführung sitzt verdeckt in der Platte." },
        ],
        alternative: { id: "P03", text: "Zwei Arbeitsseiten? Der CornerFlow Studio führt die Fläche über Eck." },
        inquiryLabel: "Tisch anfragen",
        picturedWood: "nussbaum",
        metaTitle: "Manager Suite – Schreibtisch mit abschließbarem Stauraum – Muster",
        metaDescription: "200 oder 220 cm breit, 90 cm tief, mit abschließbarem Dreierblock. Fragen Sie die Manager Suite bei Muster an.",
    },
];

export function productById(id: string): Product {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) throw new Error(`Unknown product ${id}`);
    return product;
}

export const productBySlug = (slug: string | undefined) => PRODUCTS.find((p) => p.slug === slug);

export const productPath = (product: Product) => `/schreibtische/${product.slug}`;
