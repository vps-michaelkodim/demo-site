import { type CSSProperties, useState } from "react";

import { type ColorId, imageUrl, type Product } from "../data/products";
import { formatPrice } from "../lib/pricing";
import { ColorPicker } from "./ColorPicker";
import { Icon } from "./Icon";
import styles from "./ProductCard.module.css";
import { ProductImage } from "./ProductImage";

export interface ProductCardProps {
    product: Product;
    color: ColorId;
    onColorChange: (color: ColorId) => void;
    onOpen: () => void;
    onAdd: () => void;
}

export function ProductCard({ product, color, onColorChange, onOpen, onAdd }: ProductCardProps) {
    // Each click gets a new key, which restarts the animation.
    const [grab, setGrab] = useState(0);

    return (
        <article className={styles.card} style={{ "--tint": product.tint } as CSSProperties}>
            <p className={styles.number}>
                <span className="visuallyHidden">Produktnummer </span>
                {product.number}
            </p>
            {product.badge && <p className={styles.badge}>{product.badge}</p>}
            {/* The product name below is the accessible button for the same action. */}
            <button type="button" className={styles.image} onClick={onOpen} tabIndex={-1} aria-hidden="true">
                <span key={grab} className={grab ? styles.grabbed : undefined}>
                    <ProductImage product={product} color={color} alt="" sizes="(min-width: 68rem) 30vw, (min-width: 42rem) 45vw, 90vw" />
                </span>
                {grab > 0 && <img key={`paw-${grab}`} className={styles.paw} src={imageUrl("paw-sm")} alt="" width={150} height={450} />}
            </button>
            <div className={styles.text}>
                <h3>
                    <button type="button" onClick={onOpen} aria-haspopup="dialog">
                        {product.name}
                    </button>
                </h3>
                <p>{product.teaser}</p>
            </div>
            <ColorPicker value={color} onChange={onColorChange} productName={product.name} />
            <div className={styles.footer}>
                <p className={styles.price}>{formatPrice(product.priceInCents)}</p>
                <button
                    type="button"
                    className={styles.add}
                    onClick={() => {
                        setGrab(grab + 1);
                        onAdd();
                    }}
                    aria-label={`${product.name} in den Warenkorb`}
                >
                    <Icon name="plus" size={28} />
                </button>
            </div>
        </article>
    );
}
