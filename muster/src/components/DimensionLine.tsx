import styles from "./DimensionLine.module.css";

/** The horizontal line with two short ends, taken from the logo. The measure is always readable as text. */
export function DimensionLine({ label, width = "100%", className }: { label: string; width?: string; className?: string }) {
    return (
        <div className={[styles.root, className].filter(Boolean).join(" ")} style={{ width }}>
            <span className={styles.line} aria-hidden="true" />
            <span className={styles.label}>{label}</span>
        </div>
    );
}
