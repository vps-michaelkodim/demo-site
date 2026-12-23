import { Button } from "@dextinity/ui";

import { productById } from "../data/products";
import { useStore } from "../lib/store";
import { ButtonLink } from "./ButtonLink";
import styles from "./CompareBar.module.css";

/** Stays at the bottom of the list while models are selected for the comparison. */
export function CompareBar() {
    const { compare, clearCompare } = useStore();
    if (compare.length === 0) return null;
    return (
        <section className={styles.bar} aria-label="Auswahl für den Vergleich">
            <div className={`container ${styles.inner}`}>
                <p role="status">
                    <strong>{compare.length} von 3 im Vergleich</strong>
                    <span className={styles.names}>{compare.map((id) => productById(id).name).join(", ")}</span>
                </p>
                <div className={styles.actions}>
                    <Button variant="text" onClick={clearCompare}>
                        Leeren
                    </Button>
                    {compare.length > 1 ? <ButtonLink to="/vergleich">Vergleich öffnen</ButtonLink> : <span className="label">Wählen Sie ein zweites Modell.</span>}
                </div>
            </div>
        </section>
    );
}
