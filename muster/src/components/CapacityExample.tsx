import { Button, Field, NumberInput } from "@dextinity/ui";
import { useState } from "react";

import { describeCapacity, islandsFor, MAX_SEATS } from "../lib/capacity";
import styles from "./CapacityExample.module.css";

/** Counts whole TeamBlock 4 islands for a number of seats. Nothing is handed over until the button is pressed. */
export function CapacityExample({ onTake }: { onTake: (seats: number, islands: number) => void }) {
    const [seats, setSeats] = useState<number | null>(12);
    const wanted = seats && seats > 0 ? Math.min(seats, MAX_SEATS) : null;
    const { islands, offered } = islandsFor(wanted ?? 1);

    return (
        <div className={styles.root}>
            <div className={styles.input}>
                <Field label="Gewünschte Plätze" description={`1 bis ${MAX_SEATS}`}>
                    <NumberInput
                        name="plaetze"
                        value={seats}
                        onChange={setSeats}
                        min={1}
                        max={MAX_SEATS}
                        decimals={0}
                        steppers
                        labels={{ increment: "Mehr", decrement: "Weniger", roleDescription: "Zahlenfeld" }}
                    />
                </Field>
            </div>
            <div className={styles.result}>
                <p className={styles.sum} role="status">
                    {wanted ? describeCapacity(wanted) : "Geben Sie die Zahl der Plätze ein."}
                </p>
                {wanted && (
                    <div className={styles.islands} aria-hidden="true">
                        {Array.from({ length: Math.min(islands, 12) }, (_, i) => (
                            <span key={i} className={styles.island}>
                                {Array.from({ length: 4 }, (_, s) => (
                                    <span key={s} className={i * 4 + s < wanted ? styles.taken : styles.free} />
                                ))}
                            </span>
                        ))}
                        {islands > 12 && <span className="label">+ {islands - 12} weitere</span>}
                    </div>
                )}
                <p className="label">Beispiel mit vier Plätzen pro Insel. Die Raumaufteilung prüfen wir gemeinsam.</p>
                <Button disabled={!wanted} onClick={() => wanted && onTake(wanted, offered / 4)}>
                    In Anfrage übernehmen
                </Button>
            </div>
        </div>
    );
}
