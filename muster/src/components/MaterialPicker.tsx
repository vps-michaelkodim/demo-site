import type { CSSProperties } from "react";
import { useId } from "react";

import type { Wood } from "../data/products";
import styles from "./MaterialPicker.module.css";

interface Props {
    woods: Wood[];
    value: string;
    onChange: (id: string) => void;
    legend: string;
    hideLegend?: boolean;
}

/** Wood samples with their names. The tone is a placeholder until pictures of the real samples exist. */
export function MaterialPicker({ woods, value, onChange, legend, hideLegend }: Props) {
    const name = useId();
    return (
        <fieldset className={styles.root}>
            <legend className={hideLegend ? "visuallyHidden" : styles.legend}>{legend}</legend>
            {woods.map((w) => (
                <label key={w.id} className={styles.option}>
                    <input type="radio" name={name} value={w.id} checked={w.id === value} onChange={() => onChange(w.id)} />
                    <span className={styles.sample} style={{ "--tone": w.tone } as CSSProperties} aria-hidden="true" />
                    <span>{w.name}</span>
                </label>
            ))}
        </fieldset>
    );
}
