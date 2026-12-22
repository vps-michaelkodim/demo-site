import { formatPrice, FREE_SHIPPING_FROM_IN_CENTS } from "../lib/pricing";
import styles from "./ShippingProgress.module.css";

export function ShippingProgress({ missingInCents }: { missingInCents: number }) {
    const share = 1 - missingInCents / FREE_SHIPPING_FROM_IN_CENTS;
    return (
        <div className={styles.progress}>
            <p>{missingInCents > 0 ? `Nur noch ${formatPrice(missingInCents)} bis zum kostenlosen Versand. Miau!` : "Wir übernehmen den Versand."}</p>
            <div className={styles.track} aria-hidden="true">
                <div style={{ scale: `${share} 1` }} />
            </div>
        </div>
    );
}
