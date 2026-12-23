import { Banner, Button, Checkbox, Field, Input, NumberInput, RadioGroup, Select, Textarea } from "@dextinity/ui";
import { type FormEvent, type ReactNode, useMemo, useRef, useState } from "react";

import {
    EMPTY_VALUES,
    FIELD_ORDER,
    type InquiryDraft,
    type InquiryErrors,
    type InquiryItem,
    type InquiryValues,
    submitInquiry,
    type Topic,
    toPayload,
    TOPICS,
    usesItems,
    validate,
} from "../lib/inquiry";
import styles from "./InquiryForm.module.css";
import { InquirySummary } from "./InquirySummary";

interface Props {
    draft: InquiryDraft | null;
    topic: Topic;
    onTopicChange: (topic: Topic) => void;
    onSuccess: () => void;
    /** Replaced in Storybook to show the states. */
    submit?: typeof submitInquiry;
}

const month = new Intl.DateTimeFormat("de-AT", { month: "long", year: "numeric" });
const numberLabels = { increment: "Mehr", decrement: "Weniger", roleDescription: "Zahlenfeld" };

function nextMonths(count: number) {
    const now = new Date();
    return Array.from({ length: count }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
        return { value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, label: month.format(d) };
    });
}

export function InquiryForm({ draft, topic, onTopicChange, onSuccess, submit = submitInquiry }: Props) {
    const [input, setInput] = useState<InquiryValues>({ ...EMPTY_VALUES, seats: draft?.seats ?? null });
    const [items, setItems] = useState<InquiryItem[]>(draft?.items ?? []);
    const [errors, setErrors] = useState<InquiryErrors>({});
    const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
    const sending = useRef(false);
    const months = useMemo(() => nextMonths(18), []);

    const values = { ...input, topic };
    const set = <K extends keyof InquiryValues>(key: K, value: InquiryValues[K]) => {
        setInput((v) => ({ ...v, [key]: value }));
        setErrors((e) => ({ ...e, [key]: undefined }));
    };
    const field = (key: keyof InquiryValues, label: ReactNode, required = false) => ({
        label,
        required,
        controlId: `feld-${key}`,
        state: errors[key] ? ("error" as const) : undefined,
        validationMessage: errors[key],
        labels: { required: "Pflichtfeld" },
    });

    const send = async (event?: FormEvent) => {
        event?.preventDefault();
        if (sending.current) return;
        const found = validate(values, items.length);
        setErrors(found);
        const first = FIELD_ORDER.find((k) => found[k]);
        if (first) {
            document.getElementById(`feld-${first}`)?.focus();
            return;
        }
        sending.current = true;
        setStatus("sending");
        try {
            await submit(toPayload(values, items));
            onSuccess();
        } catch {
            setStatus("failed");
        } finally {
            sending.current = false;
        }
    };

    const rent = topic === "miete";
    const messageRequired = topic === "planung" || topic === "frage" || (topic === "kauf" && items.length === 0);
    const messageLabel = topic === "planung" ? "Was soll in Ihrem Büro passieren?" : topic === "frage" ? "Ihre Frage" : "Nachricht";

    return (
        <form noValidate onSubmit={send} className={usesItems(topic) ? `${styles.form} ${styles.withItems}` : styles.form}>
            <section className={styles.topic} aria-labelledby="anliegen">
                <h2 id="anliegen">Ihr Anliegen</h2>
                <RadioGroup
                    aria-labelledby="anliegen"
                    name="anliegen"
                    variant="card"
                    className={styles.topics}
                    value={topic}
                    onChange={(t) => {
                        setErrors({});
                        onTopicChange(t);
                    }}
                    options={TOPICS}
                />
            </section>

            {usesItems(topic) && (
                <aside className={styles.summary}>
                    <InquirySummary
                        items={items}
                        rent={rent}
                        onChange={(next) => {
                            setItems(next);
                            setErrors((e) => ({ ...e, seats: undefined, message: undefined }));
                        }}
                    />
                </aside>
            )}

            <section className={styles.section} aria-labelledby="details">
                <h2 id="details">Was wir wissen sollten</h2>
                <div className={styles.fields}>
                    <Field {...field("company", "Firma", rent)} className={styles.full}>
                        <Input name="organization" autoComplete="organization" value={values.company} onChange={(e) => set("company", e.target.value)} />
                    </Field>
                    {rent && (
                        <>
                            <Field {...field("seats", "Plätze", items.length === 0)} className={styles.half}>
                                <NumberInput name="plaetze" min={1} max={999} decimals={0} steppers labels={numberLabels} value={values.seats} onChange={(n) => set("seats", n)} />
                            </Field>
                            <div className={styles.full}>
                                <Checkbox
                                    checked={values.open}
                                    onChange={(open) => {
                                        set("open", open);
                                        setErrors((e) => ({ ...e, start: undefined, duration: undefined }));
                                    }}
                                >
                                    Zeitraum noch offen
                                </Checkbox>
                            </div>
                            {!values.open && (
                                <>
                                    <Field {...field("start", "Startmonat", true)}>
                                        <Select name="start" placeholder="Monat auswählen" value={values.start || null} onChange={(v) => set("start", v ?? "")} options={months} />
                                    </Field>
                                    <Field {...field("duration", "Dauer", true)}>
                                        <Input name="dauer" placeholder="z. B. 9 Monate" value={values.duration} onChange={(e) => set("duration", e.target.value)} />
                                    </Field>
                                </>
                            )}
                            <div className={styles.full}>
                                <Checkbox checked={values.withPlanning} onChange={(v) => set("withPlanning", v)}>
                                    Büroplanung mit anfragen
                                </Checkbox>
                            </div>
                        </>
                    )}
                    {topic === "planung" && (
                        <>
                            <Field {...field("people", "Anzahl Personen")}>
                                <NumberInput name="personen" min={1} max={9999} decimals={0} steppers labels={numberLabels} value={values.people} onChange={(n) => set("people", n)} />
                            </Field>
                            <Field {...field("area", "Fläche in m²")}>
                                <NumberInput name="flaeche" min={1} max={99999} decimals={0} labels={numberLabels} value={values.area} onChange={(n) => set("area", n)} />
                            </Field>
                            <Field {...field("place", "Ort")} className={styles.full}>
                                <Input name="ort" autoComplete="address-level2" value={values.place} onChange={(e) => set("place", e.target.value)} />
                            </Field>
                        </>
                    )}
                    <Field {...field("message", messageLabel, messageRequired)} layout="stacked" className={styles.full}>
                        <Textarea name="nachricht" rows={5} value={values.message} onChange={(e) => set("message", e.target.value)} />
                    </Field>
                </div>
            </section>

            <section className={styles.section} aria-labelledby="kontakt">
                <h2 id="kontakt">So erreichen wir Sie</h2>
                <div className={styles.fields}>
                    <Field {...field("name", "Name", true)} className={styles.full}>
                        <Input name="name" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} />
                    </Field>
                    <Field {...field("email", "E-Mail", true)}>
                        <Input name="email" type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />
                    </Field>
                    <Field {...field("phone", "Telefon (optional)")}>
                        <Input name="tel" type="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} />
                    </Field>
                </div>
                <p className={styles.demo}>Demo – bitte nur Beispieldaten verwenden. Es wird keine E-&#8288;Mail verschickt.</p>
                <div role="alert">
                    {status === "failed" && (
                        <Banner color="error" className={styles.failed}>
                            Ihre Anfrage konnte nicht gespeichert werden. Ihre Angaben sind noch da.
                        </Banner>
                    )}
                </div>
                <div>
                    <Button type="submit" disabled={status === "sending"} focusableWhenDisabled>
                        {status === "sending" ? "Wird gesendet …" : status === "failed" ? "Erneut versuchen" : "Anfrage senden"}
                    </Button>
                </div>
            </section>
        </form>
    );
}
