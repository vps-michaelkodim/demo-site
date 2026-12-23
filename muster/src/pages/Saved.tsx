import { Button, Field, NumberInput } from "@dextinity/ui";
import { Link, useNavigate } from "react-router";

import { ButtonLink } from "../components/ButtonLink";
import { Crumbs } from "../components/Crumbs";
import { Page } from "../components/Page";
import { Picture } from "../components/Picture";
import { productById, productPath } from "../data/products";
import { configKey, describeConfig, priceOf } from "../lib/config";
import { formatPrice } from "../lib/format";
import { saveDraft, type Topic } from "../lib/inquiry";
import { MAX_QUANTITY, useStore } from "../lib/store";
import styles from "./Saved.module.css";

export function Saved() {
    const { items, setQuantity, remove } = useStore();
    const navigate = useNavigate();
    const inquire = (topic: Topic) => {
        saveDraft({ topic, items });
        navigate(`/anfrage?anliegen=${topic}`);
    };

    return (
        <Page title="Merkliste – Muster">
            <div className={`container ${styles.root}`}>
                <Crumbs items={[{ label: "Merkliste" }]} />
                <h1>Ihre Auswahl</h1>
                {items.length === 0 ? (
                    <div className="stack">
                        <p className="lead">Sie haben noch keinen Tisch gemerkt.</p>
                        <ButtonLink to="/schreibtische">Schreibtische entdecken</ButtonLink>
                    </div>
                ) : (
                    <>
                        <ul className={styles.list}>
                            {items.map(({ config, quantity }) => {
                                const product = productById(config.productId);
                                const key = configKey(config);
                                const edit = `${productPath(product)}?bearbeiten=${encodeURIComponent(key)}`;
                                return (
                                    <li key={key} className={styles.item}>
                                        <Picture name={`${product.slug}-katalog`} sizes="220px" decorative />
                                        <div className={styles.text}>
                                            <h2>
                                                <Link to={edit}>{product.name}</Link>
                                            </h2>
                                            <p className="numeric">{describeConfig(config).join(" · ")}</p>
                                            <p className={styles.price}>Ab {formatPrice(priceOf(config))} je Stück</p>
                                            <div className={styles.actions}>
                                                <Link to={edit} aria-label={`${product.name} bearbeiten`}>
                                                    Bearbeiten
                                                </Link>
                                                <button type="button" onClick={() => remove(key)} aria-label={`${product.name} entfernen`}>
                                                    Entfernen
                                                </button>
                                            </div>
                                        </div>
                                        <div className={styles.quantity}>
                                            <Field label="Anzahl">
                                                <NumberInput
                                                    name={`anzahl-${key}`}
                                                    value={quantity}
                                                    onChange={(n) => n && setQuantity(key, n)}
                                                    min={1}
                                                    max={MAX_QUANTITY}
                                                    decimals={0}
                                                    steppers
                                                    labels={{ increment: "Mehr", decrement: "Weniger", roleDescription: "Zahlenfeld" }}
                                                />
                                            </Field>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className={styles.end}>
                            <Button onClick={() => inquire("kauf")}>Auswahl anfragen</Button>
                            <Button variant="text" onClick={() => inquire("miete")}>
                                Zur Miete anfragen
                            </Button>
                        </div>
                        <p className="label muted">Die Merkliste ist nur in diesem Browser gespeichert. Der Angebotspreis richtet sich nach Größe, Holz und Ausstattung.</p>
                    </>
                )}
            </div>
        </Page>
    );
}
