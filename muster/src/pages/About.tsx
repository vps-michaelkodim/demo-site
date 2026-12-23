import type { ReactNode } from "react";

import { ButtonLink, TextLink } from "../components/ButtonLink";
import { Hero } from "../components/Hero";
import { Page } from "../components/Page";
import { Picture } from "../components/Picture";
import { productById, productPath } from "../data/products";
import styles from "./Service.module.css";

function Chapter({ title, image, children }: { title: string; image: string; children: ReactNode }) {
    return (
        <section className="container chapter">
            <div className={`grid ${styles.chapter}`}>
                <Picture name={image} className={styles.chapterImage} />
                <div className={`stack ${styles.chapterText}`}>
                    <h2>{title}</h2>
                    {children}
                </div>
            </div>
        </section>
    );
}

export function About() {
    return (
        <Page
            title="Über Muster – Büromöbel, Vermietung und Planung"
            description="Muster stellt Büromöbel her, vermietet sie an Unternehmen und berät bei der Einrichtung. Lernen Sie Holz, Details und Räume kennen."
        >
            <Hero
                crumb="Über Muster"
                title="Wer hinter Ihrem Tisch steht"
                lead="Wir sind die Muster GmbH. Wir stellen Büromöbel her, vermieten sie an Unternehmen und beraten bei der Einrichtung. Deshalb interessiert uns schon beim ersten Gespräch, was auf Ihrem Tisch Platz finden soll."
                image="unternehmen"
            >
                <ButtonLink to="/anfrage?anliegen=frage">Kontakt aufnehmen</ButtonLink>
            </Hero>
            <Chapter title="Das Holz" image="manager-suite-detail">
                <p>Eiche, Esche oder Nussbaum? Wie ein Tisch wirkt, hängt auch davon ab, ob Sie die Maserung sehen oder eine lackierte Oberfläche wählen.</p>
                <TextLink to="/schreibtische">Modelle entdecken</TextLink>
            </Chapter>
            <Chapter title="Das Detail" image="teamblock-4-detail">
                <p>
                    Beim Focus One läuft das Kabel unter der Platte. Beim TeamBlock 4 treffen sich die Anschlüsse in der Mitte. Die passende Lösung hängt davon ab, wie viele Menschen
                    den Tisch nutzen.
                </p>
                <div className="actions">
                    <TextLink to={productPath(productById("P01"))}>Focus One ansehen</TextLink>
                    <TextLink to={productPath(productById("P04"))}>TeamBlock 4 ansehen</TextLink>
                </div>
            </Chapter>
            <Chapter title="Der Raum" image="teamblock-4-raum">
                <p>Ein einzelner Arbeitsplatz muss in eine Nische passen. Bei vier Plätzen kommen die Wege zwischen den Tischen dazu. Beides besprechen wir mit Ihnen.</p>
                <TextLink to="/bueroplanung">Büro planen</TextLink>
            </Chapter>
        </Page>
    );
}
