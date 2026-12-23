import { ButtonLink } from "../components/ButtonLink";
import { Page } from "../components/Page";

export function NotFound() {
    return (
        <Page title="Seite nicht gefunden – Muster">
            <div className="container chapter">
                <div className="stack">
                    <h1>Diese Seite gibt es nicht.</h1>
                    <p className="lead">Vielleicht hat sich die Adresse geändert. Alle Modelle finden Sie in der Übersicht.</p>
                    <div className="actions">
                        <ButtonLink to="/schreibtische">Alle Schreibtische</ButtonLink>
                        <ButtonLink to="/anfrage?anliegen=planung" variant="outlined">
                            Beratung anfragen
                        </ButtonLink>
                    </div>
                </div>
            </div>
        </Page>
    );
}
