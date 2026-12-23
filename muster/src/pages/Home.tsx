import { useState } from "react";
import { Link } from "react-router";

import { ButtonLink, TextLink } from "../components/ButtonLink";
import { DeskDrawing } from "../components/DeskDrawing";
import { DimensionLine } from "../components/DimensionLine";
import { MaterialPicker } from "../components/MaterialPicker";
import { Page } from "../components/Page";
import { Picture } from "../components/Picture";
import { imageUrl } from "../data/images";
import { productById, productPath, PRODUCTS } from "../data/products";
import { formatPrice } from "../lib/format";
import styles from "./Home.module.css";

const NUMBERS = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];

const USES = [
    { title: "Einen Platz für mich", text: "Vom kompakten Tisch bis zum Sitz-Steh-Arbeitsplatz.", to: "/schreibtische?einsatz=einzelplatz", image: "liftwork-pro-raum" },
    { title: "Fläche über Eck", text: "Zwei Monitore vor sich, die Unterlagen neben sich.", to: "/schreibtische?form=l", image: "cornerflow-studio-raum" },
    { title: "Einen Tisch fürs Team", text: "Gemeinsam an einer Fläche oder mit vier eigenen Plätzen.", to: "/schreibtische?einsatz=team", image: "creative-bench-raum" },
];

export function Home() {
    const focus = productById("P01");
    const lift = productById("P02");
    const [wood, setWood] = useState("eiche");
    const hasMaterialImages = focus.woods.every((w) => imageUrl(`material-${w.id}`));
    const f110 = focus.sizes[0];

    return (
        <Page
            title="Schreibtische kaufen oder mieten – Muster"
            description="Entdecken Sie sechs Schreibtische aus Holz für Einzelplätze und Teams. Muster vermietet Büromöbel und berät Sie bei der Büroplanung."
        >
            <section className={`container grid ${styles.hero}`}>
                <div className={`stack ${styles.heroText}`}>
                    <h1 className={styles.display}>Ein Tisch ist der Anfang.</h1>
                    <p className="lead">Wir fertigen Schreibtische aus Holz, vermieten sie an Unternehmen und planen mit Ihnen das Büro darum.</p>
                    <div className="actions">
                        <ButtonLink to="/schreibtische">Schreibtische entdecken</ButtonLink>
                        <TextLink to="/bueroplanung">Büro planen</TextLink>
                    </div>
                </div>
                <figure className={styles.heroImage}>
                    <Picture name="startseite" priority />
                    <figcaption className="label">
                        <Link to={productPath(lift)}>Im Bild · LiftWork Pro in Eiche</Link>
                    </figcaption>
                </figure>
            </section>

            <section className="container chapter">
                <div className={styles.headRow}>
                    <h2>Wie viel Platz brauchen Sie?</h2>
                    <TextLink to="/schreibtische">Alle {NUMBERS[PRODUCTS.length] ?? PRODUCTS.length} Modelle</TextLink>
                </div>
                <ul className={styles.uses}>
                    {USES.map((u) => (
                        <li key={u.to}>
                            <Link to={u.to} className={styles.use}>
                                <Picture name={u.image} sizes="(min-width: 768px) 33vw, 100vw" decorative />
                                <h3>{u.title}</h3>
                                <p>{u.text}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="container chapter">
                <div className={`grid ${styles.focus}`}>
                    <Picture name="focus-one-raum" className={styles.focusImage} />
                    <div className={`stack ${styles.focusText}`}>
                        <h2>Was 60 cm Tiefe ausmachen.</h2>
                        <p>
                            Im Arbeitszimmer bleibt der Weg zum Fenster frei. Im Wohnzimmer passt der Tisch in die Nische. Den Focus One gibt es in 110 und 130 cm Breite. Beide
                            Varianten sind 60 cm tief.
                        </p>
                        <div className={styles.drawing}>
                            <DeskDrawing product={focus} size={f110} span={110} title="Focus One von vorne, 110 cm breit und 75 cm hoch" />
                            <DimensionLine label="110 cm breit · 60 cm tief" />
                        </div>
                        <div className="actions">
                            <ButtonLink to={productPath(focus)}>Focus One ansehen</ButtonLink>
                            <span className="numeric">Ab {formatPrice(focus.priceFrom)}</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.rent}>
                <Picture name="miete" sizes="100vw" className={styles.rentImage} />
                <div className={`container grid ${styles.rentText}`}>
                    <p className={`label ${styles.rentCaption}`}>Beispiel für ein Projektbüro</p>
                    <h2>Zwölf Plätze für neun Monate?</h2>
                    <div className={`stack ${styles.rentCopy}`}>
                        <p>Drei TeamBlock 4 bieten je vier Arbeitsplätze. Wenn Ihr Team nur für ein Projekt zusammenzieht, können Sie die Inseln für diesen Zeitraum anfragen.</p>
                        <ButtonLink to="/bueromoebel-mieten" inverted>
                            Miete entdecken
                        </ButtonLink>
                    </div>
                </div>
            </section>

            <section className="container chapter">
                <div className={`grid ${styles.material}`}>
                    <div className={`stack ${styles.materialText}`}>
                        <h2>Gleicher Tisch, anderes Holz.</h2>
                        <p>
                            Beim Focus One wählen Sie zwischen naturgeölter Eiche, naturbelassener Buche und weiß lasierter Esche. Sehen Sie sich an, wie Maserung und Oberfläche den
                            Tisch verändern.
                        </p>
                        {hasMaterialImages ? (
                            <MaterialPicker woods={focus.woods} value={wood} onChange={setWood} legend="Holz des Focus One" hideLegend />
                        ) : (
                            <ul className={styles.woodList}>
                                {focus.woods.map((w) => (
                                    <li key={w.id}>{w.name}</li>
                                ))}
                            </ul>
                        )}
                        <TextLink to="/ueber-muster">Über Muster</TextLink>
                    </div>
                    <figure className={styles.materialImage}>
                        <Picture name={hasMaterialImages ? `material-${wood}` : "focus-one-detail"} />
                        {!hasMaterialImages && <figcaption className="label">Abbildung zeigt Eiche massiv naturgeölt, mit optionaler Schublade</figcaption>}
                    </figure>
                </div>
            </section>

            <section className={styles.planning}>
                <div className={`container grid ${styles.planningInner}`}>
                    <div className={`stack ${styles.planningText}`}>
                        <h2>Sie haben den Grundriss. Was kommt wohin?</h2>
                        <p>
                            Sagen Sie uns, wie viele Menschen hier arbeiten und welche Aufgaben Platz brauchen. Gemeinsam klären wir, wo einzelne Tische stehen und wo Ihr Team
                            zusammenkommt.
                        </p>
                        <ButtonLink to="/bueroplanung">Büroplanung ansehen</ButtonLink>
                    </div>
                    <Picture name="planung" className={styles.planningImage} />
                </div>
            </section>
        </Page>
    );
}
