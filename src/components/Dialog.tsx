import { type ReactNode, useEffect, useId, useRef } from "react";

import styles from "./Dialog.module.css";
import { Icon } from "./Icon";

export interface DialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    /** Hides the title bar text visually when the content shows its own heading. */
    hideTitle?: boolean;
    variant?: "modal" | "drawer" | "small";
    children: ReactNode;
}

/**
 * Wraps the native dialog element. The browser handles the focus trap, the Escape key,
 * and the return of the focus to the element that opened the dialog.
 */
export function Dialog({ open, onClose, title, hideTitle, variant = "modal", children }: DialogProps) {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            className={`${styles.dialog} ${styles[variant]}`}
            aria-labelledby={titleId}
            // Escape goes through the parent, so that the focus only returns after the state has changed.
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            // The close event arrives late. Ignore it when the parent has already closed this dialog.
            onClose={() => open && onClose()}
            onClick={(event) => event.target === ref.current && onClose()}
        >
            {open && (
                <div className={styles.panel}>
                    <div className={`${styles.bar} ${hideTitle ? styles.floating : ""}`}>
                        <h2 id={titleId} className={hideTitle ? "visuallyHidden" : styles.title}>
                            {title}
                        </h2>
                        <button type="button" className={styles.close} onClick={onClose} aria-label="Schließen">
                            <Icon name="close" />
                        </button>
                    </div>
                    {children}
                </div>
            )}
        </dialog>
    );
}
