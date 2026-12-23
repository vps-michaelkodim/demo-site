import { useState } from "react";
import { Navigate, useLocation, useNavigate, useSearchParams } from "react-router";

import { ButtonLink } from "../components/ButtonLink";
import { Crumbs } from "../components/Crumbs";
import { InquiryForm } from "../components/InquiryForm";
import { Page } from "../components/Page";
import { clearDraft, loadDraft, type Topic, TOPICS } from "../lib/inquiry";
import styles from "./Compare.module.css";

export function Inquiry() {
    const [params, setParams] = useSearchParams();
    const navigate = useNavigate();
    const [draft] = useState(loadDraft);
    const topic: Topic = TOPICS.find((t) => t.value === params.get("anliegen"))?.value ?? draft?.topic ?? "kauf";

    return (
        <Page title="Anfrage – Muster">
            <div className={`container ${styles.root}`}>
                <Crumbs items={[{ label: "Anfrage" }]} />
                <h1>Was planen Sie?</h1>
                <p className="lead">Wählen Sie Ihr Anliegen. Wenn noch Details offen sind, beschreiben Sie einfach, was Sie schon wissen.</p>
                <InquiryForm
                    draft={draft}
                    topic={topic}
                    onTopicChange={(t) => setParams({ anliegen: t }, { replace: true })}
                    onSuccess={() => {
                        clearDraft();
                        navigate("/anfrage/danke", { state: { sent: true }, replace: true });
                    }}
                />
            </div>
        </Page>
    );
}

export function Thanks() {
    const { state } = useLocation();
    // The confirmation exists only after an inquiry was saved.
    if (!(state as { sent?: boolean } | null)?.sent) return <Navigate to="/anfrage" replace />;
    return (
        <Page title="Vielen Dank – Muster">
            <div className="container chapter">
                <div className="stack">
                    <h1>Vielen Dank für Ihre Anfrage.</h1>
                    <p className="lead">Ihre Beispielanfrage wurde gespeichert. Es wurde keine E-&#8288;Mail verschickt.</p>
                    <ButtonLink to="/">Zur Startseite</ButtonLink>
                </div>
            </div>
        </Page>
    );
}
