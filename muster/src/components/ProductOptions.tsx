import { Button, Checkbox, Field, RadioGroup, SegmentedControl } from "@dextinity/ui";

import { type Extra, productById } from "../data/products";
import type { Config } from "../lib/config";
import { formatPrice } from "../lib/format";
import { MaterialPicker } from "./MaterialPicker";
import styles from "./ProductOptions.module.css";

interface Props {
    config: Config;
    onChange: (config: Config) => void;
    /** Hides prices for single sizes. */
    rent?: boolean;
}

export function ProductOptions({ config, onChange, rent }: Props) {
    const product = productById(config.productId);
    const setExtra = (id: string, value: boolean | number | number[]) => onChange({ ...config, extras: { ...config.extras, [id]: value } });

    return (
        <div className={styles.root}>
            {product.sizes.length > 1 ? (
                <fieldset>
                    <legend className={styles.legend}>Größe</legend>
                    <RadioGroup
                        aria-label="Größe"
                        variant="card"
                        className={styles.sizes}
                        value={config.size}
                        onChange={(size) => onChange({ ...config, size })}
                        options={product.sizes.map((s) => ({
                            value: s.id,
                            label: s.label,
                            description: [s.seats, !rent && s.price && `ab ${formatPrice(s.price)}`, product.adjustable === "inklusive" && s.height].filter(Boolean).join(" · ") || undefined,
                        }))}
                    />
                </fieldset>
            ) : (
                <div>
                    <p className={styles.legend}>Größe</p>
                    <p className="numeric">{product.sizes[0].label}</p>
                    <p className="numeric">{product.sizes[0].seats}</p>
                </div>
            )}

            <MaterialPicker woods={product.woods} value={config.wood} onChange={(wood) => onChange({ ...config, wood })} legend="Holz" />

            {product.frames && (
                <fieldset>
                    <legend className={styles.legend}>Gestell</legend>
                    <SegmentedControl
                        aria-label="Gestell"
                        value={config.frame ?? product.frames[0].id}
                        onChange={(frame) => onChange({ ...config, frame })}
                        options={product.frames.map((f) => ({ value: f.id, label: f.name }))}
                    />
                </fieldset>
            )}

            <fieldset>
                <legend className={styles.legend}>Extras</legend>
                <div className={styles.extras}>
                    {product.extras.map((e) => (
                        <ExtraOption key={e.id} extra={e} value={config.extras[e.id]} onChange={(v) => setExtra(e.id, v)} />
                    ))}
                </div>
            </fieldset>
        </div>
    );
}

function ExtraOption({ extra, value, onChange }: { extra: Extra; value: boolean | number | number[] | undefined; onChange: (v: boolean | number | number[]) => void }) {
    if (extra.kind === "toggle") {
        return (
            <Checkbox checked={Boolean(value)} onChange={onChange}>
                {extra.label}
            </Checkbox>
        );
    }
    if (extra.kind === "count") {
        return (
            <Field label={extra.label} layout="group">
                <SegmentedControl
                    aria-label={extra.label}
                    value={String(value ?? 0)}
                    onChange={(v) => onChange(Number(v))}
                    options={Array.from({ length: extra.max + 1 }, (_, i) => ({ value: String(i), label: i === 0 ? "Keine" : String(i) }))}
                />
            </Field>
        );
    }
    const seats = Array.isArray(value) ? value : [];
    const all = Array.from({ length: extra.seats }, (_, i) => i + 1);
    const complete = seats.length === extra.seats;
    return (
        <fieldset className={styles.seats}>
            <legend>{extra.label} je Platz</legend>
            <div className={styles.seatList}>
                {all.map((n) => (
                    <Checkbox key={n} checked={seats.includes(n)} onChange={(on) => onChange(on ? [...seats, n].sort() : seats.filter((s) => s !== n))}>
                        Platz {n}
                    </Checkbox>
                ))}
            </div>
            <Button variant="text" size="small" className={styles.all} onClick={() => onChange(complete ? [] : all)} aria-label={`${extra.label}: ${complete ? "Auswahl aufheben" : "Für alle übernehmen"}`}>
                {complete ? "Auswahl aufheben" : "Für alle übernehmen"}
            </Button>
        </fieldset>
    );
}
