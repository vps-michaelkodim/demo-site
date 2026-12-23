import { useNavigate } from "react-router";

import { ButtonLink, TextLink } from "../components/ButtonLink";
import { CapacityExample } from "../components/CapacityExample";
import { Hero } from "../components/Hero";
import { Page } from "../components/Page";
import { productById } from "../data/products";
import { defaultConfig } from "../lib/config";
import { saveDraft } from "../lib/inquiry";
import styles from "./Service.module.css";

const CASES = [
    { title: "Projektbüro", text: "Das Ende steht fest. Sie brauchen zwölf Plätze für neun Monate und danach nicht mehr.", hint: "Zeitraum bekannt" },
    { title: "Umbau", text: "Ihr Büro ist für etwa ein halbes Jahr eine Baustelle. Eine Schätzung reicht uns für den Anfang.", hint: "Zeitraum geschätzt" },
    { title: "Teamaufbau", text: "Heute sind es sechs Personen. Wie viele es im nächsten Jahr sind, wissen Sie noch nicht.", hint: "Zahl der Plätze offen" },
];

const STEPS = [
    { title: "Bedarf beschreiben", text: "Wie viele Plätze brauchen Sie, ab wann und für wie lange? Offene Punkte lassen Sie offen." },
    { title: "Ausstattung abstimmen", text: "Wir klären mit Ihnen, welche Tische und Extras zu den Aufgaben passen." },
    { title: "Individuelles Angebot erhalten", text: "Sie bekommen ein Angebot für Ihre Auswahl und Ihren Zeitraum." },
];

const FAQ = [
    { q: "Was kostet die Miete?", a: "Der Preis hängt von Modell, Anzahl, Ausstattung und Zeitraum ab. Wir stellen Ihnen ein individuelles Angebot zusammen." },
    { q: "Muss ich mich schon für ein Modell entscheiden?", a: "Nein. Nennen Sie uns zunächst die Anzahl der Plätze und den geplanten Zeitraum." },
    { q: "Kann ich die Planung mit anfragen?", a: "Ja. Wählen Sie im Formular zusätzlich die Büroplanung aus." },
];

export function Rental() {
    const navigate = useNavigate();
    return (
        <Page
            title="Büromöbel für Unternehmen mieten – Muster"
            description="Sie brauchen Arbeitsplätze auf Zeit? Fragen Sie Schreibtische für Ihr Projektbüro mit passender Ausstattung und Laufzeit an."
        >
            <Hero
                crumb="Büromöbel mieten"
                title="Büromöbel auf Zeit"
                lead="Sie richten ein Projektbüro ein, überbrücken einen Umbau oder schaffen Platz für ein neues Team? Teilen Sie uns mit, wie viele Menschen ab wann einen Arbeitsplatz brauchen."
                image="miete"
            >
                <ButtonLink to="/anfrage?anliegen=miete">Miete anfragen</ButtonLink>
                <TextLink to="/schreibtische?modus=mieten">Mietmodelle ansehen</TextLink>
            </Hero>

            <section className="container chapter">
                <h2 className={styles.heading}>Wann passt Miete?</h2>
                <ul className={styles.three}>
                    {CASES.map((c) => (
                        <li key={c.title} className={styles.case}>
                            <p className={styles.hint}>{c.hint}</p>
                            <h3>{c.title}</h3>
                            <p>{c.text}</p>
                        </li>
                    ))}
                </ul>
                <div className={styles.after}>
                    <TextLink to="/anfrage?anliegen=miete">Unverbindlich anfragen</TextLink>
                </div>
            </section>

            <section className={styles.sage}>
                <div className="container">
                    <h2 className={styles.heading}>Wie viele Tische brauchen Sie?</h2>
                    <CapacityExample
                        onTake={(seats, islands) => {
                            saveDraft({ topic: "miete", seats, items: [{ config: defaultConfig(productById("P04")), quantity: islands }] });
                            navigate("/anfrage?anliegen=miete");
                        }}
                    />
                </div>
            </section>

            <section className="container chapter">
                <h2 className={styles.heading}>So läuft die Anfrage</h2>
                <ol className={`${styles.three} ${styles.steps}`}>
                    {STEPS.map((s) => (
                        <li key={s.title}>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="container chapter">
                <div className={`grid ${styles.faq}`}>
                    <h2>Häufige Fragen</h2>
                    <div>
                        {FAQ.map((f) => (
                            <details key={f.q}>
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </Page>
    );
}
