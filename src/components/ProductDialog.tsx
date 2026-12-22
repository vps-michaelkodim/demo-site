import { type CSSProperties, useState } from "react";

import { type ColorId, getProduct, type Product, productAlt, type ProductView } from "../data/products";
import { formatPrice } from "../lib/pricing";
import { Button } from "./Button";
import { ColorPicker } from "./ColorPicker";
import { Dialog } from "./Dialog";
import styles from "./ProductDialog.module.css";
import { ProductImage } from "./ProductImage";
import { QuantityStepper } from "./QuantityStepper";

export interface ProductDialogProps {
    /** The dialog is open as long as there is a product. */
    product: Product | null;
    color: ColorId;
    onColorChange: (color: ColorId) => void;
    onAdd: (quantity: number) => void;
    onClose: () => void;
}

export function ProductDialog({ product, onClose, ...props }: ProductDialogProps) {
    return (
        <Dialog open={product !== null} onClose={onClose} title={product?.name ?? ""} hideTitle>
            {product && <ProductDetails product={product} {...props} />}
        </Dialog>
    );
}

const VIEWS: ProductView[] = ["front", "detail"];

function ProductDetails({ product, color, onColorChange, onAdd }: Omit<ProductDialogProps, "product" | "onClose"> & { product: Product }) {
    const [quantity, setQuantity] = useState(1);
    const [view, setView] = useState<ProductView>("front");

    return (
        <div className={styles.layout}>
            <div className={styles.gallery} style={{ "--tint": product.tint } as CSSProperties}>
                <div className={styles.stage}>
                    <ProductImage product={product} color={color} view={view} sizes="(min-width: 56rem) 34rem, 100vw" loading="eager" />
                </div>
                <div className={styles.thumbs}>
                    {VIEWS.map((id) => (
                        <button key={id} type="button" onClick={() => setView(id)} aria-pressed={id === view} aria-label={`Bild zeigen: ${productAlt(product, color, id)}`}>
                            <ProductImage product={product} color={color} view={id} alt="" sizes="80px" />
                        </button>
                    ))}
                </div>
            </div>
            <div className={styles.info}>
                <p aria-hidden="true" className={styles.name}>
                    {product.name}
                </p>
                <p className={styles.price}>{formatPrice(product.priceInCents)}</p>
                <p>{product.description}</p>
                {product.contains && (
                    <ul className={styles.contents} aria-label="In der Box">
                        {product.contains.map((id) => (
                            <li key={id}>
                                <ProductImage product={getProduct(id)} color={color} alt="" sizes="72px" />
                                {getProduct(id).name}
                            </li>
                        ))}
                    </ul>
                )}
                <ColorPicker value={color} onChange={onColorChange} productName={product.name} />
                <div className={styles.buy}>
                    <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
                    <Button onClick={() => onAdd(quantity)}>In den Warenkorb</Button>
                </div>
                <p className={styles.note}>Demo-Produkt. Der Entwurf ist nicht auf seine Eignung als Katzenspielzeug geprüft.</p>
            </div>
        </div>
    );
}
