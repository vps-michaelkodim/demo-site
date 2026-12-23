import { Field, Select } from "@dextinity/ui";

import { ButtonLink } from "../components/ButtonLink";
import { ComparisonTable } from "../components/ComparisonTable";
import { Crumbs } from "../components/Crumbs";
import { Page } from "../components/Page";
import { productById, PRODUCTS } from "../data/products";
import { MAX_COMPARE, useStore } from "../lib/store";
import styles from "./Compare.module.css";

export function Compare() {
    const { compare, toggleCompare } = useStore();
    const products = compare.map(productById);
    const rest = PRODUCTS.filter((p) => !compare.includes(p.id));

    return (
        <Page title="Schreibtische vergleichen – Muster">
            <div className={`container ${styles.root}`}>
                <Crumbs items={[{ label: "Schreibtische", to: "/schreibtische" }, { label: "Vergleich" }]} />
                <h1>Schreibtische vergleichen</h1>
                {products.length < 2 && (
                    <p className="lead">{products.length === 0 ? "Wählen Sie zwei oder drei Modelle, die Sie nebeneinander sehen möchten." : `${products[0].name} ist ausgewählt. Womit möchten Sie vergleichen?`}</p>
                )}
                {products.length < MAX_COMPARE && (
                    <div className={styles.add}>
                        <Field label="Modell hinzufügen">
                            <Select
                                key={compare.join()}
                                name="modell"
                                placeholder="Modell auswählen"
                                value={null as string | null}
                                onChange={(id) => {
                                    const product = PRODUCTS.find((p) => p.id === id);
                                    if (product) toggleCompare(product.id);
                                }}
                                options={rest.map((p) => ({ value: p.id as string, label: p.name }))}
                            />
                        </Field>
                    </div>
                )}
                {products.length >= 2 ? (
                    <ComparisonTable products={products} onRemove={(p) => toggleCompare(p.id)} />
                ) : (
                    <div>
                        <ButtonLink to="/schreibtische" variant="outlined">
                            Alle Schreibtische
                        </ButtonLink>
                    </div>
                )}
            </div>
        </Page>
    );
}
