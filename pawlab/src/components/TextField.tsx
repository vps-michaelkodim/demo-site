import { type ComponentProps, type ReactNode, useId } from "react";

import styles from "./TextField.module.css";

export interface TextFieldProps extends Omit<ComponentProps<"input">, "id"> {
    label: string;
    error?: string | null;
    /** Placed next to the input, for example a button. */
    action?: ReactNode;
}

export function TextField({ label, error, action, className = "", ...props }: TextFieldProps) {
    const id = useId();
    return (
        <div className={`${styles.field} ${className}`}>
            <label htmlFor={id}>{label}</label>
            <div className={styles.row}>
                <input {...props} id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
                {action}
            </div>
            <p id={`${id}-error`} className={styles.error} role="alert">
                {error}
            </p>
        </div>
    );
}
