import { MAX_QUANTITY } from "../lib/cart";
import { Icon } from "./Icon";
import styles from "./QuantityStepper.module.css";

export interface QuantityStepperProps {
    value: number;
    onChange: (quantity: number) => void;
    /** Completes the button labels, for example "UFO in Lime". */
    label: string;
}

export function QuantityStepper({ value, onChange, label }: QuantityStepperProps) {
    return (
        <div className={styles.stepper} role="group" aria-label={`Menge, ${label}`}>
            <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={`Menge verringern, ${label}`}>
                <Icon name="minus" size={18} />
            </button>
            <output>{value}</output>
            <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_QUANTITY} aria-label={`Menge erhöhen, ${label}`}>
                <Icon name="plus" size={18} />
            </button>
        </div>
    );
}
