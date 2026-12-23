import type { ReactNode } from "react";

import { ButtonLink } from "../components/ButtonLink";
import { Crumbs } from "../components/Crumbs";
import { Page } from "../components/Page";
import { CHATBOT } from "../lib/chatbot";
import styles from "./Legal.module.css";

function Legal({ title, children }: { title: string; children: ReactNode }) {
    return (
        <Page title={`${title} – Muster`}>
            <div className={`container ${styles.root}`}>
                <Crumbs items={[{ label: title }]} />
                <h1>{title}</h1>
                {children}
                <div>
                    <ButtonLink to="/">Zur Startseite</ButtonLink>
                </div>
            </div>
        </Page>
    );
}

const Placeholder = ({ children }: { children: ReactNode }) => <p className={styles.placeholder}>Platzhalter: {children}</p>;

export function Imprint() {
    return (
        <Legal title="Impressum">
            <p>Muster GmbH ist eine fiktive Marke. Diese Website ist eine Demo, hier wird nichts verkauft oder vermietet.</p>
            <Placeholder>Adresse, Kontakt, Firmenbuchnummer, UID-Nummer und Offenlegung ergänzen, bevor die Website öffentlich genutzt wird.</Placeholder>
        </Legal>
    );
}

export function Privacy() {
    return (
        <Legal title="Datenschutz">
            <h2>Was diese Demo speichert</h2>
            <p>Merkliste, Vergleich und Beispielanfragen liegen nur im Speicher Ihres Browsers. Sie werden nicht übertragen. Über die Browsereinstellungen können Sie sie jederzeit löschen.</p>
            <p>Bitte verwenden Sie im Anfrageformular nur Beispieldaten.</p>
            {CHATBOT && (
                <>
                    <h2>KI-Chatbot</h2>
                    <p>Der Chatbot wird erst geladen, wenn Sie ihn öffnen. Ihre Nachrichten gehen dann an den AI Hub, der die Antworten erstellt. Geben Sie dort keine vertraulichen Daten ein.</p>
                </>
            )}
            <Placeholder>Vollständige Datenschutzerklärung ergänzen, bevor die Website öffentlich genutzt wird.</Placeholder>
        </Legal>
    );
}
