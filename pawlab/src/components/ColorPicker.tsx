import { type CSSProperties, useId } from "react";

import { COLOR_IDS, type ColorId, COLORS } from "../data/products";
import styles from "./ColorPicker.module.css";
import { Icon } from "./Icon";

export interface ColorPickerProps {
    value: ColorId;
    onChange: (color: ColorId) => void;
    /** Named in the legend for screen readers, because a page can hold several pickers. */
    productName: string;
}

export function ColorPicker({ value, onChange, productName }: ColorPickerProps) {
    const name = useId();
    return (
        <fieldset className={styles.picker}>
            <legend>
                <span className="visuallyHidden">{productName}: </span>
                Farbe <strong>{COLORS[value].name}</strong>
            </legend>
            <div className={styles.swatches}>
                {COLOR_IDS.map((id) => (
                    <label key={id} className={styles.swatch} style={{ "--swatch": COLORS[id].value } as CSSProperties} title={COLORS[id].name}>
                        <input type="radio" name={name} value={id} checked={id === value} onChange={() => onChange(id)} aria-label={COLORS[id].name} />
                        <Icon name="check" size={18} />
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
