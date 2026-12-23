import { type Config, isValidConfig } from "./config";

export type Topic = "kauf" | "miete" | "planung" | "frage";

export const TOPICS: { value: Topic; label: string; description: string }[] = [
    { value: "kauf", label: "Möbel kaufen", description: "Angebot für einen oder mehrere Tische" },
    { value: "miete", label: "Möbel mieten", description: "Arbeitsplätze auf Zeit für Unternehmen" },
    { value: "planung", label: "Büro planen", description: "Erstgespräch zu Raum und Einrichtung" },
    { value: "frage", label: "Allgemeine Frage", description: "Alles andere rund um Muster" },
];

export interface InquiryItem {
    config: Config;
    quantity: number;
}

/** What other pages hand over to the form. */
export interface InquiryDraft {
    topic: Topic;
    items: InquiryItem[];
    seats?: number;
}

export interface InquiryValues {
    topic: Topic;
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
    seats: number | null;
    start: string;
    duration: string;
    open: boolean;
    withPlanning: boolean;
    people: number | null;
    area: number | null;
    place: string;
}

export const EMPTY_VALUES: InquiryValues = {
    topic: "kauf",
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    seats: null,
    start: "",
    duration: "",
    open: false,
    withPlanning: false,
    people: null,
    area: null,
    place: "",
};

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

/** Fields in the order in which they appear, to find the first invalid one. */
export const FIELD_ORDER: (keyof InquiryValues)[] = ["company", "seats", "start", "duration", "people", "area", "place", "message", "name", "email", "phone"];

export const usesItems = (topic: Topic) => topic === "kauf" || topic === "miete";

export function validate(v: InquiryValues, itemCount: number): InquiryErrors {
    const e: InquiryErrors = {};
    if (!v.name.trim()) e.name = "Geben Sie Ihren Namen ein.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Geben Sie eine E-Mail-Adresse ein, unter der wir Sie erreichen.";
    if (v.topic === "kauf" && itemCount === 0 && !v.message.trim()) e.message = "Beschreiben Sie kurz, was Sie suchen, oder wählen Sie ein Modell.";
    if (v.topic === "miete") {
        if (!v.company.trim()) e.company = "Geben Sie Ihre Firma ein. Wir vermieten an Unternehmen.";
        if (!v.seats && itemCount === 0) e.seats = "Geben Sie die Zahl der Plätze an oder wählen Sie ein Modell.";
        if (!v.open) {
            if (!v.start) e.start = "Wählen Sie einen Startmonat oder „Zeitraum noch offen“.";
            if (!v.duration.trim()) e.duration = "Geben Sie die Dauer an oder wählen Sie „Zeitraum noch offen“.";
        }
    }
    if (v.topic === "planung" && !v.message.trim()) e.message = "Beschreiben Sie kurz, was in Ihrem Büro passieren soll.";
    if (v.topic === "frage" && !v.message.trim()) e.message = "Schreiben Sie uns Ihre Frage.";
    return e;
}

/** Only the fields that are visible for the topic. */
export function toPayload(v: InquiryValues, items: InquiryItem[]) {
    const { topic, name, email, phone, company, message } = v;
    const base = { topic, name, email, phone, company, message };
    if (topic === "kauf") return { ...base, items };
    if (topic === "miete") {
        const period = v.open ? { open: true } : { start: v.start, duration: v.duration };
        return { ...base, items, seats: v.seats, withPlanning: v.withPlanning, ...period };
    }
    if (topic === "planung") return { ...base, people: v.people, area: v.area, place: v.place };
    return base;
}

const STORE = "muster-anfragen";
const DRAFT = "muster-anfrage-entwurf";

/** Saves the sample inquiry in this browser. Rejects if the browser refuses, for example in a full or blocked storage. */
export async function submitInquiry(payload: ReturnType<typeof toPayload>): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 700));
    const all = JSON.parse(localStorage.getItem(STORE) ?? "[]") as unknown[];
    localStorage.setItem(STORE, JSON.stringify([...all, { ...payload, createdAt: new Date().toISOString() }]));
}

/** The draft holds the selection only, never contact data. */
export function saveDraft(draft: InquiryDraft) {
    try {
        sessionStorage.setItem(DRAFT, JSON.stringify(draft));
    } catch {
        // Without storage the form starts empty.
    }
}

export function loadDraft(): InquiryDraft | null {
    try {
        const d = JSON.parse(sessionStorage.getItem(DRAFT) ?? "null") as InquiryDraft | null;
        return d && { ...d, items: d.items.filter((i) => isValidConfig(i.config) && i.quantity > 0) };
    } catch {
        return null;
    }
}

export const clearDraft = () => sessionStorage.removeItem(DRAFT);
