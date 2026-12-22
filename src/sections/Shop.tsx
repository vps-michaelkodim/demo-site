import { ProductCard } from "../components/ProductCard";
import { type ColorId, type ProductId, PRODUCTS } from "../data/products";
import section from "./Section.module.css";
import styles from "./Shop.module.css";

export type SelectedColors = Record<ProductId, ColorId>;

export interface ShopProps {
    colors: SelectedColors;
    onColorChange: (id: ProductId, color: ColorId) => void;
    onOpen: (id: ProductId) => void;
    onAdd: (id: ProductId) => void;
}

export function Shop({ colors, onColorChange, onOpen, onAdd }: ShopProps) {
    return (
        <section className={section.section} id="shop" aria-labelledby="shop-title">
            <p className={section.eyebrow} lang="en">
                The good stuff
            </p>
            <h2 id="shop-title" className={styles.title}>
                Bereit für die nächste Spielrunde?
            </h2>
            <ul className={styles.grid}>
                {PRODUCTS.map((product) => (
                    <li key={product.id}>
                        <ProductCard
                            product={product}
                            color={colors[product.id]}
                            onColorChange={(color) => onColorChange(product.id, color)}
                            onOpen={() => onOpen(product.id)}
                            onAdd={() => onAdd(product.id)}
                        />
                    </li>
                ))}
            </ul>
        </section>
    );
}
