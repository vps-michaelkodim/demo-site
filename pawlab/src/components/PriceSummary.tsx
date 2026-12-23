import { COUPON_CODE, formatPrice, type Totals } from "../lib/pricing";
import styles from "./PriceSummary.module.css";

export function PriceSummary({ totals }: { totals: Totals }) {
    return (
        <dl className={styles.summary}>
            <div>
                <dt>Zwischensumme</dt>
                <dd>{formatPrice(totals.subtotal)}</dd>
            </div>
            {totals.discount > 0 && (
                <div>
                    <dt>Rabatt ({COUPON_CODE})</dt>
                    <dd>−{formatPrice(totals.discount)}</dd>
                </div>
            )}
            <div>
                <dt>Versand</dt>
                <dd>{totals.shipping > 0 ? formatPrice(totals.shipping) : "kostenlos"}</dd>
            </div>
            <div className={styles.total}>
                <dt>Gesamt</dt>
                <dd>{formatPrice(totals.total)}</dd>
            </div>
        </dl>
    );
}
