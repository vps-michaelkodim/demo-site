export interface ImageSpec {
    width: number;
    height: number;
    alt: string;
}

/**
 * All pictures of the website. Each one needs two files in src/images: `<name>.webp` and a version that is 720 px wide,
 * `<name>-720.webp`. Without the files, a labelled placeholder appears in the same format.
 */
const IMAGES = {
    "startseite": { width: 1442, height: 1030, alt: "LiftWork Pro mit rotem Notizbuch im Vordergrund und zweitem Arbeitsplatz am Fenster" },
    "miete": { width: 1664, height: 936, alt: "Drei TeamBlock-Arbeitsinseln in einem lichtdurchfluteten Projektbüro" },
    "planung": { width: 1536, height: 1024, alt: "Hände platzieren kleine Tischmodelle auf einem Bürogrundriss" },
    "unternehmen": { width: 1536, height: 1024, alt: "Verbindung von Tischbein und Platte neben Werkzeug und Holzproben" },
    "focus-one-katalog": { width: 1536, height: 1024, alt: "Focus One aus Eiche mit ausgestellten Holzbeinen und flacher Schublade" },
    "focus-one-raum": { width: 1448, height: 1086, alt: "Focus One am Fenster mit Laptop und geflochtenem Stuhl" },
    "focus-one-detail": { width: 1254, height: 1254, alt: "Geöffnete Schreibschublade unter der Eichenplatte des Focus One" },
    "liftwork-pro-katalog": { width: 1536, height: 1024, alt: "LiftWork Pro mit Eichenplatte und schwarzen höhenverstellbaren T-Beinen" },
    "liftwork-pro-raum": { width: 1448, height: 1086, alt: "LiftWork Pro mit Monitor am Fenster im hellen Studio" },
    "liftwork-pro-detail": { width: 1254, height: 1254, alt: "Bedientasten für die Höhe an der vorderen Tischkante des LiftWork Pro" },
    "cornerflow-studio-katalog": { width: 1536, height: 1024, alt: "CornerFlow Studio mit L-förmiger Ahornplatte und erhöhter Monitorablage" },
    "cornerflow-studio-raum": { width: 1448, height: 1086, alt: "CornerFlow Studio mit zwei Bildschirmen und seitlicher Arbeitsfläche" },
    "cornerflow-studio-detail": { width: 1254, height: 1254, alt: "Erhöhte Monitorablage aus Ahorn am CornerFlow Studio" },
    "teamblock-4-katalog": { width: 1536, height: 1024, alt: "TeamBlock 4 mit vier Arbeitsplätzen, grünen Filzpaneelen und zentraler Leuchte" },
    "teamblock-4-raum": { width: 1448, height: 1086, alt: "Vier Arbeitsplätze an einer TeamBlock-Insel im offenen Büro" },
    "teamblock-4-detail": { width: 1254, height: 1254, alt: "Stromanschlüsse am Mittelblock neben der Filztrennwand" },
    "manager-suite-katalog": { width: 1536, height: 1024, alt: "Manager Suite aus dunklem Nussbaum mit rechtsseitigem Schubladenblock" },
    "manager-suite-raum": { width: 1448, height: 1086, alt: "Manager Suite mit dunkler Arbeitsplatte im Einzelbüro" },
    "manager-suite-detail": { width: 1254, height: 1254, alt: "Schloss an der obersten Nussbaumschublade der Manager Suite" },
    "creative-bench-katalog": { width: 1536, height: 1024, alt: "Creative Bench mit heller Bambusplatte und schwarzen Haarnadelbeinen" },
    "creative-bench-raum": { width: 1448, height: 1086, alt: "Creative Bench als gemeinsamer Arbeitstisch im Designstudio" },
    "creative-bench-detail": { width: 1254, height: 1254, alt: "Seitliche Ablageschale an der Bambusplatte der Creative Bench" },
    // Optional: with all three wood samples, the home page lets visitors switch between them.
    "material-eiche": { width: 1400, height: 1400, alt: "Holzprobe Eiche massiv naturgeölt mit sichtbarer Kante und Maserung" },
    "material-buche": { width: 1400, height: 1400, alt: "Holzprobe Buche naturbelassen mit sichtbarer Kante und Maserung" },
    "material-esche": { width: 1400, height: 1400, alt: "Holzprobe Esche weiß lasiert mit sichtbarer Kante und Maserung" },
} satisfies Record<string, ImageSpec>;

export function imageSpec(name: string): ImageSpec {
    const spec = (IMAGES as Record<string, ImageSpec>)[name];
    if (!spec) throw new Error(`Unknown image ${name}`);
    return spec;
}

const files = import.meta.glob<string>("../images/*.webp", { eager: true, query: "?url", import: "default" });

/** The URL of a picture, or undefined while the file is missing. */
export const imageUrl = (name: string): string | undefined => files[`../images/${name}.webp`];
