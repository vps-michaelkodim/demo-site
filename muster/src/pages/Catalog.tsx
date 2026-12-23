import { Button, Field, FilterChip, Icon, SegmentedControl, Select } from "@dextinity/ui";
import { useState } from "react";
import { useSearchParams } from "react-router";

import { ButtonLink } from "../components/ButtonLink";
import { CompareBar } from "../components/CompareBar";
import { Crumbs } from "../components/Crumbs";
import { Page } from "../components/Page";
import { ProductCard } from "../components/ProductCard";
import { type Filters, findProducts, parseFilters, SHAPES, toParams, WIDTHS, WOOD_FAMILIES } from "../lib/filters";
import { saveListPosition } from "../lib/listPosition";
import styles from "./Catalog.module.css";

const ANY = "alle";

export function Catalog() {
    const [params, setParams] = useSearchParams();
    const filters = parseFilters(params);
    const [more, setMore] = useState(Boolean(filters.maxWidth || filters.wood || filters.shape));
    const matches = findProducts(filters);

    const update = (change: Partial<Filters>) => setParams(toParams({ ...filters, ...change }), { replace: true, preventScrollReset: true });
    const reset = () => setParams(toParams({ rent: filters.rent, sort: filters.sort }), { replace: true });

    const active = [
        filters.use && { label: filters.use === "team" ? "Team" : "Einzelplatz", clear: { use: undefined } },
        filters.adjustable && { label: "Höhenverstellbar", clear: { adjustable: undefined } },
        filters.maxWidth && { label: `Bis ${filters.maxWidth} cm breit`, clear: { maxWidth: undefined } },
        filters.wood && { label: filters.wood, clear: { wood: undefined } },
        filters.shape && { label: SHAPES.find((s) => s.value === filters.shape)?.label ?? "", clear: { shape: undefined } },
    ].filter((f) => f !== undefined && f !== false && f !== 0) as { label: string; clear: Partial<Filters> }[];

    return (
        <Page
            title="Schreibtische aus Holz im Vergleich – Muster"
            description="Vergleichen Sie Größen, Hölzer und Ausstattung. Vom kompakten Focus One bis zur Arbeitsinsel für vier Personen."
        >
            <div className="container">
                <div className={styles.head}>
                    <Crumbs items={[{ label: "Schreibtische" }]} />
                    <h1>Schreibtische aus Holz</h1>
                    <p className="lead">Sechs Modelle für unterschiedliche Aufgaben. Wählen Sie nach Breite, Arbeitsweise oder Anzahl der Plätze.</p>
                </div>

                <section aria-label="Filter" className={styles.filters}>
                    <SegmentedControl
                        aria-label="Kaufen oder mieten"
                        className={styles.mode}
                        value={filters.rent ? "mieten" : "kaufen"}
                        onChange={(v) => update({ rent: v === "mieten" })}
                        options={[
                            { value: "kaufen", label: "Kaufen" },
                            { value: "mieten", label: "Mieten" },
                        ]}
                    />
                    <div className={styles.quick} role="group" aria-label="Schnellfilter">
                        <FilterChip selected={active.length === 0} onClick={reset}>
                            Alle
                        </FilterChip>
                        <FilterChip selected={filters.use === "einzelplatz"} onClick={() => update({ use: filters.use === "einzelplatz" ? undefined : "einzelplatz" })}>
                            Einzelplatz
                        </FilterChip>
                        <FilterChip selected={filters.use === "team"} onClick={() => update({ use: filters.use === "team" ? undefined : "team" })}>
                            Team
                        </FilterChip>
                        <FilterChip selected={Boolean(filters.adjustable)} onClick={() => update({ adjustable: !filters.adjustable || undefined })}>
                            Höhenverstellbar
                        </FilterChip>
                        <Button variant="text" aria-expanded={more} aria-controls="alle-filter" onClick={() => setMore(!more)} startIcon={<Icon name="tune" />}>
                            Alle Filter
                        </Button>
                    </div>
                    <div id="alle-filter" hidden={!more} className={styles.more}>
                        <Field label="Maximale Breite">
                            <Select
                                name="breite"
                                value={String(filters.maxWidth ?? ANY)}
                                onChange={(v) => update({ maxWidth: v === ANY ? undefined : Number(v) })}
                                options={[{ value: ANY, label: "Beliebig" }, ...WIDTHS.map((w) => ({ value: String(w), label: `Bis ${w} cm` }))]}
                            />
                        </Field>
                        <Field label="Holzart">
                            <Select
                                name="holz"
                                value={filters.wood ?? ANY}
                                onChange={(v) => update({ wood: WOOD_FAMILIES.find((w) => w === v) })}
                                options={[{ value: ANY, label: "Alle Hölzer" }, ...WOOD_FAMILIES.map((w) => ({ value: w as string, label: w }))]}
                            />
                        </Field>
                        <Field label="Form">
                            <Select
                                name="form"
                                value={filters.shape ?? ANY}
                                onChange={(v) => update({ shape: SHAPES.find((s) => s.value === v)?.value })}
                                options={[{ value: ANY, label: "Alle Formen" }, ...SHAPES.map((s) => ({ value: s.value as string, label: s.label }))]}
                            />
                        </Field>
                        {!filters.rent && (
                            <Field label="Reihenfolge">
                                <Select
                                    name="sortierung"
                                    value={filters.sort}
                                    onChange={(v) => update({ sort: v === "preis" ? "preis" : "auswahl" })}
                                    options={[
                                        { value: "auswahl", label: "Unsere Auswahl" },
                                        { value: "preis", label: "Kaufpreis aufsteigend" },
                                    ]}
                                />
                            </Field>
                        )}
                    </div>
                    <div className={styles.status}>
                        <p role="status">
                            {matches.length === 1 ? "1 Modell" : `${matches.length} Modelle`}
                        </p>
                        {active.map((f) => (
                            <button key={f.label} type="button" className={styles.active} onClick={() => update(f.clear)} aria-label={`Filter ${f.label} entfernen`}>
                                {f.label}
                                <Icon name="close" size="small" />
                            </button>
                        ))}
                    </div>
                </section>

                {matches.length > 0 ? (
                    <ul className={styles.products}>
                        {matches.map((m) => (
                            <li key={m.product.id}>
                                <ProductCard match={m} filters={filters} onOpen={() => saveListPosition(`?${toParams(filters)}`)} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className={`stack ${styles.empty}`}>
                        <h2>Kein Tisch passt zu allen Angaben.</h2>
                        <div className="actions">
                            <Button onClick={reset}>Filter zurücksetzen</Button>
                            <ButtonLink to="/anfrage?anliegen=planung" variant="outlined">
                                Planung anfragen
                            </ButtonLink>
                        </div>
                    </div>
                )}
            </div>
            <CompareBar />
        </Page>
    );
}
