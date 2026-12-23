import { Button, Field, NumberInput } from "@dextinity/ui";
import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";

import { ButtonLink, TextLink } from "../components/ButtonLink";
import { Crumbs } from "../components/Crumbs";
import { DeskDrawing } from "../components/DeskDrawing";
import { DimensionLine } from "../components/DimensionLine";
import { Page } from "../components/Page";
import { Picture } from "../components/Picture";
import { ProductGallery } from "../components/ProductGallery";
import { ProductOptions } from "../components/ProductOptions";
import { type Product, productById, productBySlug, productPath } from "../data/products";
import { type Config, configKey, defaultConfig, priceOf, sizeOf, woodOf } from "../lib/config";
import { formatPrice } from "../lib/format";
import { saveDraft, type Topic } from "../lib/inquiry";
import { listPosition } from "../lib/listPosition";
import { MAX_QUANTITY, useStore } from "../lib/store";
import { NotFound } from "./NotFound";
import styles from "./ProductDetail.module.css";

export function ProductDetail() {
    const product = productBySlug(useParams().slug);
    const [params] = useSearchParams();
    if (!product) return <NotFound />;
    // A new model or another saved item starts with a fresh form.
    return <Detail key={`${product.id}-${params.get("bearbeiten") ?? ""}`} product={product} />;
}

function Detail({ product }: { product: Product }) {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const store = useStore();
    const editKey = params.get("bearbeiten");
    const edited = store.items.find((i) => i.config.productId === product.id && configKey(i.config) === editKey);
    const rent = params.get("modus") === "mieten";

    const [config, setConfig] = useState<Config>(() => edited?.config ?? defaultConfig(product, { size: params.get("groesse"), wood: params.get("holz") }));
    const [quantity, setQuantity] = useState<number | null>(edited?.quantity ?? 1);
    const [back, setBack] = useState({ search: "", y: 0 });
    useEffect(() => setBack(listPosition()), []);

    const size = sizeOf(config);
    const amount = quantity ?? 1;
    const alternative = productById(product.alternative.id);

    const inquire = (topic: Topic) => {
        saveDraft({ topic, items: [{ config, quantity: amount }] });
        navigate(`/anfrage?anliegen=${topic}`);
    };
    const save = () => {
        if (edited && editKey) {
            store.replace(editKey, { config, quantity: amount });
            store.notify("Ihre Auswahl ist geändert.");
            navigate("/merkliste");
        } else {
            store.add({ config, quantity: amount });
            store.notify(`${product.name} ist auf der Merkliste.`, { label: "Ansehen", onClick: () => navigate("/merkliste") });
        }
    };

    const facts: [string, string][] = [
        ["Außenmaß", product.shape === "l" ? `${size.width} cm Hauptseite, ${size.depth} cm zweite Seite` : size.label],
        ["Höhe", size.height],
        ["Personen", size.seats ?? "1 Person"],
        ["Form", product.shapeLabel],
        ["Holz", product.woods.map((w) => w.name).join(", ")],
        ["Oberfläche", product.finish],
        ["Gestell", product.frames ? `${product.frame} (${product.frames.map((f) => f.name).join(" oder ")})` : product.frame],
        ["Inklusive", product.included.join(", ")],
        ["Optional", product.extras.map((e) => (e.kind === "count" ? `1 bis ${e.max} ${e.label}` : e.kind === "seat" ? `${e.label} je Platz` : e.label)).join(", ")],
        ["Geeignet für", product.audience],
    ];
    if (product.id === "P06") facts[6][1] = product.frame;

    return (
        <Page title={product.metaTitle} description={product.metaDescription}>
            <div className="container">
                <div className={styles.top}>
                    <Crumbs items={[{ label: "Schreibtische", to: "/schreibtische" }, { label: product.name }]} />
                    <TextLink to={`/schreibtische${back.search}`} state={{ scrollTo: back.y }}>
                        Zurück zur Auswahl
                    </TextLink>
                </div>
                <div className={`grid ${styles.first}`}>
                    <div className={styles.gallery}>
                        <ProductGallery product={product} wood={config.wood} />
                    </div>
                    <div className={styles.panel}>
                        <div className={styles.intro}>
                            <h1>{product.name}</h1>
                            <p className={styles.title}>{product.title}</p>
                            <p>{product.lead}</p>
                            <div aria-live="polite">
                                <p className={styles.price}>{rent ? "Miete auf Anfrage" : `Ab ${formatPrice(priceOf(config))}`}</p>
                                <p className="label muted">
                                    {rent ? "Der Preis hängt von Anzahl, Ausstattung und Zeitraum ab." : "Der Angebotspreis richtet sich nach Größe, Holz und Ausstattung."}
                                </p>
                            </div>
                        </div>
                        <ProductOptions config={config} onChange={setConfig} rent={rent} />
                        <div className={styles.quantity}>
                            <Field label="Anzahl">
                                <NumberInput
                                    name="anzahl"
                                    value={quantity}
                                    onChange={setQuantity}
                                    min={1}
                                    max={MAX_QUANTITY}
                                    decimals={0}
                                    steppers
                                    labels={{ increment: "Mehr", decrement: "Weniger", roleDescription: "Zahlenfeld" }}
                                />
                            </Field>
                        </div>
                        <div className={styles.buttons}>
                            <Button onClick={() => inquire(rent ? "miete" : "kauf")}>{rent ? "Miete anfragen" : product.inquiryLabel}</Button>
                            <Button variant="outlined" onClick={save}>
                                {edited ? "Änderung speichern" : "Merken"}
                            </Button>
                            <Button variant="text" className={styles.wide} onClick={() => inquire(rent ? "kauf" : "miete")}>
                                {rent ? "Zum Kauf anfragen" : "Zur Miete anfragen"}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <section className="container chapter" aria-labelledby="alltag">
                <h2 id="alltag" className={styles.heading}>
                    {product.benefit}
                </h2>
                <Picture name={`${product.slug}-raum`} ratio="3 / 2" sizes="100vw" />
                <ul className={styles.details}>
                    {product.details.map((d) => (
                        <li key={d.title}>
                            <h3>{d.title}</h3>
                            <p>{d.text}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="container chapter" aria-labelledby="masse">
                <div className={`grid ${styles.measures}`}>
                    <div className={styles.drawing}>
                        <h2 id="masse">Maße und Ausstattung</h2>
                        <div className={styles.figure}>
                            <DeskDrawing product={product} size={size} tone={woodOf(config).tone} span={product.sizes[product.sizes.length - 1].width} title={`${product.name} von vorne, ${size.width} cm breit`} />
                            <DimensionLine
                                label={product.shape === "l" ? `${size.width} cm Hauptseite` : `${size.width} cm breit`}
                                width={`${(size.width / product.sizes[product.sizes.length - 1].width) * 100}%`}
                            />
                        </div>
                        <p className="label muted">Schematische Ansicht, in der Breite maßstäblich.</p>
                    </div>
                    <dl className={styles.facts}>
                        {facts.map(([k, v]) => (
                            <div key={k}>
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                        <div>
                            <dt>Gut zu wissen</dt>
                            <dd>
                                {product.excluded} {product.heightNote}
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>

            <section className={styles.next}>
                <div className={`container grid ${styles.nextInner}`}>
                    <div className={styles.nextImage}>
                        <Picture name={`${alternative.slug}-katalog`} decorative />
                    </div>
                    <div className={`stack ${styles.nextText}`}>
                        <h2>{product.alternative.text}</h2>
                        <div className="actions">
                            <ButtonLink to={productPath(alternative) + (rent ? "?modus=mieten" : "")}>{alternative.name} ansehen</ButtonLink>
                            <TextLink to="/bueroplanung">Büroplanung ansehen</TextLink>
                        </div>
                    </div>
                </div>
            </section>
        </Page>
    );
}
