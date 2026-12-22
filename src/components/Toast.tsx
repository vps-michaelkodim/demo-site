import { useEffect } from "react";

import styles from "./Toast.module.css";

export interface ToastMessage {
    id: number;
    text: string;
}

export interface ToastProps {
    message: ToastMessage | null;
    actionLabel: string;
    onAction: () => void;
    onDismiss: () => void;
}

export function Toast({ message, actionLabel, onAction, onDismiss }: ToastProps) {
    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(onDismiss, 6000);
        return () => clearTimeout(timer);
    }, [message, onDismiss]);

    return (
        <div className={styles.region}>
            <div role="status">{message && <p key={message.id}>{message.text}</p>}</div>
            {message && (
                <button type="button" onClick={onAction}>
                    {actionLabel}
                </button>
            )}
        </div>
    );
}
