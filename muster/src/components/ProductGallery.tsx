import { Icon } from "@dextinity/ui";
import { useState } from "react";

import { imageSpec } from "../data/images";
import type { Product } from "../data/products";
import { Picture } from "./Picture";
import styles from "./ProductGallery.module.css";

const VIEWS = [
    { suffix: "katalog", label: "Ganzer Tisch" },
    { suffix: "raum", label: "Im Raum" },
    { suffix: "detail", label: "Detail" },
];

/** Three views of a model. The caption names what the pictures show if it differs from the selection. */
export function ProductGallery({ product, wood }: { product: Product; wood: string }) {
    const [index, setIndex] = useState(0);
    const view = VIEWS[index];
    const pictured = product.woods.find((w) => w.id === product.picturedWood);
    const go = (step: number) => setIndex((index + step + VIEWS.length) % VIEWS.length);

    return (
        <section aria-label={`Bilder ${product.name}`} className={styles.root}>
            <div className={styles.stage}>
                <Picture key={view.suffix} name={`${product.slug}-${view.suffix}`} ratio="3 / 2" priority={index === 0} />
                <button type="button" className={styles.previous} aria-label="Vorheriges Bild" onClick={() => go(-1)}>
                    <Icon name="arrow-left" />
                </button>
                <button type="button" className={styles.next} aria-label="Nächstes Bild" onClick={() => go(1)}>
                    <Icon name="arrow-right" />
                </button>
            </div>
            <div className={styles.bar}>
                <p className="label" aria-live="polite">
                    <span className="visuallyHidden">
                        Bild {index + 1} von {VIEWS.length}: {imageSpec(`${product.slug}-${view.suffix}`).alt}.
                    </span>
                    {(wood !== product.picturedWood || product.picturedExtra) && (
                        <span>
                            Abbildung zeigt {pictured?.name}
                            {product.picturedExtra && `, mit ${product.picturedExtra}`}
                        </span>
                    )}
                </p>
                <div className={styles.thumbs}>
                    {VIEWS.map((v, i) => (
                        <button key={v.suffix} type="button" aria-label={v.label} aria-pressed={i === index} onClick={() => setIndex(i)}>
                            {v.label}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
