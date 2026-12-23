import { ButtonLink, TextLink } from "../components/ButtonLink";
import { Hero } from "../components/Hero";
import { Page } from "../components/Page";
import { RoomPlan } from "../components/RoomPlan";
import { productById, productPath } from "../data/products";
import styles from "./Service.module.css";

const STEPS = [
    { title: "Bedarf", text: "Wie viele Personen sind gleichzeitig vor Ort und welche Aufgaben erledigen sie?" },
    { title: "Raum", text: "Wo liegen Fenster, Türen und Anschlüsse? Welche Wege müssen frei bleiben?" },
    { title: "Einrichtung", text: "Welche Tische, Oberflächen und Extras passen zum Alltag Ihres Teams?" },
];

export function Planning() {
    return (
        <Page
            title="Büroplanung für Einzelplätze und Teams – Muster"
            description="Besprechen Sie mit uns, welche Tische und welche Raumaufteilung zu den Aufgaben Ihres Teams passen."
        >
            <Hero
                crumb="Büroplanung"
                title="Wie soll Ihr Büro funktionieren?"
                lead="Wer braucht Ruhe? Wer arbeitet oft zusammen? Und wo breiten Sie Unterlagen aus? Solche Fragen helfen uns, aus Ihrer Fläche passende Arbeitsplätze zu machen."
                image="planung"
            >
                <ButtonLink to="/anfrage?anliegen=planung">Erstgespräch anfragen</ButtonLink>
            </Hero>

            <section className="container chapter">
                <h2 className={styles.heading}>Was wir gemeinsam klären</h2>
                <ol className={`${styles.three} ${styles.steps}`}>
                    {STEPS.map((s) => (
                        <li key={s.title}>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className={styles.sage}>
                <div className="container">
                    <h2>Ein Raum, zwei Arbeitsweisen</h2>
                    <p className={styles.intro}>Beide Räume sind gleich groß und für vier Personen eingerichtet. Der Unterschied liegt darin, wem die Fläche gehört.</p>
                    <div className={styles.two}>
                        <figure>
                            <RoomPlan variant="teamblock" />
                            <figcaption>
                                <h3>Vier eigene Plätze</h3>
                                <p>Am TeamBlock 4 hat jede Person ihre feste Fläche. Paneele gliedern die Plätze.</p>
                                <TextLink to={productPath(productById("P04"))}>TeamBlock 4 ansehen</TextLink>
                            </figcaption>
                        </figure>
                        <figure>
                            <RoomPlan variant="bench" />
                            <figcaption>
                                <h3>Eine gemeinsame Fläche</h3>
                                <p>An der großen Creative Bench teilen sich alle den Tisch und breiten Unterlagen nebeneinander aus.</p>
                                <TextLink to={`${productPath(productById("P06"))}?groesse=B240`}>Creative Bench ansehen</TextLink>
                            </figcaption>
                        </figure>
                    </div>
                    <p className="label">Schematische Beispiele, keine Raumplanung und keine bauliche Empfehlung.</p>
                </div>
            </section>

            <section className="container chapter">
                <div className="stack">
                    <h2>Was Sie schon mitbringen können</h2>
                    <p className="lead">Eine grobe Raumgröße, die Zahl der Arbeitsplätze und ein paar Sätze zum Alltag reichen für den Einstieg.</p>
                    <ButtonLink to="/anfrage?anliegen=planung">Erstgespräch anfragen</ButtonLink>
                </div>
            </section>
        </Page>
    );
}
