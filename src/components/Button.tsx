import type { ComponentProps } from "react";

import styles from "./Button.module.css";

export interface ButtonProps extends ComponentProps<"button"> {
    /** `primary` is dark, `secondary` has an outline, `text` looks like a link. */
    variant?: "primary" | "secondary" | "text";
    fullWidth?: boolean;
}

export function Button({ variant = "primary", fullWidth, className = "", type = "button", ...props }: ButtonProps) {
    return <button {...props} type={type} className={`${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ""} ${className}`} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & Pick<ButtonProps, "variant">) {
    return <a {...props} className={`${styles.button} ${styles[variant]} ${className}`} />;
}
