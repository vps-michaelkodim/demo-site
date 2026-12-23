import { Field, Select, Switch } from "@dextinity/ui";
import { Fragment, useState } from "react";

import { type Product, productPath, type Size } from "../data/products";
import { formatPrice } from "../lib/format";
import { useMediaQuery } from "../lib/useMediaQuery";
import { ButtonLink } from "./ButtonLink";
import styles from "./ComparisonTable.module.css";
import { Picture } from "./Picture";

const ROWS: { label: string; value: (p: Product, s: Size) => string }[] = [
    { label: "Außenmaß", value: (_, s) => s.label },
    { label: "Plätze", value: (p, s) => s.seats ?? (p.seats[1] === 1 ? "1 Person" : `${p.seats[0]}–${p.seats[1]} Personen`) },
    { label: "Verstellung", value: (p, s) => (p.adjustable === "inklusive" ? s.height : p.adjustable === "optional" ? "Höhenverstellung optional" : "Keine") },
    { label: "Stauraum", value: (p) => p.storage },
    { label: "Strom", value: (p) => p.power },
    { label: "Kaufpreis je Möbelstück", value: (p, s) => `ab ${formatPrice(s.price ?? p.priceFrom)}` },
];

/** Compares two or three models. On small screens, two are visible and the second column can be switched. */
export function ComparisonTable({ products, onRemove }: { products: Product[]; onRemove?: (p: Product) => void }) {
    const small = useMediaQuery("(max-width: 767px)");
    const [onlyDifferences, setOnlyDifferences] = useState(false);
    const [sizes, setSizes] = useState<Record<string, string>>({});
    const [second, setSecond] = useState<string | null>(null);

    const other = products.slice(1).find((p) => p.id === second) ?? products[1];
    const shown = small ? [products[0], other].filter(Boolean) : products;
    const sizeFor = (p: Product) => p.sizes.find((s) => s.id === sizes[p.id]) ?? p.sizes[0];
    const rows = ROWS.map((r) => ({ label: r.label, values: shown.map((p) => r.value(p, sizeFor(p))) })).filter((r) => !onlyDifferences || new Set(r.values).size > 1);

    return (
        <div className={styles.root}>
            <div className={styles.tools}>
                <Switch checked={onlyDifferences} onChange={setOnlyDifferences}>
                    Nur Unterschiede
                </Switch>
                {small && products.length > 2 && (
                    <Field label="Zweite Spalte">
                        <Select name="spalte" value={other.id as string} onChange={setSecond} options={products.slice(1).map((p) => ({ value: p.id as string, label: p.name }))} />
                    </Field>
                )}
            </div>
            <table className={styles.table}>
                <caption className="visuallyHidden">Vergleich von {shown.map((p) => p.name).join(", ")}</caption>
                <thead>
                    <tr>
                        {!small && (
                            <td className={styles.corner}>
                                <span className="visuallyHidden">Eigenschaft</span>
                            </td>
                        )}
                        {shown.map((p) => (
                            <th key={p.id} scope="col">
                                <Picture name={`${p.slug}-katalog`} sizes="(min-width: 768px) 30vw, 50vw" decorative />
                                <span className={styles.name}>{p.name}</span>
                                {p.sizes.length > 1 ? (
                                    <Field label="Größe">
                                        <Select
                                            name={`groesse-${p.slug}`}
                                            value={sizeFor(p).id}
                                            onChange={(v) => setSizes({ ...sizes, [p.id]: v ?? p.sizes[0].id })}
                                            options={p.sizes.map((s) => ({ value: s.id, label: s.label }))}
                                        />
                                    </Field>
                                ) : (
                                    <span className={styles.single}>Eine Größe</span>
                                )}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <Fragment key={r.label}>
                            {small && (
                                <tr className={styles.labelRow}>
                                    <th colSpan={shown.length} scope="colgroup">
                                        {r.label}
                                    </th>
                                </tr>
                            )}
                            <tr className={styles.row}>
                                {!small && <th scope="row">{r.label}</th>}
                                {r.values.map((v, i) => (
                                    <td key={shown[i].id}>{v}</td>
                                ))}
                            </tr>
                        </Fragment>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        {!small && <td />}
                        {shown.map((p) => (
                            <td key={p.id}>
                                <div className={styles.actions}>
                                    <ButtonLink to={`${productPath(p)}?groesse=${sizeFor(p).id}`}>Modell wählen</ButtonLink>
                                    {onRemove && (
                                        <button type="button" onClick={() => onRemove(p)} aria-label={`${p.name} aus dem Vergleich entfernen`}>
                                            Entfernen
                                        </button>
                                    )}
                                </div>
                            </td>
                        ))}
                    </tr>
                </tfoot>
            </table>
        </div>
    );
}
