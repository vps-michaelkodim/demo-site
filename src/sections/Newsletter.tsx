import { type FormEvent, useState } from "react";

import { Button } from "../components/Button";
import { TextField } from "../components/TextField";
import { imageUrl } from "../data/products";
import { validateEmail } from "../lib/validation";
import styles from "./Newsletter.module.css";

export function Newsletter() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [done, setDone] = useState(false);

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const problem = validateEmail(email);
        setError(problem);
        setDone(!problem);
        if (!problem) setEmail("");
    };

    return (
        <section className={styles.newsletter} aria-labelledby="newsletter-title">
            <div className={styles.text}>
                <h2 id="newsletter-title">Post für Katzenmenschen.</h2>
                <p className={styles.lead}>Neue Spielzeuge, exklusive Angebote und gelegentlich ein ziemlich gutes Katzenfoto.</p>
                <form onSubmit={submit} noValidate>
                    <TextField
                        label="E-Mail-Adresse"
                        type="email"
                        autoComplete="email"
                        value={email}
                        error={error}
                        onChange={(event) => {
                            setEmail(event.target.value);
                            setError(null);
                            setDone(false);
                        }}
                        action={<Button type="submit">Anmelden</Button>}
                    />
                    <p className={styles.note}>Demo – deine Adresse wird nicht gespeichert.</p>
                    <p role="status" className={styles.success}>
                        {done && "Miau! So würde deine Anmeldung aussehen."}
                    </p>
                </form>
            </div>
            <div className={styles.cat}>
                <img
                    srcSet={`${imageUrl("newsletter-cat-sm")} 500w, ${imageUrl("newsletter-cat")} 1000w`}
                    sizes="(min-width: 60rem) 44vw, 90vw"
                    src={imageUrl("newsletter-cat")}
                    alt="Eine orangefarbene Katze schaut über den unteren Rand"
                    width={1000}
                    height={700}
                    loading="lazy"
                />
            </div>
        </section>
    );
}
