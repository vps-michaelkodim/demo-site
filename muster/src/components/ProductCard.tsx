import { Icon } from "@dextinity/ui";
import { Link } from "react-router";

import { imageUrl } from "../data/images";
import { productPath } from "../data/products";
import { defaultConfig } from "../lib/config";
import { cardFacts, cardPrice, type Filters, type Match, modelSearch } from "../lib/filters";
import { formatPrice } from "../lib/format";
import { useStore } from "../lib/store";
import { Picture } from "./Picture";
import styles from "./ProductCard.module.css";

interface Props {
    match: Match;
    filters?: Filters;
    /** State for the link, to find the way back to the list. */
    onOpen?: () => void;
    headingLevel?: "h2" | "h3";
}

const NO_FILTERS: Filters = { rent: false, sort: "auswahl" };

export function ProductCard({ match, filters = NO_FILTERS, onOpen, headingLevel: Heading = "h2" }: Props) {
    const { product, sizes, wood } = match;
    const store = useStore();
    const comparing = store.compare.includes(product.id);
    const roomView = imageUrl(`${product.slug}-raum`);

    return (
        <article className={styles.card}>
            <Link to={productPath(product) + modelSearch(match, filters)} onClick={onOpen} className={styles.link}>
                <div className={styles.media}>
                    <Picture name={`${product.slug}-katalog`} sizes="(min-width: 1100px) 420px, (min-width: 768px) 50vw, 100vw" decorative />
                    {roomView && <Picture name={`${product.slug}-raum`} ratio="3 / 2" sizes="(min-width: 1100px) 420px, (min-width: 768px) 50vw, 100vw" decorative className={styles.room} />}
                </div>
                <Heading className={styles.name}>{product.name}</Heading>
            </Link>
            <p className={styles.benefit}>{product.benefit}</p>
            <ul className={styles.facts}>
                {cardFacts(match).map((f) => (
                    <li key={f}>{f}</li>
                ))}
                {filters.adjustable && product.adjustable === "optional" && <li>Höhenverstellung optional</li>}
            </ul>
            <p className={styles.price}>{filters.rent ? "Miete auf Anfrage" : `Ab ${formatPrice(cardPrice(match))}`}</p>
            <div className={styles.actions}>
                <button
                    type="button"
                    aria-label={`${product.name} merken`}
                    onClick={() => {
                        store.add({ config: defaultConfig(product, { size: sizes[0].id, wood: wood?.id }), quantity: 1 });
                        store.notify(`${product.name} ist auf der Merkliste.`);
                    }}
                >
                    <Icon name="star-add" />
                    Merken
                </button>
                <button type="button" aria-pressed={comparing} aria-label={`${product.name} vergleichen`} onClick={() => store.toggleCompare(product.id)}>
                    <Icon name={comparing ? "check" : "swap"} />
                    Vergleichen
                </button>
            </div>
        </article>
    );
}
