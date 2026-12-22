import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";

import { COLORS, getProduct, imageUrl } from "../data/products";
import { useCart } from "../lib/cart";
import { formatPrice } from "../lib/pricing";
import { type Address, type AddressErrors, EMPTY_ADDRESS, EXAMPLE_ADDRESS, validateAddress } from "../lib/validation";
import { Button } from "./Button";
import styles from "./Checkout.module.css";
import { Dialog } from "./Dialog";
import { PriceSummary } from "./PriceSummary";
import { ProductImage } from "./ProductImage";
import { TextField } from "./TextField";

export type CheckoutStep = "address" | "shipping" | "review" | "done";

const STEPS: { id: CheckoutStep; label: string }[] = [
    { id: "address", label: "Lieferdaten" },
    { id: "shipping", label: "Versand" },
    { id: "review", label: "Bestellübersicht" },
];

const SHIPPING_METHODS = {
    home: { label: "Hauszustellung", text: "Direkt an deine Wohnungstür." },
    station: { label: "Abholstation", text: "Zum Abholen in deiner Nähe." },
};

type ShippingMethod = keyof typeof SHIPPING_METHODS;

export interface CheckoutProps {
    open: boolean;
    onClose: () => void;
    onGoToShop: () => void;
    /** Starts with this step and the example address. Used by the stories. */
    initialStep?: CheckoutStep;
}

export function Checkout({ open, onClose, onGoToShop, initialStep = "address" }: CheckoutProps) {
    const { items, totals, dispatch } = useCart();
    const [step, setStep] = useState<CheckoutStep>(initialStep);
    const [address, setAddress] = useState<Address>(initialStep === "address" ? EMPTY_ADDRESS : EXAMPLE_ADDRESS);
    const [method, setMethod] = useState<ShippingMethod>("home");

    const leave = (then: () => void) => {
        if (step === "done") setStep("address");
        then();
    };

    const finish = () => {
        dispatch({ type: "clear" });
        setAddress(EMPTY_ADDRESS);
        setMethod("home");
        setStep("done");
    };

    return (
        <Dialog open={open} onClose={() => leave(onClose)} title="Testbestellung" hideTitle={step === "done"}>
            {step === "done" ? (
                <Success onGoToShop={() => leave(onGoToShop)} />
            ) : (
                <div className={styles.checkout}>
                    <ol className={styles.steps} aria-label="Schritte">
                        {STEPS.map(({ id, label }) => (
                            <li key={id} aria-current={id === step ? "step" : undefined}>
                                {label}
                            </li>
                        ))}
                    </ol>
                    {step === "address" && <AddressStep address={address} onChange={setAddress} onNext={() => setStep("shipping")} />}
                    {step === "shipping" && (
                        <form
                            className={styles.step}
                            onSubmit={(event) => {
                                event.preventDefault();
                                setStep("review");
                            }}
                        >
                            <StepTitle>Wie soll dein Paket ankommen?</StepTitle>
                            <fieldset className={styles.methods}>
                                <legend className="visuallyHidden">Versandart</legend>
                                {(Object.keys(SHIPPING_METHODS) as ShippingMethod[]).map((id) => (
                                    <label key={id}>
                                        <input type="radio" name="shipping" checked={method === id} onChange={() => setMethod(id)} />
                                        <span>
                                            <strong>{SHIPPING_METHODS[id].label}</strong>
                                            {SHIPPING_METHODS[id].text}
                                        </span>
                                        <span>{totals.shipping > 0 ? formatPrice(totals.shipping) : "kostenlos"}</span>
                                    </label>
                                ))}
                            </fieldset>
                            <Actions onBack={() => setStep("address")}>Weiter zur Übersicht</Actions>
                        </form>
                    )}
                    {step === "review" && (
                        <form
                            className={styles.step}
                            onSubmit={(event) => {
                                event.preventDefault();
                                finish();
                            }}
                        >
                            <StepTitle>Passt alles?</StepTitle>
                            <ul className={styles.items}>
                                {items.map((item) => {
                                    const product = getProduct(item.productId);
                                    return (
                                        <li key={`${item.productId}-${item.color}`}>
                                            <div style={{ background: product.tint }}>
                                                <ProductImage product={product} color={item.color} alt="" sizes="64px" />
                                            </div>
                                            <p>
                                                <strong>
                                                    {item.quantity} × {product.name}
                                                </strong>
                                                {COLORS[item.color].name}
                                            </p>
                                            <p>{formatPrice(product.priceInCents * item.quantity)}</p>
                                        </li>
                                    );
                                })}
                            </ul>
                            <div className={styles.overview}>
                                <div>
                                    <h3>Lieferung</h3>
                                    <p>
                                        {address.firstName} {address.lastName}
                                        <br />
                                        {address.street}
                                        <br />
                                        {address.zip} {address.city}, Österreich
                                        <br />
                                        {address.email}
                                    </p>
                                    <p>{SHIPPING_METHODS[method].label}</p>
                                </div>
                                <PriceSummary totals={totals} />
                            </div>
                            <Actions onBack={() => setStep("shipping")}>Testbestellung abschließen</Actions>
                        </form>
                    )}
                </div>
            )}
        </Dialog>
    );
}

/** Takes the focus, so that keyboard and screen reader users start at the top of each step. */
function StepTitle({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLHeadingElement>(null);
    useEffect(() => {
        ref.current?.focus();
        ref.current?.closest("dialog")?.scrollTo(0, 0);
    }, []);
    return (
        <h3 ref={ref} tabIndex={-1} className={styles.title}>
            {children}
        </h3>
    );
}

function Actions({ onBack, children }: { onBack?: () => void; children: ReactNode }) {
    return (
        <div className={styles.actions}>
            <Button type="submit">{children}</Button>
            {onBack && (
                <Button variant="text" onClick={onBack}>
                    Zurück
                </Button>
            )}
        </div>
    );
}

interface AddressStepProps {
    address: Address;
    onChange: (address: Address) => void;
    onNext: () => void;
}

function AddressStep({ address, onChange, onNext }: AddressStepProps) {
    const form = useRef<HTMLFormElement>(null);
    const [errors, setErrors] = useState<AddressErrors>({});

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const found = validateAddress(address);
        setErrors(found);
        const first = Object.keys(found)[0];
        if (first) form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
        else onNext();
    };

    const field = (name: keyof Address) => ({
        name,
        value: address[name],
        error: errors[name],
        onChange: (event: { target: { value: string } }) => {
            onChange({ ...address, [name]: event.target.value });
            setErrors({ ...errors, [name]: undefined });
        },
    });

    return (
        <form ref={form} className={styles.step} onSubmit={submit} noValidate>
            <StepTitle>Wo wohnt die Katze?</StepTitle>
            <div className={styles.example}>
                <p>Das ist eine Demo. Deine Eingaben werden weder verschickt noch gespeichert.</p>
                <Button
                    variant="secondary"
                    onClick={() => {
                        onChange(EXAMPLE_ADDRESS);
                        setErrors({});
                    }}
                >
                    Beispieldaten einfüllen
                </Button>
            </div>
            <div className={styles.fields}>
                <TextField label="Vorname" autoComplete="given-name" {...field("firstName")} />
                <TextField label="Nachname" autoComplete="family-name" {...field("lastName")} />
                <TextField label="E-Mail-Adresse" type="email" autoComplete="email" className={styles.wide} {...field("email")} />
                <TextField label="Straße und Hausnummer" autoComplete="street-address" className={styles.wide} {...field("street")} />
                <TextField label="PLZ" inputMode="numeric" autoComplete="postal-code" {...field("zip")} />
                <TextField label="Ort" autoComplete="address-level2" {...field("city")} />
            </div>
            <p>Lieferung nur innerhalb Österreichs.</p>
            <Actions>Weiter zum Versand</Actions>
        </form>
    );
}

function Success({ onGoToShop }: { onGoToShop: () => void }) {
    return (
        <div className={styles.success}>
            <img src={imageUrl("success-cat")} alt="Eine zufriedene Katze hält einen lilafarbenen Roller in den Pfoten" width={900} height={900} />
            <div>
                <StepTitle>Deine Katze wird dich lieben. Zumindest für fünf Minuten.</StepTitle>
                <p>Demo abgeschlossen. Es wurde nichts bestellt oder verrechnet.</p>
                <Button onClick={onGoToShop}>Zurück zum Shop</Button>
            </div>
        </div>
    );
}
