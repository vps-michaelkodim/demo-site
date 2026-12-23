import { type FormEvent, useState } from "react";

import { COLORS, getProduct } from "../data/products";
import { itemLabel, useCart } from "../lib/cart";
import { COUPON_CODE, formatPrice, normalizeCoupon } from "../lib/pricing";
import { Button } from "./Button";
import styles from "./CartDrawer.module.css";
import { Dialog } from "./Dialog";
import { Icon } from "./Icon";
import { PriceSummary } from "./PriceSummary";
import { ProductImage } from "./ProductImage";
import { QuantityStepper } from "./QuantityStepper";
import { ShippingProgress } from "./ShippingProgress";
import { TextField } from "./TextField";

export interface CartDrawerProps {
    open: boolean;
    onClose: () => void;
    onCheckout: () => void;
    onGoToShop: () => void;
}

export function CartDrawer({ open, onClose, onCheckout, onGoToShop }: CartDrawerProps) {
    const { items, count, totals, dispatch } = useCart();
    const [message, setMessage] = useState("");

    return (
        <Dialog open={open} onClose={onClose} title={`Warenkorb (${count})`} variant="drawer">
            {/* Content outside of an open dialog is inert, so the drawer needs its own live region. */}
            <p className="visuallyHidden" role="status">
                {message}
            </p>
            {items.length === 0 ? (
                <div className={styles.empty}>
                    <p>Hier ist weniger los als bei einer schlafenden Katze.</p>
                    <Button onClick={onGoToShop}>Zum Shop</Button>
                </div>
            ) : (
                <>
                    <div className={styles.content}>
                        <ShippingProgress missingInCents={totals.missingForFreeShipping} />
                        <ul>
                            {items.map((item) => {
                                const product = getProduct(item.productId);
                                const label = itemLabel(item);
                                return (
                                    <li key={`${item.productId}-${item.color}`} className={styles.item}>
                                        <div className={styles.thumb} style={{ background: product.tint }}>
                                            <ProductImage product={product} color={item.color} alt="" sizes="96px" />
                                        </div>
                                        <div className={styles.details}>
                                            <h3>{product.name}</h3>
                                            <p>{COLORS[item.color].name}</p>
                                            <p className={styles.price}>{formatPrice(product.priceInCents * item.quantity)}</p>
                                            <div className={styles.actions}>
                                                <QuantityStepper
                                                    value={item.quantity}
                                                    label={label}
                                                    onChange={(quantity) => {
                                                        dispatch({ ...item, type: "setQuantity", quantity });
                                                        setMessage(`${label}: Menge ${quantity}.`);
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    className={styles.remove}
                                                    aria-label={`${label} entfernen`}
                                                    onClick={(event) => {
                                                        // The button disappears with its row, so move the focus first.
                                                        event.currentTarget.closest("dialog")?.querySelector("button")?.focus();
                                                        dispatch({ ...item, type: "remove" });
                                                        setMessage(`${label} entfernt.`);
                                                    }}
                                                >
                                                    <Icon name="trash" size={22} />
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <CouponField onMessage={setMessage} />
                    </div>
                    <div className={styles.footer}>
                        <PriceSummary totals={totals} />
                        <Button fullWidth onClick={onCheckout}>
                            Zur Kasse
                        </Button>
                        <Button variant="text" fullWidth onClick={onClose}>
                            Weiter einkaufen
                        </Button>
                    </div>
                </>
            )}
        </Dialog>
    );
}

function CouponField({ onMessage }: { onMessage: (message: string) => void }) {
    const { coupon, dispatch } = useCart();
    const [input, setInput] = useState("");
    const [error, setError] = useState<string | null>(null);

    if (coupon) {
        return (
            <div className={styles.coupon}>
                <p>
                    <strong>{coupon}</strong> ist eingelöst. Du sparst 10&nbsp;%.
                </p>
                <Button
                    variant="text"
                    onClick={(event) => {
                        event.currentTarget.closest("dialog")?.querySelector("button")?.focus();
                        dispatch({ type: "setCoupon", coupon: null });
                        onMessage("Gutschein entfernt.");
                    }}
                >
                    Entfernen
                </Button>
            </div>
        );
    }

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const code = normalizeCoupon(input);
        if (code === COUPON_CODE) {
            dispatch({ type: "setCoupon", coupon: code });
            onMessage(`${code} eingelöst. Du sparst 10 Prozent.`);
        } else {
            setError(code ? `Den Code „${code}“ kennen wir nicht. In der Demo gilt ${COUPON_CODE}.` : "Gib zuerst einen Gutscheincode ein.");
        }
    };

    return (
        <form onSubmit={submit} noValidate>
            <TextField
                label="Gutscheincode"
                value={input}
                error={error}
                autoComplete="off"
                autoCapitalize="characters"
                onChange={(event) => {
                    setInput(event.target.value);
                    setError(null);
                }}
                action={
                    <Button type="submit" variant="secondary">
                        Einlösen
                    </Button>
                }
            />
        </form>
    );
}
