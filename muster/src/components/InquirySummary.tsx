import { Field, IconButton, Icon, NumberInput, Select } from "@dextinity/ui";

import { productById, PRODUCTS } from "../data/products";
import { configKey, defaultConfig, describeConfig, priceOf } from "../lib/config";
import { formatPrice } from "../lib/format";
import type { InquiryItem } from "../lib/inquiry";
import { addItem, MAX_QUANTITY } from "../lib/store";
import styles from "./InquirySummary.module.css";

interface Props {
    items: InquiryItem[];
    onChange: (items: InquiryItem[]) => void;
    rent?: boolean;
}

/** The selected desks next to the form. Models can be added, changed in number, and removed. */
export function InquirySummary({ items, onChange, rent }: Props) {
    const count = items.reduce((n, i) => n + i.quantity, 0);
    return (
        <details className={styles.root} open>
            <summary>
                Ihre Auswahl <span className={styles.count}>{count}</span>
            </summary>
            {items.length === 0 && <p>Noch kein Modell gewählt. Das ist kein Muss, eine kurze Beschreibung genügt.</p>}
            <ul className={styles.list}>
                {items.map(({ config, quantity }) => {
                    const key = configKey(config);
                    const { name } = productById(config.productId);
                    return (
                        <li key={key}>
                            <div className={styles.head}>
                                <h3>{name}</h3>
                                <IconButton size="small" variant="text" color="secondary" aria-label={`${name} entfernen`} onClick={() => onChange(items.filter((i) => configKey(i.config) !== key))}>
                                    <Icon name="close" />
                                </IconButton>
                            </div>
                            <p className="label">{describeConfig(config).join(" · ")}</p>
                            <p className="label numeric">{rent ? "Miete auf Anfrage" : `Ab ${formatPrice(priceOf(config))} je Stück`}</p>
                            <div className={styles.quantity}>
                                <NumberInput
                                    aria-label={`Anzahl ${name}`}
                                    name={`menge-${key}`}
                                    value={quantity}
                                    onChange={(n) => n && onChange(items.map((i) => (configKey(i.config) === key ? { ...i, quantity: n } : i)))}
                                    min={1}
                                    max={MAX_QUANTITY}
                                    decimals={0}
                                    steppers
                                    labels={{ increment: "Mehr", decrement: "Weniger", roleDescription: "Zahlenfeld" }}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>
            <Field label="Modell hinzufügen">
                <Select
                    key={items.length}
                    name="modell"
                    placeholder="Modell auswählen"
                    value={null as string | null}
                    onChange={(id) => {
                        const product = PRODUCTS.find((p) => p.id === id);
                        if (product) onChange(addItem(items, { config: defaultConfig(product), quantity: 1 }));
                    }}
                    options={PRODUCTS.map((p) => ({ value: p.id as string, label: p.name }))}
                />
            </Field>
        </details>
    );
}
